require('esbuild').build({
    entryPoints: ['src/index.html'],
    bundle: true,
    minify: true,
    sourcemap: true,
    outfile: 'dist/bundle.js'
}).catch(() => prosess.exit(1));