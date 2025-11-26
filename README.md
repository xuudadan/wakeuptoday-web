# 时尚服饰商城

一个现代化的服饰产品电商网站，使用 React + Vite 构建。

## 功能特性

- 🛍️ 产品展示和浏览
- 🔍 按分类筛选产品
- 📱 响应式设计，支持移动端
- 🛒 购物车功能
- 💳 产品详情页面
- 🎨 现代化的UI设计

## 技术栈

- React 18
- React Router DOM
- Vite
- CSS3

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产版本：
```bash
npm run preview
```

## 项目结构

```
独立站/
├── src/
│   ├── components/      # 可复用组件
│   │   ├── Header.jsx
│   │   └── ProductCard.jsx
│   ├── pages/          # 页面组件
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Cart.jsx
│   ├── context/        # React Context
│   │   └── CartContext.jsx
│   ├── data/          # 数据文件
│   │   └── products.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## 使用说明

1. 首页展示所有产品，可以通过分类按钮筛选
2. 点击产品卡片查看详情
3. 在详情页选择尺码、颜色和数量后加入购物车
4. 在购物车页面管理商品，可以修改数量或删除商品
5. 购物车数据会保存在本地存储中

## 自定义

- 修改 `src/data/products.js` 来添加或修改产品
- 修改 CSS 文件来自定义样式
- 可以根据需要添加更多功能，如用户登录、支付等

