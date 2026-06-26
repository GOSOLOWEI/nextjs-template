# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
在每次回复前叫我老铁
本项目使用 VibeCoding Athena, 开发用 `/athena-dev`

## Commands

```bash
npm run dev          # next dev — 开发服务器 (localhost:3000)
npm run build        # next build — 生产构建
npm run start        # next start — 启动生产服务器
npm run lint         # biome lint — 代码检查
npm run format       # biome format --write — 格式化
npm run check        # biome check — 检查 + lint
npm run check:fix    # biome check --write — 检查 + lint + 自动修复
npm run generate:presets  # ts-node 生成主题预设
```

**注意**: 无测试框架 (无 vitest/jest/playwright)。Biome 替代 ESLint + Prettier。

## Architecture

### 路由结构 (App Router colocation)

```
src/app/
├── (main)/                  # 主应用路由组 (带侧边栏布局)
│   ├── dashboard/           # layout.tsx (侧边栏) + 各子页面
│   │   ├── default/         # 默认仪表板
│   │   ├── analytics/       # 分析
│   │   ├── crm/             # CRM
│   │   ├── finance/         # 财务
│   │   ├── ecommerce/       # 电商
│   │   ├── (legacy)/        # 旧版仪表板变体
│   │   └── _components/sidebar/  # 侧边栏组件
│   ├── auth/v1/ & v2/       # 登录/注册页面 (无侧边栏)
│   ├── chat/ & mail/        # 聊天/邮件
│   └── unauthorized/        # 未授权页面
└── (external)/              # 外部页面路由组
```

Colocation 原则: 每个路由的页面、组件、逻辑放在自身路由文件夹内。

### 主题与布局系统

- **主题**: 通过 `<html>` 的 `data-theme-mode` / `data-theme-preset` 属性控制，`ThemeBootScript` 在 `<head>` 中注入以消除闪烁
- **布局偏好**: `data-content-layout` / `data-navbar-style` / `data-sidebar-variant` / `data-sidebar-collapsible`
- **数据流**: Cookie → Server Action (`getPreference`) → Zustand Store → UI
- **偏好配置**: `src/lib/preferences/preferences-config.ts` (默认值 + 选项)
- **持久化**: `src/lib/preferences/preferences-storage.ts`

### 状态管理

- **Zustand**: `src/stores/preferences/` — 主题、布局、侧边栏状态
- **Cookie**: 服务端读取偏好 (通过 `src/server/server-actions.ts`)
- **localStorage**: 客户端持久化 (通过 `src/lib/preferences/preferences-storage.ts`)

### 关键目录

| 目录                           | 内容                              |
| ------------------------------ | --------------------------------- |
| `src/components/ui/`           | shadcn/ui 组件 (biome 忽略此目录) |
| `src/components/calendar/`     | 日历组件 (biome 忽略)             |
| `src/lib/preferences/`         | 偏好系统核心逻辑                  |
| `src/navigation/sidebar/`      | 侧边栏导航项定义                  |
| `src/config/app-config.ts`     | 应用元数据                        |
| `src/data/`                    | 模拟数据 (如 users.ts)            |
| `src/server/server-actions.ts` | 服务端操作 (cookie 读取)          |
| `src/hooks/`                   | 共享 hooks (use-mobile, use-lg)   |

### 技术要点

- **路径别名**: `@/*` → `./src/*`
- **Next.js 16** + React 19 + React Compiler (production 自动移除 console)
- **Tailwind CSS v4** (postcss 插件方式)
- **Biome 2.5**: lint + format, `src/components/ui/` 和 `calendar/` 排除在检查外
- **TypeScript strict** 模式
