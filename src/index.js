// 入口文件：在这里引入样式和编写 JavaScript 逻辑
import "./styles/main.css";

// 一个简单的计数器示例，演示 JS 如何操作 DOM
const button = document.getElementById("counter-btn");
let count = 0;

button.addEventListener("click", () => {
  count += 1;
  button.textContent = `点击了 ${count} 次`;
});

console.log("index.js 已加载，开始学习吧！");
