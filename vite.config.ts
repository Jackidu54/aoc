import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/


export default (mode: string) => {
    process.env = {...process.env, ...loadEnv(mode, process.cwd())};
    return defineConfig({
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
            headers: {
                // These headers are required for z3-solver
                "Cross-Origin-Opener-Policy": "same-origin",
                "Cross-Origin-Embedder-Policy": "require-corp"
            },
            proxy: {
                '/input': {
                    secure: false,
                    headers: {'cookie': 'session='+ process.env.VITE_SESSION_TOKEN},
                    target: 'https://adventofcode.com',
                    changeOrigin: true,
                    rewrite: (path) => path.replace(/^\/input/, ''),
                }
            }
        }
    })
}
