import { build } from 'vite';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const alias = {
  '@mrw/core': path.join(rootDir, 'packages/core/index.ts'),
};

console.log('1/4 Building ESM + IIFE Web Component bundles...');
await build({
  configFile: false,
  resolve: { alias },
  build: {
    outDir: distDir,
    emptyOutDir: false,
    sourcemap: false,
    lib: {
      entry: path.join(rootDir, 'packages/index.ts'),
      name: 'MathReasoningWorkspace',
      formats: ['es', 'iife'],
      fileName: (format) =>
        format === 'es'
          ? 'math-reasoning-workspace.es.js'
          : 'math-reasoning-workspace.iife.js',
    },
  },
});

console.log('2/4 Building DOM-free Core ESM bundle...');
await build({
  configFile: false,
  resolve: { alias },
  build: {
    outDir: distDir,
    emptyOutDir: false,
    sourcemap: false,
    lib: {
      entry: path.join(rootDir, 'packages/core/index.ts'),
      formats: ['es'],
      fileName: () => 'core.es.js',
    },
  },
});

console.log('3/4 Emitting TypeScript declarations...');
execSync('npx tsc -p tsconfig.build.json', { cwd: rootDir, stdio: 'inherit' });

console.log('4/4 Copying MathLive fonts to dist/fonts...');
const fontsSrc = path.join(rootDir, 'node_modules/mathlive/fonts');
const fontsDest = path.join(distDir, 'fonts');
if (fs.existsSync(fontsSrc)) {
  fs.cpSync(fontsSrc, fontsDest, { recursive: true });
  const fontCount = fs.readdirSync(fontsDest).length;
  console.log(`Copied ${fontCount} font files to dist/fonts/`);
} else {
  console.warn('Warning: node_modules/mathlive/fonts not found!');
}

console.log('Build complete!');
