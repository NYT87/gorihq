import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['**/node_modules/'] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      // shortcut: browser and Node globals everywhere; split by folder once the site's layout exists.
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // Destructuring to drop a field (`{ secret, ...rest }`) and `_`-prefixed names are deliberate.
      'no-unused-vars': [
        'error',
        {
          ignoreRestSiblings: true,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrors: 'none',
        },
      ],
    },
  },
  prettier,
];
