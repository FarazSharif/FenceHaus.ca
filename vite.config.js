import { resolve } from 'path'
import { defineConfig } from 'vite'
import imageminMozjpeg from 'imagemin-mozjpeg'
import imageminPngquant from 'imagemin-pngquant'
import imageminWebp from 'imagemin-webp'
import viteImagemin from '@vheemstra/vite-plugin-imagemin'
import viteCompression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    viteImagemin({
      plugins: {
        jpg: imageminMozjpeg({
          quality: 82,
        }),
        png: imageminPngquant({
          quality: [0.8, 0.9],
        }),
      },
      makeWebp: {
        plugins: {
          jpg: imageminWebp({
            quality: 82,
          }),
          png: imageminWebp({
            quality: 82,
          }),
        },
      },
    }),
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024,
      deleteOriginFile: false,
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        blog: resolve(__dirname, 'blog.html'),
        'blog-how-to-find-a-fencing-contractor-in-toronto': resolve(__dirname, 'blog/how-to-find-a-fencing-contractor-in-toronto.html'),
        'commercial-fences': resolve(__dirname, 'commercial-fences.html'),
        contact: resolve(__dirname, 'contact.html'),
        'fence-hardware': resolve(__dirname, 'fence-hardware.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        'gallery-commercial': resolve(__dirname, 'gallery-commercial.html'),
        'gallery-industrial': resolve(__dirname, 'gallery-industrial.html'),
        'gallery-playground': resolve(__dirname, 'gallery-playground.html'),
        'gallery-pool': resolve(__dirname, 'gallery-pool.html'),
        'gallery-residential': resolve(__dirname, 'gallery-residential.html'),
        'gallery-sports': resolve(__dirname, 'gallery-sports.html'),
        'garden-fencing': resolve(__dirname, 'garden-fencing.html'),
        'industrial-fencing': resolve(__dirname, 'industrial-fencing.html'),
        installation: resolve(__dirname, 'installation.html'),
        'playground-fencing': resolve(__dirname, 'playground-fencing.html'),
        'pool-fencing': resolve(__dirname, 'pool-fencing.html'),
        products: resolve(__dirname, 'products.html'),
        'chain-link-post-1-1-2': resolve(__dirname, 'chain-link-post-1-1-2.html'),
        'chain-link-post-1-7-8': resolve(__dirname, 'chain-link-post-1-7-8.html'),
        'chain-link-post-2-3-8': resolve(__dirname, 'chain-link-post-2-3-8.html'),
        'chain-link-post-3-1-2': resolve(__dirname, 'chain-link-post-3-1-2.html'),
        'bollard-4-inch': resolve(__dirname, 'bollard-4-inch.html'),
        'bollard-6-1-2-inch': resolve(__dirname, 'bollard-6-1-2-inch.html'),
        'residential-top-rail-1-3-8': resolve(__dirname, 'residential-top-rail-1-3-8.html'),
        'commercial-top-rail-1-11-16': resolve(__dirname, 'commercial-top-rail-1-11-16.html'),
        'chain-link-fittings': resolve(__dirname, 'chain-link-fittings.html'),
        quote: resolve(__dirname, 'quote.html'),
        'residential-fences': resolve(__dirname, 'residential-fences.html'),
        'security-fencing': resolve(__dirname, 'security-fencing.html'),
        'sports-fencing': resolve(__dirname, 'sports-fencing.html'),
        'temporary-fencing': resolve(__dirname, 'temporary-fencing.html'),
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
})
