# Basic Website

一个用于学习 HTML + CSS + JavaScript 的 Webpack 工程。

## 🚀 快速开始

### 环境要求
- Node.js >= 16
- npm >= 7

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm start
```
会启动开发服务器，访问 http://localhost:8080

### 构建生产版本
```bash
npm run build
```
构建后的文件在 `dist/` 目录

### 监听文件变化
```bash
npm run watch
```
文件变化时自动重新构建

## 📁 项目结构

```
basic-website/
├── src/
│   ├── index.html      # HTML 模板
│   ├── index.js        # JavaScript 入口文件
│   └── styles/
│       └── main.css    # CSS 样式文件
├── dist/               # 构建输出目录（自动生成）
├── webpack.config.js   # Webpack 配置
├── package.json        # 项目配置和依赖
└── README.md          # 项目说明
```

## 🛠️ 技术栈

- **构建工具**: Webpack 5
- **开发服务器**: webpack-dev-server
- **样式处理**: css-loader + style-loader
- **HTML 模板**: html-webpack-plugin

## 📝 开发指南

1. 在 `src/` 目录下编写代码
2. HTML 模板在 `src/index.html`
3. JavaScript 代码从 `src/index.js` 开始
4. CSS 样式放在 `src/styles/` 目录
5. 保存文件后，开发服务器会自动重载页面

## 🤝 贡献指南

1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

## 📄 许可证

MIT License