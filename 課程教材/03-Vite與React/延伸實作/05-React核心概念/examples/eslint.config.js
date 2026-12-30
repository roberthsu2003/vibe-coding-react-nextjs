import js from '@eslint/js'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

// 只分析練習原始碼，略過建置產物。
export default tseslint.config({
  files: ['src/**/*.{ts,tsx}'],
  extends: [js.configs.recommended, ...tseslint.configs.recommended],
  languageOptions: { globals: globals.browser },
  plugins: { 'react-hooks': hooks },
  rules: hooks.configs.recommended.rules,
})
