import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tailwind from 'eslint-plugin-better-tailwindcss'
import { defineConfig, globalIgnores } from 'eslint/config'

const JETON =
  'Valeur en dur : ajouter un jeton dans src/styles/theme.css et employer sa classe.'

export default defineConfig([
  // .netlify : outils que Netlify dépose dans le dépôt pendant sa construction
  globalIgnores(['dist', '.netlify']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      // Constante injectée au build par `define` dans vite.config.js
      globals: { ...globals.browser, __RECAPTCHA_SITE_KEY__: 'readonly' },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
  },
  // Styles : tout vient des jetons (src/styles/theme.css). L'ordre des classes est l'affaire de Prettier.
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { 'better-tailwindcss': tailwind },
    settings: { 'better-tailwindcss': { entryPoint: 'src/index.css' } },
    rules: {
      'better-tailwindcss/no-unknown-classes': 'error',
      'better-tailwindcss/no-conflicting-classes': 'error',
      'better-tailwindcss/no-concatenated-classes': 'error',
      'better-tailwindcss/no-deprecated-classes': 'error',
      'better-tailwindcss/no-duplicate-classes': 'error',
      'better-tailwindcss/no-restricted-classes': [
        'error',
        { restrict: [{ pattern: '^.*\\[.*$', message: JETON }] },
      ],
      'no-restricted-syntax': [
        'error',
        {
          // style={{ … }} ne sert qu'à une valeur calculée (animation, image importée)
          selector: "JSXAttribute[name.name='style'] Property > Literal.value",
          message: JETON,
        },
        {
          selector:
            "JSXAttribute[name.name='style'] Property > ConditionalExpression.value > Literal",
          message: 'Deux valeurs fixes : choisir entre deux classes.',
        },
        {
          selector:
            "AssignmentExpression > MemberExpression.left[object.property.name='style'][property.name=/[cC]olor|background/]",
          message:
            'Survol et focus se font en classes (hover:, focus-visible:), pas en JavaScript.',
        },
      ],
    },
  },
])
