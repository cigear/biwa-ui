// src/routes/+layout.js
export const prerender = false; // 关闭预渲染，因为我们要的是纯 SPA 模式
export const ssr = false;       // 彻底关闭服务端渲染，让它像纯 Vite 项目一样工作
