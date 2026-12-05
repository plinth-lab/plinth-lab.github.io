# 磐石工坊（Plinth Lab）官方门户与产品文档仓库

本仓库统一承载 **磐石工坊（Plinth Lab）** 旗下产品的品牌官网、在线交互演示与使用文档，按产品分子目录独立构建与部署。

## 目录规划

- `deckcore/`：磐台（Plinth DeckCore）官网、零后端交互沙盒与中文使用文档
- `portal/`：（预留）磐石工坊总门户首页
- `action-library/`：（预留）动作库产品官网与演示

## Cloudflare Pages 部署配置（以 `deckcore/` 为例）

| 配置项 | 值 |
|---|---|
| Repository | `plinth-lab/plinth-lab.github.io` |
| Production branch | `main` |
| Root directory | `deckcore` |
| Build command | `npm run build` |
| Build output directory | `docs/.vitepress/dist` |
| Environment variable | `NODE_VERSION = 20` |
