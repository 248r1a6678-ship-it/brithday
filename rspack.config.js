module.exports = {
  context: __dirname,
  entry: './script/main.js',
  devServer: {
    port: 1113,
    open: true,
    hot: true,
    static: {
      directory: './'
    }
  },
  output: {
    clean: true
  },
  plugins: [
    new (require('@rspack/core').CopyRspackPlugin)({
      patterns: [
        { from: 'index.html', to: 'index.html' },
        { from: 'customize.json', to: 'customize.json' },
        { from: 'style', to: 'style' },
        { from: 'script', to: 'script' },
        { from: 'img', to: 'img' },
        { from: 'fonts', to: 'fonts' },
        { from: 'music', to: 'music' }
      ]
    })
  ],
  builtins: {
    html: [{
      template: './index.html',
      inject: true
    }]
  }
}
