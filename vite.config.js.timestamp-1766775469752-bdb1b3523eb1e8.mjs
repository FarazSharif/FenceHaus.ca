// vite.config.js
import { resolve } from "path";
import { defineConfig } from "file:///home/project/node_modules/vite/dist/node/index.js";
import imageminMozjpeg from "file:///home/project/node_modules/imagemin-mozjpeg/index.js";
import imageminPngquant from "file:///home/project/node_modules/imagemin-pngquant/index.js";
import imageminWebp from "file:///home/project/node_modules/imagemin-webp/index.js";
import viteImagemin from "file:///home/project/node_modules/@vheemstra/vite-plugin-imagemin/dist/index.js";
import viteCompression from "file:///home/project/node_modules/vite-plugin-compression/dist/index.mjs";
var __vite_injected_original_dirname = "/home/project";
var vite_config_default = defineConfig({
  plugins: [
    viteImagemin({
      plugins: {
        jpg: imageminMozjpeg({
          quality: 82
        }),
        png: imageminPngquant({
          quality: [0.8, 0.9]
        })
      },
      makeWebp: {
        plugins: {
          jpg: imageminWebp({
            quality: 82
          }),
          png: imageminWebp({
            quality: 82
          })
        }
      }
    }),
    viteCompression({
      algorithm: "gzip",
      ext: ".gz",
      threshold: 1024,
      deleteOriginFile: false
    })
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__vite_injected_original_dirname, "index.html"),
        about: resolve(__vite_injected_original_dirname, "about.html"),
        "commercial-fences": resolve(__vite_injected_original_dirname, "commercial-fences.html"),
        contact: resolve(__vite_injected_original_dirname, "contact.html"),
        "fence-hardware": resolve(__vite_injected_original_dirname, "fence-hardware.html"),
        gallery: resolve(__vite_injected_original_dirname, "gallery.html"),
        "gallery-commercial": resolve(__vite_injected_original_dirname, "gallery-commercial.html"),
        "gallery-industrial": resolve(__vite_injected_original_dirname, "gallery-industrial.html"),
        "gallery-playground": resolve(__vite_injected_original_dirname, "gallery-playground.html"),
        "gallery-pool": resolve(__vite_injected_original_dirname, "gallery-pool.html"),
        "gallery-residential": resolve(__vite_injected_original_dirname, "gallery-residential.html"),
        "gallery-sports": resolve(__vite_injected_original_dirname, "gallery-sports.html"),
        "garden-fencing": resolve(__vite_injected_original_dirname, "garden-fencing.html"),
        "industrial-fencing": resolve(__vite_injected_original_dirname, "industrial-fencing.html"),
        installation: resolve(__vite_injected_original_dirname, "installation.html"),
        "playground-fencing": resolve(__vite_injected_original_dirname, "playground-fencing.html"),
        "pool-fencing": resolve(__vite_injected_original_dirname, "pool-fencing.html"),
        products: resolve(__vite_injected_original_dirname, "products.html"),
        quote: resolve(__vite_injected_original_dirname, "quote.html"),
        "residential-fences": resolve(__vite_injected_original_dirname, "residential-fences.html"),
        "security-fencing": resolve(__vite_injected_original_dirname, "security-fencing.html"),
        "sports-fencing": resolve(__vite_injected_original_dirname, "sports-fencing.html"),
        "temporary-fencing": resolve(__vite_injected_original_dirname, "temporary-fencing.html")
      }
    },
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvaG9tZS9wcm9qZWN0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS9wcm9qZWN0L3ZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3Byb2plY3Qvdml0ZS5jb25maWcuanNcIjtpbXBvcnQgeyByZXNvbHZlIH0gZnJvbSAncGF0aCdcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnXG5pbXBvcnQgaW1hZ2VtaW5Nb3pqcGVnIGZyb20gJ2ltYWdlbWluLW1vempwZWcnXG5pbXBvcnQgaW1hZ2VtaW5QbmdxdWFudCBmcm9tICdpbWFnZW1pbi1wbmdxdWFudCdcbmltcG9ydCBpbWFnZW1pbldlYnAgZnJvbSAnaW1hZ2VtaW4td2VicCdcbmltcG9ydCB2aXRlSW1hZ2VtaW4gZnJvbSAnQHZoZWVtc3RyYS92aXRlLXBsdWdpbi1pbWFnZW1pbidcbmltcG9ydCB2aXRlQ29tcHJlc3Npb24gZnJvbSAndml0ZS1wbHVnaW4tY29tcHJlc3Npb24nXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFtcbiAgICB2aXRlSW1hZ2VtaW4oe1xuICAgICAgcGx1Z2luczoge1xuICAgICAgICBqcGc6IGltYWdlbWluTW96anBlZyh7XG4gICAgICAgICAgcXVhbGl0eTogODIsXG4gICAgICAgIH0pLFxuICAgICAgICBwbmc6IGltYWdlbWluUG5ncXVhbnQoe1xuICAgICAgICAgIHF1YWxpdHk6IFswLjgsIDAuOV0sXG4gICAgICAgIH0pLFxuICAgICAgfSxcbiAgICAgIG1ha2VXZWJwOiB7XG4gICAgICAgIHBsdWdpbnM6IHtcbiAgICAgICAgICBqcGc6IGltYWdlbWluV2VicCh7XG4gICAgICAgICAgICBxdWFsaXR5OiA4MixcbiAgICAgICAgICB9KSxcbiAgICAgICAgICBwbmc6IGltYWdlbWluV2VicCh7XG4gICAgICAgICAgICBxdWFsaXR5OiA4MixcbiAgICAgICAgICB9KSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgdml0ZUNvbXByZXNzaW9uKHtcbiAgICAgIGFsZ29yaXRobTogJ2d6aXAnLFxuICAgICAgZXh0OiAnLmd6JyxcbiAgICAgIHRocmVzaG9sZDogMTAyNCxcbiAgICAgIGRlbGV0ZU9yaWdpbkZpbGU6IGZhbHNlLFxuICAgIH0pLFxuICBdLFxuICBidWlsZDoge1xuICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgIGlucHV0OiB7XG4gICAgICAgIG1haW46IHJlc29sdmUoX19kaXJuYW1lLCAnaW5kZXguaHRtbCcpLFxuICAgICAgICBhYm91dDogcmVzb2x2ZShfX2Rpcm5hbWUsICdhYm91dC5odG1sJyksXG4gICAgICAgICdjb21tZXJjaWFsLWZlbmNlcyc6IHJlc29sdmUoX19kaXJuYW1lLCAnY29tbWVyY2lhbC1mZW5jZXMuaHRtbCcpLFxuICAgICAgICBjb250YWN0OiByZXNvbHZlKF9fZGlybmFtZSwgJ2NvbnRhY3QuaHRtbCcpLFxuICAgICAgICAnZmVuY2UtaGFyZHdhcmUnOiByZXNvbHZlKF9fZGlybmFtZSwgJ2ZlbmNlLWhhcmR3YXJlLmh0bWwnKSxcbiAgICAgICAgZ2FsbGVyeTogcmVzb2x2ZShfX2Rpcm5hbWUsICdnYWxsZXJ5Lmh0bWwnKSxcbiAgICAgICAgJ2dhbGxlcnktY29tbWVyY2lhbCc6IHJlc29sdmUoX19kaXJuYW1lLCAnZ2FsbGVyeS1jb21tZXJjaWFsLmh0bWwnKSxcbiAgICAgICAgJ2dhbGxlcnktaW5kdXN0cmlhbCc6IHJlc29sdmUoX19kaXJuYW1lLCAnZ2FsbGVyeS1pbmR1c3RyaWFsLmh0bWwnKSxcbiAgICAgICAgJ2dhbGxlcnktcGxheWdyb3VuZCc6IHJlc29sdmUoX19kaXJuYW1lLCAnZ2FsbGVyeS1wbGF5Z3JvdW5kLmh0bWwnKSxcbiAgICAgICAgJ2dhbGxlcnktcG9vbCc6IHJlc29sdmUoX19kaXJuYW1lLCAnZ2FsbGVyeS1wb29sLmh0bWwnKSxcbiAgICAgICAgJ2dhbGxlcnktcmVzaWRlbnRpYWwnOiByZXNvbHZlKF9fZGlybmFtZSwgJ2dhbGxlcnktcmVzaWRlbnRpYWwuaHRtbCcpLFxuICAgICAgICAnZ2FsbGVyeS1zcG9ydHMnOiByZXNvbHZlKF9fZGlybmFtZSwgJ2dhbGxlcnktc3BvcnRzLmh0bWwnKSxcbiAgICAgICAgJ2dhcmRlbi1mZW5jaW5nJzogcmVzb2x2ZShfX2Rpcm5hbWUsICdnYXJkZW4tZmVuY2luZy5odG1sJyksXG4gICAgICAgICdpbmR1c3RyaWFsLWZlbmNpbmcnOiByZXNvbHZlKF9fZGlybmFtZSwgJ2luZHVzdHJpYWwtZmVuY2luZy5odG1sJyksXG4gICAgICAgIGluc3RhbGxhdGlvbjogcmVzb2x2ZShfX2Rpcm5hbWUsICdpbnN0YWxsYXRpb24uaHRtbCcpLFxuICAgICAgICAncGxheWdyb3VuZC1mZW5jaW5nJzogcmVzb2x2ZShfX2Rpcm5hbWUsICdwbGF5Z3JvdW5kLWZlbmNpbmcuaHRtbCcpLFxuICAgICAgICAncG9vbC1mZW5jaW5nJzogcmVzb2x2ZShfX2Rpcm5hbWUsICdwb29sLWZlbmNpbmcuaHRtbCcpLFxuICAgICAgICBwcm9kdWN0czogcmVzb2x2ZShfX2Rpcm5hbWUsICdwcm9kdWN0cy5odG1sJyksXG4gICAgICAgIHF1b3RlOiByZXNvbHZlKF9fZGlybmFtZSwgJ3F1b3RlLmh0bWwnKSxcbiAgICAgICAgJ3Jlc2lkZW50aWFsLWZlbmNlcyc6IHJlc29sdmUoX19kaXJuYW1lLCAncmVzaWRlbnRpYWwtZmVuY2VzLmh0bWwnKSxcbiAgICAgICAgJ3NlY3VyaXR5LWZlbmNpbmcnOiByZXNvbHZlKF9fZGlybmFtZSwgJ3NlY3VyaXR5LWZlbmNpbmcuaHRtbCcpLFxuICAgICAgICAnc3BvcnRzLWZlbmNpbmcnOiByZXNvbHZlKF9fZGlybmFtZSwgJ3Nwb3J0cy1mZW5jaW5nLmh0bWwnKSxcbiAgICAgICAgJ3RlbXBvcmFyeS1mZW5jaW5nJzogcmVzb2x2ZShfX2Rpcm5hbWUsICd0ZW1wb3JhcnktZmVuY2luZy5odG1sJyksXG4gICAgICB9LFxuICAgIH0sXG4gICAgbWluaWZ5OiAndGVyc2VyJyxcbiAgICB0ZXJzZXJPcHRpb25zOiB7XG4gICAgICBjb21wcmVzczoge1xuICAgICAgICBkcm9wX2NvbnNvbGU6IHRydWUsXG4gICAgICAgIGRyb3BfZGVidWdnZXI6IHRydWUsXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG59KVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUF5TixTQUFTLGVBQWU7QUFDalAsU0FBUyxvQkFBb0I7QUFDN0IsT0FBTyxxQkFBcUI7QUFDNUIsT0FBTyxzQkFBc0I7QUFDN0IsT0FBTyxrQkFBa0I7QUFDekIsT0FBTyxrQkFBa0I7QUFDekIsT0FBTyxxQkFBcUI7QUFONUIsSUFBTSxtQ0FBbUM7QUFRekMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUztBQUFBLElBQ1AsYUFBYTtBQUFBLE1BQ1gsU0FBUztBQUFBLFFBQ1AsS0FBSyxnQkFBZ0I7QUFBQSxVQUNuQixTQUFTO0FBQUEsUUFDWCxDQUFDO0FBQUEsUUFDRCxLQUFLLGlCQUFpQjtBQUFBLFVBQ3BCLFNBQVMsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUNwQixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsU0FBUztBQUFBLFVBQ1AsS0FBSyxhQUFhO0FBQUEsWUFDaEIsU0FBUztBQUFBLFVBQ1gsQ0FBQztBQUFBLFVBQ0QsS0FBSyxhQUFhO0FBQUEsWUFDaEIsU0FBUztBQUFBLFVBQ1gsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBQUEsSUFDRixDQUFDO0FBQUEsSUFDRCxnQkFBZ0I7QUFBQSxNQUNkLFdBQVc7QUFBQSxNQUNYLEtBQUs7QUFBQSxNQUNMLFdBQVc7QUFBQSxNQUNYLGtCQUFrQjtBQUFBLElBQ3BCLENBQUM7QUFBQSxFQUNIO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTCxlQUFlO0FBQUEsTUFDYixPQUFPO0FBQUEsUUFDTCxNQUFNLFFBQVEsa0NBQVcsWUFBWTtBQUFBLFFBQ3JDLE9BQU8sUUFBUSxrQ0FBVyxZQUFZO0FBQUEsUUFDdEMscUJBQXFCLFFBQVEsa0NBQVcsd0JBQXdCO0FBQUEsUUFDaEUsU0FBUyxRQUFRLGtDQUFXLGNBQWM7QUFBQSxRQUMxQyxrQkFBa0IsUUFBUSxrQ0FBVyxxQkFBcUI7QUFBQSxRQUMxRCxTQUFTLFFBQVEsa0NBQVcsY0FBYztBQUFBLFFBQzFDLHNCQUFzQixRQUFRLGtDQUFXLHlCQUF5QjtBQUFBLFFBQ2xFLHNCQUFzQixRQUFRLGtDQUFXLHlCQUF5QjtBQUFBLFFBQ2xFLHNCQUFzQixRQUFRLGtDQUFXLHlCQUF5QjtBQUFBLFFBQ2xFLGdCQUFnQixRQUFRLGtDQUFXLG1CQUFtQjtBQUFBLFFBQ3RELHVCQUF1QixRQUFRLGtDQUFXLDBCQUEwQjtBQUFBLFFBQ3BFLGtCQUFrQixRQUFRLGtDQUFXLHFCQUFxQjtBQUFBLFFBQzFELGtCQUFrQixRQUFRLGtDQUFXLHFCQUFxQjtBQUFBLFFBQzFELHNCQUFzQixRQUFRLGtDQUFXLHlCQUF5QjtBQUFBLFFBQ2xFLGNBQWMsUUFBUSxrQ0FBVyxtQkFBbUI7QUFBQSxRQUNwRCxzQkFBc0IsUUFBUSxrQ0FBVyx5QkFBeUI7QUFBQSxRQUNsRSxnQkFBZ0IsUUFBUSxrQ0FBVyxtQkFBbUI7QUFBQSxRQUN0RCxVQUFVLFFBQVEsa0NBQVcsZUFBZTtBQUFBLFFBQzVDLE9BQU8sUUFBUSxrQ0FBVyxZQUFZO0FBQUEsUUFDdEMsc0JBQXNCLFFBQVEsa0NBQVcseUJBQXlCO0FBQUEsUUFDbEUsb0JBQW9CLFFBQVEsa0NBQVcsdUJBQXVCO0FBQUEsUUFDOUQsa0JBQWtCLFFBQVEsa0NBQVcscUJBQXFCO0FBQUEsUUFDMUQscUJBQXFCLFFBQVEsa0NBQVcsd0JBQXdCO0FBQUEsTUFDbEU7QUFBQSxJQUNGO0FBQUEsSUFDQSxRQUFRO0FBQUEsSUFDUixlQUFlO0FBQUEsTUFDYixVQUFVO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxlQUFlO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
