# ⚡ 假面骑士变身音效系统 (Kamen Rider Henshin Sound System)

一款基于 Electron + React + TypeScript 的桌面应用，模拟假面骑士变身场景，提供沉浸式的骑士变身体验。

## ✨ 核心特色

- 🎵 **真实音效** — 支持变身音、必杀技、形态切换、武器音效等多种分类
- 🖼️ **角色立绘** — 每个骑士/形态配有立绘展示位
- 🎨 **8套主题** — Zero-One 霓虹、Saber 烈焰、Decade 品红、W 双色、OOO 欲望、Build 实验、Geats 白、暗黑昭和
- ⚡ **定制变身流程** — 每个骑士拥有独立的变身操作步骤，还原剧中体验
- ⭐ **收藏 & 最近使用** — 快速访问常用骑士
- 📥 **音效下载管理** — 内置下载模块，支持本地导入

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 开发模式运行
npm run electron:dev

# 构建生产版本
npm run electron:build
```

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Electron + React + TypeScript |
| UI | Tailwind CSS + 自定义主题变量 |
| 音频 | Howler.js |
| 数据库 | SQLite (sql.js) |
| 状态管理 | Zustand |
| 构建 | Vite + electron-builder |

## 📁 项目结构

```
kamen-rider-system/
├── electron/          # Electron 主进程
│   ├── main.ts        # 入口
│   ├── preload.ts     # 预加载脚本
│   ├── database/      # SQLite 数据库
│   ├── ipc/           # IPC 通信处理
│   └── download/      # 下载管理器
├── src/               # React 渲染进程
│   ├── components/    # UI 组件
│   ├── pages/         # 页面组件
│   ├── stores/        # Zustand 状态
│   ├── types/         # TypeScript 类型
│   └── utils/         # 工具函数
└── resources/         # 打包资源
```

## 📊 数据覆盖

| 时代 | 代表作品 |
|------|---------|
| 昭和 | 假面骑士1号、Black RX |
| 平成一期 | Kuuga、Decade、Den-O |
| 平成二期 | W、OOO、Build |
| 令和 | Zero-One、Saber、Revice、Geats |

## 📝 License

MIT
