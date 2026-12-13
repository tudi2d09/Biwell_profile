import * as esbuild from 'esbuild';

const serve = process.argv.includes('--serve');

const options = {
  entryPoints: ['src/main.js'],
  outfile: 'site/main.js',
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: !serve,
  sourcemap: serve ? 'inline' : false,
  legalComments: 'none',
  loader: { '.webp': 'dataurl' }, // supaya label botol tetap muncul saat dibuka langsung dari file
  write: !serve, // server dev menyajikan dari memori, site/main.js hanya ditulis oleh npm run build
};

if (serve) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'site', port: 5173 });
  console.log(`Biwell Shot: http://localhost:${port}`);
} else {
  await esbuild.build(options);
  console.log('Selesai: site/main.js');
}
