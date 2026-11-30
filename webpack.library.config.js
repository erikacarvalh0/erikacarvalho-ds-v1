const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const base = require('./webpack.config');
const { exports: publicExports } = require('./package.json');

const abstracts = path.resolve(__dirname, 'src/style/abstracts.scss');

/**
 * Library styles are extracted to static CSS instead of being injected at
 * runtime by style-loader:
 * - component stylesheets get only the Sass abstracts (variables, mixins,
 *   functions) prepended, so global rules are no longer copied into every
 *   component;
 * - the `index` ESM build emits lib/index.css (all component styles, in
 *   module order), which scripts/package-styles.cjs appends to styles.css;
 * - every other build extracts without emitting, so JS carries no CSS.
 * The docs site / Module Federation build (webpack.config.js) is unchanged.
 */
const scssRule = (emit) => ({
  test: /\.s[ac]ss$/i,
  use: [
    { loader: MiniCssExtractPlugin.loader, options: { emit } },
    'css-loader',
    {
      loader: 'sass-loader',
      options: {
        additionalData: (content, loaderContext) => {
          const relative = path.relative(path.dirname(loaderContext.resourcePath), abstracts).split(path.sep).join('/');
          return `@import '${relative}';${content}`;
        },
      },
    },
  ],
});

module.exports = (_, argv) => {
 const config = base(_, argv);
 const otherRules = config.module.rules.filter((rule) => !String(rule.test).includes('s[ac]ss'));
 const common = (emit) => ({mode:'production',resolve:config.resolve,module:{rules:[...otherRules, scssRule(emit)]},plugins:[new MiniCssExtractPlugin({filename:'[name].css'})],optimization:{splitChunks:false,runtimeChunk:false}});
 const entries = [['index','./src/library.ts'], ...Object.entries(publicExports).filter(([key,value])=>key!=='.' && typeof value==='object' && value.types).map(([key,value])=>[key.slice(2),value.types.replace('./lib/types/','./src/').replace(/\.d\.ts$/,'.tsx')])];
 return entries.flatMap(([name,entry])=>[
 {...common(false),entry:{[name]:entry},output:{path:path.resolve(__dirname,'lib'),filename:name+'.cjs',library:{type:'commonjs2'},publicPath:''},externals:{react:'commonjs react','react-dom':'commonjs react-dom'}},
 {...common(name==='index'),entry:{[name]:entry},experiments:{outputModule:true},output:{path:path.resolve(__dirname,'lib'),filename:name+'.mjs',library:{type:'module'},publicPath:''},externalsType:'module',externals:{react:'react','react-dom':'react-dom'}}
 ]);
};
