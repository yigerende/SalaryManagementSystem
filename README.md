# 薪酬管理系统

基于 React + Vite + Tailwind CSS 构建的薪酬管理模块前端应用。

## 项目简介

这是一个企业级薪酬管理模块，提供了完整的员工薪资管理功能，包括：

- 员工列表管理
- 考勤管理
- 业绩管理
- 社会保险管理
- 住房公积金管理
- 佣金管理
- 浮动底薪管理
- 其他附加管理
- 其他扣除管理
- 其他代扣管理
- 税务管理
- 薪酬计算
- 工资条生成
- 数据仪表盘

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite 6
- **样式**: Tailwind CSS 4
- **UI 组件库**: Radix UI + shadcn/ui
- **图表**: Recharts
- **路由**: React Router 7
- **图标**: Lucide React

## 本地开发

### 环境要求

- Node.js >= 18
- pnpm >= 8 (推荐) 或 npm >= 9

### 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install
```

### 启动开发服务器

```bash
# 使用 pnpm
pnpm dev

# 或使用 npm
npm run dev
```

开发服务器启动后，打开 http://localhost:5173 查看应用。

### 构建生产版本

```bash
# 使用 pnpm
pnpm build

# 或使用 npm
npm run build
```

构建产物将输出到 `dist` 目录。

## 项目结构

```
SalaryManagementSystem/
├── src/
│   ├── app/
│   │   ├── components/     # UI 组件
│   │   │   ├── figma/      # Figma 设计组件
│   │   │   ├── layout/     # 布局组件
│   │   │   └── ui/         # 基础 UI 组件
│   │   ├── pages/          # 页面组件
│   │   ├── App.tsx         # 应用根组件
│   │   └── routes.ts       # 路由配置
│   ├── lib/
│   │   └── utils.ts        # 工具函数
│   ├── styles/             # 样式文件
│   └── main.tsx            # 应用入口
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## 敏感数据说明

本项目不包含任何敏感数据（如密码、API 密钥等）。如需配置环境变量，请在项目根目录创建 `.env` 文件：

```env
# 示例环境变量（根据实际需要添加）
VITE_API_BASE_URL=http://localhost:3000
```

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。

## 致谢

本项目使用了以下开源项目：

- [shadcn/ui](https://ui.shadcn.com/) - 精美的可复制粘贴的 React 组件
- [Radix UI](https://www.radix-ui.com/) - 无样式、可访问的 UI 组件
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [MUI](https://mui.com/) - React 组件库
- [Recharts](https://recharts.org/) - 基于 React 的图表库
