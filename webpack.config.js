const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  // 入口文件：每个页面一个入口，webpack 从这里开始分析依赖
  entry: {
    index: "./src/index.js",
    "grid-demo": "./src/grid-demo.js",
    "flex-demo": "./src/flex-demo.js",
    "shop-demo": "./src/shop-demo.js",
  },

  // 输出配置：打包后的文件放在 dist 目录
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name].[contenthash].js", // [name] 会替换成入口名 index / grid-demo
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
    // 首页：只注入 index 的 JS
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      filename: "index.html",
      title: "学习 HTML + CSS + JavaScript",
      chunks: ["index"],
    }),
    // Grid 布局 demo 页：只注入 grid-demo 的 JS
    new HtmlWebpackPlugin({
      template: "./src/grid-demo.html",
      filename: "grid-demo.html",
      chunks: ["grid-demo"],
    }),
    // Flex 布局 demo 页：只注入 flex-demo 的 JS
    new HtmlWebpackPlugin({
      template: "./src/flex-demo.html",
      filename: "flex-demo.html",
      chunks: ["flex-demo"],
    }),
    // 商城 demo 页：sticky 头部 + 二级菜单 + 商品列表
    new HtmlWebpackPlugin({
      template: "./src/shop-demo.html",
      filename: "shop-demo.html",
      chunks: ["shop-demo"],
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
