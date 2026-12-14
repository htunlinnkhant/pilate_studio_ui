import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// eslint-config-next already includes the jsx-a11y accessibility rules.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Design rule: every dropdown uses the custom list select (components/ui/select.tsx).
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXOpeningElement[name.name='select']",
          message: 'Use <Select> from @/components/ui/select instead of a native <select>.',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'node_modules/**']),
]);
