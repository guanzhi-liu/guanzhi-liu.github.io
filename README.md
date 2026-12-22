# Guanzhi Liu

[个人主页](https://guanzhi-liu.github.io/) · [发布记录](https://github.com/guanzhi-liu/guanzhi-liu.github.io/actions)

这是一个中英文静态站点。首页根据浏览器语言选择中文或英文，手动切换后会保存偏好。网站基于 [PRISM](https://github.com/xyjoey/PRISM) 的配置、国际化与论文模块，重新设计了个人介绍、项目和动态区域。原项目的 MIT 许可保留在 [LICENSE](LICENSE)。

## 更新内容

英文内容在 `content/`，中文在 `content_zh/`。如果中文目录中没有对应文件，会读取默认内容。可直接在 GitHub 网页上点击铅笔编辑并提交到 `main`。

| 需要修改的内容 | 文件 |
| --- | --- |
| 姓名、身份、单位、头像、联系方式 | [config.toml](content/config.toml) |
| 中文资料覆盖项 | [中文配置](content_zh/config.toml) |
| 简介 | [中文](content_zh/bio.md) / [英文](content/bio.md) |
| 精选项目 | [中文](content_zh/projects.toml) / [英文](content/projects.toml) |
| 近期动态（按文件顺序显示，月份用 YYYY-MM） | [中文](content_zh/news.toml) / [英文](content/news.toml) |
| 学术论文（中英文共用） | [publications.bib](content/publications.bib) |

- 在 `[author]` 下填写 `title` 和 `institution`。头像放入 `public/`，例如保存为 `public/photo.jpg`，再设置 `avatar = "/photo.jpg"`。留空时显示山景插图。
- 在 `[social]` 下填写 `email`、`google_scholar` 和 `orcid` 即可显示相应链接。这里只填写希望公开的联系方式。
- 复制项目文件中的 `[[items]]` 段即可添加项目。插图路径从 `public/` 下开始写，例如 `/town.svg`。
- 从 Zotero 或 Google Scholar 导出 BibTeX，放入 `content/publications.bib`。有条目后会自动显示[论文导航](https://guanzhi-liu.github.io/publications/)，支持按标题、作者、年份与类型查找，查看摘要并复制引用。

## 本地预览

使用 Node.js 24 和 npm，在项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 [localhost:3000](http://localhost:3000)。如果修改配置后没有即时更新，重启开发服务即可。

## 检查与发布

```sh
npm run lint
npm run check
npm run build
```

构建会生成 `out/`。推送到 `main` 后，[GitHub Actions](.github/workflows/pages.yml) 会自动构建和发布，无需上传本地构建产物。山景 SVG 已随仓库提供，调整曲线算法后可执行 `node scripts/landscape.mjs` 重新生成。
