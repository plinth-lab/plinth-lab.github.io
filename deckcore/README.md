# 磐台（Plinth DeckCore）官网与使用文档

基于 VitePress 搭建的品牌官网、零后端交互演示沙盒与中文技术文档站。

## 本地预览与构建

```bash
cd website
npm install
npm run dev      # 本地开发预览
npm run build    # 生成静态站点至 docs/.vitepress/dist
npm run preview  # 本地预览构建产物
```

## 免费托管部署方式

### 方式一：Cloudflare Pages（推荐：可直接连接私有仓库，无需公开源码）

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
2. 授权并选择私有仓库 `plinth-lab/deckcore`；
3. 填写构建配置：
   - **Root directory**：`website`
   - **Build command**：`npm run build`
   - **Build output directory**：`docs/.vitepress/dist`
   - **Environment variables**：`NODE_VERSION = 20`
4. 保存后每次推送 `main` 分支即自动构建发布，支持免费绑定自有品牌域名（如 `deckcore.plinth-lab.com`）与自动 HTTPS。

也可以直接通过 CLI 手动上传（无需绑定 Git）：

```bash
cd website
npm run build
npx wrangler pages deploy docs/.vitepress/dist --project-name=deckcore
```

### 方式二：GitHub Pages（使用公开文档仓库承载静态产物）

1. 在 `plinth-lab` 组织下创建公开仓库 `plinth-lab.github.io`（地址 `https://plinth-lab.github.io/`）或 `deckcore-docs`（地址 `https://plinth-lab.github.io/deckcore-docs/`）。
2. 若部署在子路径，构建时传入 `DOCS_BASE`：

```bash
cd website
DOCS_BASE=/deckcore-docs/ npm run build
```

3. 将 `docs/.vitepress/dist` 内容推送到该公开仓库的 `gh-pages` 分支即可免费上线。
