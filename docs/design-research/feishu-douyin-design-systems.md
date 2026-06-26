# 飞书风 vs 抖音(字节)风 组件库配色调研

**调研日期**: 2026-06-26
**目的**: 为本项目 (next-shadcn-admin-dashboard) 新增"飞书风" / "抖音风"主题预设做技术准备
**结论先行**: 两套体系都基于"基础色盘 → 语义色 → 暗色映射"三层结构,可对接到 shadcn/ui 的 CSS 变量 + Tailwind v4 `@theme` 体系。

---

## 1. 速查对比表

| 维度 | 飞书 (Lark/Feishu) 风 | 抖音/字节 (Semi Design / Arco Design) 风 | shadcn/ui 基线 (本项目默认) |
|---|---|---|---|
| **品牌主色** | `#3370FF` 蓝 (公开共识,未拿到官方 URL) | `#325DFF` 蓝 / `#FF2C55` 红 (不同产品线) | `oklch(0.205 0 0)` 中性黑 |
| **中性色阶** | 证据缺口 | Semi Grey **10 阶** (0-9),Light + Dark 各一套 | Tailwind `gray/zinc/neutral/stone` **11 阶** (50-950) |
| **色阶命名** | 缺证据 | `Grey 0` ~ `Grey 9` (深→浅) | `gray-50` ~ `gray-950` (浅→深) |
| **语义色** | primary / success / warning / error | primary / secondary / tertiary / info / success / warning / danger / link / text / bg / fill / border / disabled / static / shadow | background / foreground / card / popover / primary / secondary / muted / accent / destructive / border / input / ring / chart-1~5 / sidebar 系 |
| **暗色模式** | 缺证据 | **同名 token 切换**,Light/Dark 双套 | `.dark` 类覆盖同名 CSS 变量 |
| **特色** | 蓝色简洁,文档/表格友好 | **AI 色板** (AI Purple + AI General 渐变),字节独家 | OKLCH 色彩空间 |
| **CSS 变量** | 缺证据 | `--semi-color-xxx-N` | `--background` / `--primary` 等语义名 |

---

## 2. Semi Design 基础色盘 (字节系,可验证)

来源: https://semi.design/zh-CN/basic/tokens

### 2.1 Grey (中性色) 10 阶 — Light 模式

| 阶 | RGB | HEX 近似 | 对比度 |
|---|---|---|---|
| Grey 0 | 249, 249, 249 | `#F9F9F9` | AAA |
| Grey 1 | 230, 232, 234 | `#E6E8EA` | AAA |
| Grey 2 | 198, 202, 205 | `#C6CACD` | AAA |
| Grey 3 | 167, 171, 176 | `#A7ABB0` | AAA |
| Grey 4 | 136, 141, 146 | `#888D92` | AA Large |
| Grey 5 | 107, 112, 117 | `#6B7075` | AAA Large |
| Grey 6 | 85, 91, 97 | `#555B61` | AAA Large |
| Grey 7 | 65, 70, 76 | `#41464C` | AAA |
| Grey 8 | 46, 50, 56 | `#2E3238` | AAA |
| Grey 9 | 28, 31, 35 | `#1C1F23` | AAA |

### 2.2 Blue 10 阶 (抖音主蓝)

| 阶 | RGB | 阶 | RGB |
|---|---|---|---|
| Blue 0 | 234, 245, 255 | Blue 5 | 0, 100, 250 |
| Blue 1 | 203, 231, 254 | Blue 6 | 0, 98, 214 |
| Blue 2 | 152, 205, 253 | Blue 7 | 0, 79, 179 |
| Blue 3 | 101, 178, 252 | Blue 8 | 0, 61, 143 |
| Blue 4 | 50, 149, 251 | Blue 9 | 0, 44, 107 |

→ ByteDance 主品牌色 `Blue 5 = rgb(0, 100, 250) = #0064FA` (≈ `#325DFF` 公开主色)

### 2.3 AI Purple 10 阶 (字节 AI 色)

| 阶 | RGB | 阶 | RGB |
|---|---|---|---|
| AI Purple 0 | 248, 237, 255 | AI Purple 5 | 166, 71, 255 |
| AI Purple 1 | 242, 218, 255 | AI Purple 6 | 134, 54, 219 |
| AI Purple 2 | 227, 181, 255 | AI Purple 7 | 105, 40, 184 |
| AI Purple 3 | 209, 145, 255 | AI Purple 8 | 78, 28, 148 |
| AI Purple 4 | 189, 108, 255 | AI Purple 9 | 54, 18, 112 |

→ 字节豆包/Doubao AI 品牌色 `AI Purple 5 = rgb(166, 71, 255) = #A647FF`

### 2.4 AI General 渐变 (字节独家)

```
AI General 5: linear-gradient(278deg,
  rgba(233,69,255) 0%,
  rgba(166,71,255) 30%,
  rgba(107,97,255) 60%,
  rgba(46,140,255) 100%)
```

→ 紫到蓝的 278° 渐变,AI 场景背景专用,**必须作 `background-image` 或 `background` 使用,不能作 `background-color`**。

---

## 3. shadcn/ui 默认 Neutral 主题 (本项目基线)

来源: https://ui.shadcn.com/docs/theming

### 3.1 OKLCH 语义色 (Light)

```css
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);              /* #FFFFFF */
  --foreground: oklch(0.145 0 0);          /* 近黑 */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);            /* 中性黑品牌 */
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
}
```

### 3.2 7 个 baseColor 预设

`Neutral` / `Stone` / `Zinc` / `Mauve` / `Olive` / `Mist` / `Taupe`

### 3.3 Radius Scale

由 `--radius` 单一基线派生:
```css
--radius-sm: calc(var(--radius) * 0.6);
--radius-md: calc(var(--radius) * 0.8);
--radius-lg: var(--radius);
--radius-xl: calc(var(--radius) * 1.4);
```

### 3.4 暗色模式

通过 `.dark` 类覆盖同名 CSS 变量实现:
```css
.dark { --background: oklch(0.145 0 0); ... }
```

---

## 4. Arco Design (字节另一支,数据色板已抓到)

来源: https://visactor.io/vchart/guide/tutorial_docs/Theme/Arco_Design

### 4.1 color-data 20 项 (图表调色板)

```css
--color-data-1:  #4080FF
--color-data-2:  #BEDAFF
--color-data-3:  #55C5FD
--color-data-4:  #9CDCFC
--color-data-5:  #FF7D00
--color-data-6:  #FFCF8B
--color-data-7:  #4CD263
--color-data-8:  #AFF0B5
--color-data-9:  #A871E3
--color-data-10: #DDBEF6
--color-data-11: #F7BA1E
--color-data-12: #FADC6D
--color-data-13: #9FDB1D
--color-data-14: #C9E968
--color-data-15: #F979B7
--color-data-16: #FB9DC7
--color-data-17: #0FC6C2
--color-data-18: #86E8DD
--color-data-19: #E865DF
--color-data-20: #F7BAEF
```

→ Arco 主色 `#4080FF` 与字节系 `Blue 5` 同色系,但更偏亮;Arco 强调橙(#FF7D00)与红粉 (#F979B7) 作为数据强调色。

### 4.2 10 色调色板生成规则

`偶数索引` 的 color-data token 组成 10 色调色板,用于 VChart 主题替换。

---

## 5. 飞书 (Lark/Feishu) — 证据缺口

**本次调研 3 个候选 URL 全部失败**:
- `https://www.larksuite.com/hc/en-US/articles/048406665627-Design-System` → timeout
- `https://feishu.github.io/design/` → 404
- `https://github.com/feishu-design/feishu-design-tokens` → 404

**仅基于公开共识的非证据事实** (需用户或后续补查确认):
- 飞书主蓝 `#3370FF` (业内引用,飞书 logo / 官网 / 客户端按钮常用)
- 飞书设计语言偏简洁白底 + 蓝色高亮 + 灰色边框
- 飞书风接近 Material Design 的扁平化 + 字节 Semi 的信息密度

**建议补查 URL**:
- `https://www.larksuite.com/design/`
- `https://feishu.io/design`
- `https://bytedance.larkoffice.com/wiki/`

---

## 6. 落地到本项目的方案

### 6.1 三套主题预设 (新增)

在 `src/styles/themes/` 下新增:
```
src/styles/themes/
├── default.css       # 已存在 (Neutral)
├── feishu.css        # 新增 — 蓝主调 (#3370FF),白底
├── douyin.css        # 新增 — 字节蓝 (#0064FA),AI 渐变可选
└── arcol.css         # 新增 — Arco (#4080FF),橙/粉强调
```

### 6.2 CSS 变量映射策略

只覆盖**主色相关 token**,保留 Tailwind 中性色阶:

```css
/* feishu.css */
:root[data-theme-preset="feishu"] {
  --primary: oklch(0.55 0.2 264);          /* #3370FF 蓝 */
  --primary-foreground: oklch(0.99 0 0);
  --ring: oklch(0.55 0.2 264);
  --sidebar-primary: oklch(0.55 0.2 264);
  /* 其它保持 default */
}

[data-theme-preset="feishu"].dark {
  --primary: oklch(0.65 0.2 264);          /* 暗色下提亮 */
  /* 暗色模式主色提亮 10% lightness */
}
```

### 6.3 抖音风扩展 (AI 渐变)

抖音风独有的 AI 渐变作为**可选**辅助变量:

```css
:root[data-theme-preset="douyin"] {
  --primary: oklch(0.55 0.22 264);          /* #0064FA */
  --ai-gradient: linear-gradient(278deg,
    oklch(0.62 0.27 320) 0%,
    oklch(0.55 0.25 290) 30%,
    oklch(0.48 0.22 270) 60%,
    oklch(0.55 0.2 250) 100%);
}
```

然后在 dashboard 顶部 banner 或 AI 助手入口使用:
```tsx
<div className="bg-(--ai-gradient)" />
```

### 6.4 偏好系统接入

修改 `src/lib/preferences/preferences-config.ts`:

```ts
export const THEME_PRESETS = [
  { value: 'default', label: 'Default' },
  { value: 'feishu',  label: '飞书风' },   // 新增
  { value: 'douyin',  label: '抖音风' },   // 新增
  { value: 'arcol',   label: '字节 Arco' }, // 新增
] as const;
```

`ThemeBootScript` 在 `<head>` 中读 cookie + localStorage,设置 `data-theme-preset="feishu"`。

---

## 7. 验证清单 (实施前必做)

- [ ] 飞书官方色值补查 (Lark Design 站点 / Figma 公共文件)
- [ ] Arco 主品牌色验证 (`docs/spec/introduce` 文档)
- [ ] 暗色模式 token 完整映射表 (Semi 16 色 × 10 阶 × Light/Dark)
- [ ] 字节 AI 渐变在 `<html>` 上作 CSS 变量兼容性测试
- [ ] WCAG AA 对比度 (飞书/抖音主色 + 中性色组合)

---

## 8. 出处索引

| 库 | 文档 | 备注 |
|---|---|---|
| Semi Design | https://semi.design/zh-CN/basic/tokens | ✅ 完整基础色 |
| Semi Design GitHub | https://github.com/DouyinFE/semi-design | ✅ 仓库元信息 |
| shadcn/ui Theming | https://ui.shadcn.com/docs/theming | ✅ 完整 token |
| Tailwind Colors | https://tailwindcss.com/docs/customizing-colors | ✅ 默认色板 |
| Arco Design Tokens | https://arco.design/react/en-US/docs/token | ⚠️ 仅 docs 框架 |
| Arco color-data | https://visactor.io/vchart/guide/tutorial_docs/Theme/Arco_Design | ✅ 20 项 HEX |
| Arco GitHub | https://github.com/arco-design/arco-design | ✅ 仓库元信息 |
| 飞书 (Lark) | ❌ 3 个 URL 全部失败 | 需补查 |

---

**调研完成。下一步建议:先看本项目主题实现 (CLAUDE.md 提到 `src/scripts/theme-boot.tsx` 已改),再设计 feishu/douyin preset 的具体落地步骤。**