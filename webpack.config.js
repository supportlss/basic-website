const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  // 入口文件：webpack 从这里开始分析依赖
  entry: "./src/index.js",

  // 输出配置：打包后的文件放在 dist 目录
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.[contenthash].js",
    clean: true, // 每次构建前清空 dist 目录
  },

  module: {
    rules: [
      {
        // 处理 .css 文件：css-loader 负责解析，style-loader 把样式注入到页面
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        // 处理图片等静态资源
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },

  plugins: [
    // 自动生成 HTML 并注入打包后的 JS
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      title: "学习 HTML + CSS + JavaScript",
    }),
  ],

  // 开发服务器配置
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    port: 8080,
    hot: true, // 模块热替换
    open: true,
  },

  // 生成 source map，方便调试原始代码
  devtool: "inline-source-map",
};
