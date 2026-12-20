import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import eslintConfigPrettier from 'eslint-config-prettier';
import { importX } from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
// eslint-disable-next-line import-x/no-named-as-default
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
    globalIgnores(['dist', 'coverage', 'dev-dist']),
    {
        plugins: {
            '@stylistic': stylistic,
        },
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            // eslint-disable-next-line import-x/no-named-as-default-member
            tseslint.configs.strict,
            reactRefresh.configs.vite,
            eslintConfigPrettier,
            importX.flatConfigs.recommended,
            importX.flatConfigs.typescript,
        ],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
        },
        rules: {
            'import-x/extensions': ['error', 'ignorePackages'],
        },
    },
    reactHooks.configs.flat['recommended-latest'],
]);
