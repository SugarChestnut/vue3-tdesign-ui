import path from 'node:path';

import veauryVitePlugins from 'veaury/vite/index.js';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import type { ConfigEnv, UserConfig } from 'vite';
import { loadEnv } from 'vite';
import { viteMockServe } from 'vite-plugin-mock';
import svgLoader from 'vite-svg-loader';

const CWD = process.cwd();

// https://vitejs.dev/config/
export default ({ mode }: ConfigEnv): UserConfig => {
    const env = loadEnv(mode, CWD);
    return {
        base: env.VITE_BASE_URL,
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },

        css: {
            preprocessorOptions: {
                less: {
                    modifyVars: {
                        hack: `true; @import (reference) "${path.resolve('src/style/variables.less')}";`,
                    },
                    math: 'strict',
                    javascriptEnabled: true,
                },
            },
        },

        plugins: [
            // vue(),
            // vueJsx(),
            veauryVitePlugins({
                type: 'vue',
            }),
            viteMockServe({
                mockPath: 'mock',
                enable: true,
            }),
            svgLoader(),
        ],

        server: {
            port: 3002,
            host: '0.0.0.0',
            hmr: true,
            open: true,
            // proxy: {
            //     [VITE_API_URL_PREFIX]: 'http://127.0.0.1:3000/',
            // },
        },
    };
};
