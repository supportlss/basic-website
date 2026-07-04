# 贡献指南

感谢你对本项目的贡献！

## 开发流程

### 1. 环境准备
确保你的开发环境满足以下要求：
- Node.js 16+ (推荐使用 nvm: `nvm use`)
- npm 7+

### 2. 克隆项目
```bash
git clone https://github.com/YOUR_USERNAME/basic-website.git
cd basic-website
npm install
```

### 3. 开发
```bash
# 启动开发服务器
npm start

# 在另一个终端监听构建
npm run watch
```

### 4. 代码规范
- 使用 2 空格缩进
- CSS 类名使用 kebab-case
- JavaScript 变量使用 camelCase
- 提交信息使用中文，格式：`功能: 简短描述`

### 5. 提交代码
```bash
git add .
git commit -m "功能: 添加新的学习示例"
git push origin feature-branch-name
```

## 项目结构说明

- `src/index.html` - 主 HTML 模板，学习 HTML 标签和结构
- `src/index.js` - JavaScript 入口，学习 DOM 操作和事件处理
- `src/styles/main.css` - 样式文件，学习 CSS 选择器和布局
- `webpack.config.js` - 构建配置，了解模块化工程

## 学习资源推荐

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

## 问题反馈

遇到问题请提 [Issue](https://github.com/YOUR_USERNAME/basic-website/issues)，包含：
1. 问题描述
2. 复现步骤
3. 期望结果
4. 实际结果
5. 环境信息（Node.js 版本等）