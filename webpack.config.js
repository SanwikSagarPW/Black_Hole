const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: path.resolve(__dirname, 'index.js'),
  output: {
    path: path.resolve(__dirname, 'public'),
    filename: 'bundle.[contenthash].js',
    publicPath: './',
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'index.html'),
      filename: 'index.html',
      inject: 'body',
      name: 'Black Hole Square',
      description: 'Clean the universe!',
      author: 'Quinten',
      background_color: '#0E181B'
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: path.resolve(__dirname, 'manifest.json'), to: 'manifest.json' },
        { from: path.resolve(__dirname, 'sw.js'), to: 'sw.js' },
        { from: path.resolve(__dirname, 'assets'), to: 'assets' }
      ]
    })
  ],
  resolve: {
    extensions: ['.js', '.json']
  }
};
