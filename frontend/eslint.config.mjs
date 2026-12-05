import globals from 'globals';
import eslintJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';
import hooks from 'eslint-plugin-react-hooks';
import importX from 'eslint-plugin-import-x';
import perfectionist from 'eslint-plugin-perfectionist';
import unusedImports from 'eslint-plugin-unused-imports';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

export default [
  {
    ignores: ['dist/**', 'build/**', 'node_modules/**', 'public/**', 'coverage/**'],
  },
  eslintJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{js,jsx,ts,tsx}', 'tests/**/*.{ts,tsx}', 'e2e/**/*.ts'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      'react-x': reactX,
      'react-dom': reactDom,
      'react-hooks': hooks,
      'import-x': importX,
      perfectionist,
      'unused-imports': unusedImports,
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: './tsconfig.json',
        }),
      ],
    },
    rules: {
      'constructor-super': [0],
      'for-direction': [2],
      'getter-return': [
        0,
        {
          allowImplicit: false,
        },
      ],
      'no-async-promise-executor': [2],
      'no-case-declarations': [2],
      'no-class-assign': [0],
      'no-compare-neg-zero': [2],
      'no-cond-assign': [2, 'except-parens'],
      'no-const-assign': [0],
      'no-constant-binary-expression': [2],
      'no-constant-condition': [
        1,
        {
          checkLoops: 'allExceptWhileTrue',
        },
      ],
      'no-control-regex': [2],
      'no-debugger': [2],
      'no-delete-var': [2],
      'no-dupe-args': [0],
      'no-dupe-class-members': [0],
      'no-dupe-else-if': [2],
      'no-dupe-keys': [0],
      'no-duplicate-case': [2],
      'no-empty': [
        2,
        {
          allowEmptyCatch: false,
        },
      ],
      'no-empty-character-class': [2],
      'no-empty-pattern': [
        2,
        {
          allowObjectPatternsAsParameters: false,
        },
      ],
      'no-empty-static-block': [2],
      'no-ex-assign': [2],
      'no-extra-boolean-cast': [2, {}],
      'no-fallthrough': [
        2,
        {
          allowEmptyCase: false,
          reportUnusedFallthroughComment: false,
        },
      ],
      'no-func-assign': [0],
      'no-global-assign': [
        2,
        {
          exceptions: [],
        },
      ],
      'no-import-assign': [0],
      'no-invalid-regexp': [2, {}],
      'no-irregular-whitespace': [
        2,
        {
          skipComments: false,
          skipJSXText: false,
          skipRegExps: false,
          skipStrings: true,
          skipTemplates: false,
        },
      ],
      'no-loss-of-precision': [2],
      'no-misleading-character-class': [
        2,
        {
          allowEscape: false,
        },
      ],
      'no-new-native-nonconstructor': [0],
      'no-nonoctal-decimal-escape': [2],
      'no-obj-calls': [0],
      'no-octal': [2],
      'no-prototype-builtins': [2],
      'no-redeclare': [
        0,
        {
          builtinGlobals: true,
        },
      ],
      'no-regex-spaces': [2],
      'no-self-assign': [
        2,
        {
          props: true,
        },
      ],
      'no-setter-return': [0],
      'no-shadow-restricted-names': [
        2,
        {
          reportGlobalThis: false,
        },
      ],
      'no-sparse-arrays': [2],
      'no-this-before-super': [0],
      'no-undef': [
        0,
        {
          typeof: false,
        },
      ],
      'no-unexpected-multiline': [2],
      'no-unreachable': [0],
      'no-unsafe-finally': [2],
      'no-unsafe-negation': [
        0,
        {
          enforceForOrderingRelations: false,
        },
      ],
      'no-unsafe-optional-chaining': [
        2,
        {
          disallowArithmeticOperators: false,
        },
      ],
      'no-unused-labels': [2],
      'no-unused-private-class-members': [2],
      'no-unused-vars': [0],
      'no-useless-backreference': [2],
      'no-useless-catch': [2],
      'no-useless-escape': [
        2,
        {
          allowRegexCharacters: [],
        },
      ],
      'no-with': [0],
      'require-yield': [2],
      'use-isnan': [
        2,
        {
          enforceForIndexOf: false,
          enforceForSwitchCase: true,
        },
      ],
      'valid-typeof': [
        2,
        {
          requireStringLiterals: false,
        },
      ],
      'no-new-symbol': [0],
      'no-var': [2],
      'prefer-const': [
        2,
        {
          destructuring: 'any',
          ignoreReadBeforeAssign: false,
        },
      ],
      'prefer-rest-params': [2],
      'prefer-spread': [2],
      '@typescript-eslint/ban-ts-comment': [2],
      'no-array-constructor': [0],
      '@typescript-eslint/no-array-constructor': [2],
      '@typescript-eslint/no-duplicate-enum-values': [2],
      '@typescript-eslint/no-empty-object-type': [0],
      '@typescript-eslint/no-explicit-any': [0],
      '@typescript-eslint/no-extra-non-null-assertion': [2],
      '@typescript-eslint/no-misused-new': [2],
      '@typescript-eslint/no-namespace': [2],
      '@typescript-eslint/no-non-null-asserted-optional-chain': [2],
      '@typescript-eslint/no-require-imports': [2],
      '@typescript-eslint/no-this-alias': [2],
      '@typescript-eslint/no-unnecessary-type-constraint': [2],
      '@typescript-eslint/no-unsafe-declaration-merging': [2],
      '@typescript-eslint/no-unsafe-function-type': [2],
      'no-unused-expressions': [
        0,
        {
          allowShortCircuit: false,
          allowTernary: false,
          allowTaggedTemplates: false,
          enforceForJSX: false,
          ignoreDirectives: false,
        },
      ],
      '@typescript-eslint/no-unused-expressions': [
        2,
        {
          allowShortCircuit: false,
          allowTaggedTemplates: false,
          allowTernary: false,
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        1,
        {
          args: 'none',
        },
      ],
      '@typescript-eslint/no-wrapper-object-types': [2],
      '@typescript-eslint/prefer-as-const': [2],
      '@typescript-eslint/prefer-namespace-keyword': [2],
      '@typescript-eslint/triple-slash-reference': [2],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'func-names': [1, 'always', {}],
      'no-bitwise': [
        2,
        {
          allow: [],
          int32Hint: false,
        },
      ],
      'object-shorthand': [1],
      'no-useless-rename': [
        1,
        {
          ignoreDestructuring: false,
          ignoreImport: false,
          ignoreExport: false,
        },
      ],
      'default-case-last': [2],
      'consistent-return': [
        2,
        {
          treatUndefinedAsUnspecified: false,
        },
      ],
      'default-case': [
        2,
        {
          commentPattern: '^no default$',
        },
      ],
      'lines-around-directive': [
        2,
        {
          before: 'always',
          after: 'always',
        },
      ],
      'arrow-body-style': [
        2,
        'as-needed',
        {
          requireReturnForObjectLiteral: false,
        },
      ],
      '@typescript-eslint/no-shadow': [2],
      '@typescript-eslint/consistent-type-imports': [1],
      'import-x/no-unresolved': 'error',
      'import-x/named': [0],
      'import-x/namespace': [0],
      'import-x/default': [0],
      'import-x/export': [0],
      'import-x/no-named-as-default': [0],
      'import-x/no-named-as-default-member': [0],
      'import-x/no-duplicates': [1],
      'import-x/newline-after-import': [2],
      'import-x/no-cycle': [
        0,
        {
          maxDepth: '∞',
          ignoreExternal: false,
          allowUnsafeDynamicCyclicDependency: false,
        },
      ],
      'unused-imports/no-unused-imports': 'warn',
      'unused-imports/no-unused-vars': [
        0,
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],
      'react-x/no-direct-mutation-state': 2,
      'react-dom/no-find-dom-node': 2,
      'react-dom/no-render-return-value': 2,
      'react-dom/no-unknown-property': 2,
      'perfectionist/sort-imports': [
        'error',
        {
          order: 'asc',
          ignoreCase: true,
          type: 'line-length',
          environment: 'node',
          newlinesBetween: 1,
          internalPattern: ['^src/.+'],
          sortSideEffects: false,
          groups: [
            'style',
            'side-effect',
            'type',
            ['builtin', 'external'],
            'custom-mui',
            'custom-routes',
            'custom-hooks',
            'custom-utils',
            'internal',
            'custom-components',
            'custom-sections',
            'custom-auth',
            'custom-types',
            ['parent', 'sibling', 'index'],
            'relative-type',
            'unknown',
          ],
          customGroups: [
            {
              groupName: 'relative-type',
              elementNamePattern: '^\\.',
              modifiers: ['type'],
            },
            {
              groupName: 'custom-mui',
              elementNamePattern: '^@mui/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-auth',
              elementNamePattern: '^src/auth/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-hooks',
              elementNamePattern: '^src/hooks/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-utils',
              elementNamePattern: '^src/utils/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-types',
              elementNamePattern: '^src/types/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-routes',
              elementNamePattern: '^src/routes/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-sections',
              elementNamePattern: '^src/sections/.+',
              modifiers: ['value'],
            },
            {
              groupName: 'custom-components',
              elementNamePattern: '^src/components/.+',
              modifiers: ['value'],
            },
          ],
        },
      ],
      'perfectionist/sort-named-imports': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
        },
      ],
      'perfectionist/sort-named-exports': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
        },
      ],
      'perfectionist/sort-exports': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
        },
      ],
      'react-x/no-component-will-mount': 'error',
      'react-x/no-component-will-receive-props': 'error',
      'react-x/no-component-will-update': 'error',
      'react-dom/no-hydrate': 'error',
      'react-dom/no-render': 'error',
    },
  },

  {
    files: [
      'config/**/*.ts',
      'scripts/**/*.mjs',
      '*.config.mjs',
      'vite.config.ts',
      'vitest.config.ts',
      'playwright.config.ts',
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
];
