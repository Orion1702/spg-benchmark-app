import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
// React Compiler вимикається змінною VITE_DISABLE_COMPILER=1.
// Live Recorder у графі SPG передає її сам за селектором Compiler (off → 1, on / auto → 0);
// змінна середовища має пріоритет над файлом .env.local.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '')
  const disableCompiler = (process.env.VITE_DISABLE_COMPILER ?? env.VITE_DISABLE_COMPILER) === '1'
  console.info(`[benchmark] React Compiler: ${disableCompiler ? 'off' : 'on'}`)
  return {
    plugins: disableCompiler
      ? [react()]
      : [react(), babel({ presets: [reactCompilerPreset()] })],
  }
})
