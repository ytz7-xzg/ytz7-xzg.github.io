# ytz7's Blog

个人博客，基于 [Astro](https://astro.build/) + [Axi-Theme](https://github.com/Axi404/Axi-Theme)（Apache 2.0）构建，站点结构参考 [EH's Blog](https://github.com/EHnotGod/ehnotgod.github.io)。

站点地址：https://ytz7-xzg.github.io/

## 一、在网页上直接写博客（推荐）

打开 **https://ytz7-xzg.github.io/admin/** → 点「Sign In with Token」→ 粘贴 GitHub 令牌。

- 新建/编辑文章、上传图片都在网页里完成，点保存后自动提交到仓库，1~3 分钟后自动上线。手机也能用。
- 令牌获取：GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token；
  Repository access 选 `Only select repositories` → `ytz7-xzg.github.io`；Permissions 里把 **Contents** 设为 `Read and write`。
- 令牌只保存在你自己的浏览器里，不要发给任何人。
- 后台配置文件：`public/admin/config.yml`

## 二、本地写（可选）

```bash
npm i -g pnpm       # 只需一次
pnpm install        # 安装依赖
pnpm dev            # 本地预览 http://localhost:4321
pnpm build          # 构建到 dist/
```

改完后 `git add . && git commit -m "xxx" && git push`，推送到 `main` 会自动部署。

## 三、文章格式

每篇文章是一个文件夹：`src/content/blogs/<文件夹名>/index.md`，图片放同目录的 `images/` 里。

```md
---
title: 文章标题            # 必填，最多 60 字
publishDate: 2026-12-14   # 必填
description: 一句话简介    # 必填，最多 160 字
category: daily-life      # daily-life 生活 | study 学习 | project 项目 | contest 比赛 | notes 随手记
tags:
  - 标签1
language: zh
draft: false              # true = 草稿，不发布
---

正文，支持 Markdown、代码高亮、KaTeX 公式（$...$ / $$...$$）。

![图片说明](images/01.png)
```

站内链接请带 `/zh` 前缀，例如 `[大三上](/zh/blog/大三上)`。

## 四、改个人信息

| 要改什么 | 改哪里 |
| --- | --- |
| 站名、作者名、简介、GitHub、邮箱、所在地 | `src/site.config.ts` |
| 分类 | `src/utils/categories.ts`（同时改 `public/admin/config.yml` 里的分类选项） |
| 首页「About」那段话 | `src/pages/zh/index.astro`、`src/pages/index.astro` |
| 教育经历（首页显示） | `src/data/education.ts` |
| 关于页 | `src/pages/zh/about/index.astro`、`src/pages/about/index.astro` |
| 友链 | `public/links.json` |
| 头像 | `src/assets/avatar.png`、`public/avatar/avatar.png` |
| favicon | `public/favicon/` |

## 部署说明

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages。
仓库 Settings → Pages → Source 需选择 **GitHub Actions**。
