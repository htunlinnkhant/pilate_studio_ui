'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';

export interface SelectOption {
  value: string;
  label: string;
  /** Optional second line under the label. */
  hint?: string;
  disabled?: boolean;
}

interface SelectProps {
  /** Form field name. The value is submitted through a hidden input, so it works in plain GET/POST forms. */
  name: string;
  options: readonly SelectOption[];
  defaultValue?: string;
  /** Controlled use: pass `value` and `onChange` together. */
  value?: string;
  onChange?: (value: string) => void;
  /** Id of the button, for `<label htmlFor>`. */
  id?: string;
  /** Shown when no option matches the value. */
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  'aria-describedby'?: string;
  className?: string;
  /** Submit the surrounding form as soon as a value is picked (for filters). */
  submitOnChange?: boolean;
}

/**
 * Custom dropdown in the Ellebarre style, used instead of the browser's native `<select>`.
 *
 * Accessibility follows the WAI-ARIA "select-only combobox" pattern: a button with role="combobox" opens a
 * role="listbox". Keyboard: Enter, Space, Arrow Up/Down open it; arrows, Home, End and typing a letter move
 * the highlight; Enter or Space picks; Escape closes without changing; Tab closes and moves on. Clicking
 * outside closes it. The highlighted option is announced through aria-activedescendant.
 */
export function Select({
  name,
  options,
  defaultValue,
  value: controlled,
  onChange,
  id,
  placeholder = 'Select…',
  disabled = false,
  invalid = false,
  className,
  submitOnChange = false,
  ...aria
}: SelectProps) {
  const autoId = useId();
  const buttonId = id ?? `${autoId}-button`;
  const listId = `${autoId}-list`;
  const optionId = (i: number) => `${autoId}-opt-${i}`;

  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value ?? '');
  const value = controlled ?? internal;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(selectedIndex, 0));
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hidden = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  // Close on a click or tap outside.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  // Keep the highlighted option visible while moving through a long list.
  useEffect(() => {
    if (open) list.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  const enabled = (i: number) => i >= 0 && i < options.length && !options[i].disabled;
  const step = (from: number, dir: 1 | -1) => {
    for (let i = from + dir; i >= 0 && i < options.length; i += dir) if (enabled(i)) return i;
    return from;
  };
  const first = () => step(-1, 1);
  const last = () => step(options.length, -1);

  const openList = (at = selectedIndex >= 0 ? selectedIndex : first()) => {
    setActive(at);
    setOpen(true);
  };

  const choose = (i: number) => {
    if (!enabled(i)) return;
    const next = options[i].value;
    setOpen(false);
    button.current?.focus();
    if (next === value) return;
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
    if (submitOnChange && hidden.current) {
      hidden.current.value = next;
      hidden.current.form?.requestSubmit();
    }
  };

  const typeAhead = (key: string) => {
    const now = Date.now();
    typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : '') + key.toLowerCase(), at: now };
    const start = open ? active : selectedIndex;
    const order = [...options.keys()].map((k) => (k + start + 1) % options.length);
    const match = order.find((i) => enabled(i) && options[i].label.toLowerCase().startsWith(typed.current.text));
    if (match === undefined) return;
    if (open) setActive(match);
    else choose(match);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const { key } = event;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        openList(key === 'ArrowUp' && selectedIndex < 0 ? last() : undefined);
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        openList(key === 'Home' ? first() : last());
      } else if (key.length === 1 && /\S/.test(key)) typeAhead(key);
      return;
    }
    switch (key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((a) => step(a, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (event.altKey) choose(active);
        else setActive((a) => step(a, -1));
        break;
      case 'Home':
      case 'PageUp':
        event.preventDefault();
        setActive(first());
        break;
      case 'End':
      case 'PageDown':
        event.preventDefault();
        setActive(last());
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(active);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (key.length === 1 && /\S/.test(key)) typeAhead(key);
    }
  };

  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  return (
    <div ref={root} className={cn('relative', className)}>
      <input ref={hidden} type="hidden" name={name} value={value} />
      <button
        ref={button}
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={aria['aria-describedby']}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          'flex w-full items-center justify-between gap-3 rounded-card border bg-paper px-3 py-2.5 text-left text-sm transition-colors',
          'focus:outline-none focus-visible:border-cocoa-600 focus-visible:ring-2 focus-visible:ring-blush-300',
          'disabled:cursor-not-allowed disabled:opacity-60',
          open ? 'border-cocoa-600' : invalid ? 'border-cocoa-600' : 'border-line hover:border-cocoa-300',
        )}
      >
        <span className={cn('truncate', selected ? 'text-cocoa-900' : 'text-muted')}>{selected?.label ?? placeholder}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={cn('size-4 shrink-0 text-cocoa-600 transition-transform duration-150 motion-reduce:transition-none', open && 'rotate-180')}>
          <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={buttonId}
        tabIndex={-1}
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 mt-1.5 max-h-64 overflow-y-auto rounded-card border border-line bg-paper p-1.5 shadow-soft"
      >
        {options.map((option, i) => {
          const isSelected = i === selectedIndex;
          return (
            <li
              key={option.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              aria-disabled={option.disabled || undefined}
              // Keep focus on the button so the keyboard keeps working after a pointer hover.
              onPointerDown={(event) => event.preventDefault()}
              onPointerMove={() => enabled(i) && setActive(i)}
              onClick={() => choose(i)}
              className={cn(
                'flex cursor-pointer items-start justify-between gap-3 rounded-[0.1875rem] px-3 py-2 text-sm select-none',
                option.disabled ? 'cursor-not-allowed text-muted opacity-60' : i === active ? 'bg-blush-100 text-cocoa-900' : 'text-cocoa-700',
                isSelected && 'font-medium text-cocoa-900',
              )}
            >
              <span className="min-w-0">
                <span className="block truncate">{option.label}</span>
                {option.hint ? <span className="mt-0.5 block text-xs font-normal text-muted">{option.hint}</span> : null}
              </span>
              {isSelected ? (
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="mt-0.5 size-4 shrink-0 text-cocoa-500">
                  <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
