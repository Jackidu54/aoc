import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        {
            // Plugin code is from https://github.com/chaosprint/vite-plugin-cross-origin-isolation
            name: "configure-response-headers",
            configureServer: (server) => {
                server.middlewares.use((_req, res, next) => {
                    res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
                    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
                    next();
                });
            },
        },
        vue()],
    server: {
        headers: [
            // These headers are required for z3-solver
            {
                key: "Cross-Origin-Opener-Policy",
                value: "same-origin",
            },
            {
                key: "Cross-Origin-Embedder-Policy",
                value: "require-corp",
            },
        ],
        proxy: {
            '/input': {
                secure: false,
                headers: {'cookie': 'session=53616c7465645f5f83391928072d502661664d4ff0ac520220edaa8dc4087e6ad601b9a1bb98042f6fdefda0e963dda49256cbe1a64360781132dc78b6176064'},
                target: 'https://adventofcode.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/input/, ''),
            }
        }
    }
})
