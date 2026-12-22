import { build, context } from 'esbuild';

const config = {
  entryPoints: ['js/main.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  legalComments: 'inline',
  outfile: 'dist/game.js',
  logLevel: 'info',
};

// Keep the published JS in version control so Pages can serve main directly.
if (process.argv.includes('--serve')) {
  const dev = await context(config);
  await dev.watch();
  await dev.serve({ servedir: '.', port: 4173, host: '127.0.0.1' });
} else {
  await build(config);
}
