import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-webpack5';

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');

/**
 * Every component stylesheet gets `style/default.scss` (variables, mixins,
 * fonts, reset) prepended, as in webpack.config.js. Here the import is
 * absolute, so it doesn't depend on the file's depth.
 */
const withDefaults = (content: string, loaderContext: { resourcePath: string }) =>
    loaderContext.resourcePath.includes('default')
        ? content
        : `@import '${path.join(srcDir, 'style/default.scss')}';${content}`;

const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
    addons: ['@storybook/addon-webpack5-compiler-babel', '@storybook/addon-docs', '@storybook/addon-a11y'],
    framework: { name: '@storybook/react-webpack5', options: {} },
    staticDirs: ['../public'],
    webpackFinal: async (webpackConfig) => {
        // Resolve like webpack.config.js: `.tsx` first, so `atoms/Icons` is index.tsx, as in the package.
        webpackConfig.resolve = { ...webpackConfig.resolve, extensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'] };
        webpackConfig.module?.rules?.push({
            test: /\.s[ac]ss$/i,
            use: ['style-loader', 'css-loader', { loader: 'sass-loader', options: { additionalData: withDefaults } }],
        });
        return webpackConfig;
    },
};

export default config;
