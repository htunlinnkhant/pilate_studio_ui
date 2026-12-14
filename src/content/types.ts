/**
 * Content the studio has not supplied yet. It is rendered visibly as a placeholder ("To be supplied")
 * so nobody mistakes it for real information. To publish real content, replace `pending('...')` with
 * the approved text or number.
 */
export interface Pending {
  readonly pending: string;
}

/** A piece of text: the approved wording, or a marked placeholder. */
export type Copy = string | Pending;

/** A number (price, credits, days): the approved value, or a marked placeholder. */
export type Amount = number | Pending;

export const pending = (what: string): Pending => ({ pending: what });

export const isPending = (value: unknown): value is Pending => typeof value === 'object' && value !== null && 'pending' in value;
