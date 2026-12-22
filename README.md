# Guanzhi Liu · 刘冠志

[学术主页](https://guanzhi-liu.github.io/) · [论文目录](https://guanzhi-liu.github.io/publications/) · [发布记录](https://github.com/guanzhi-liu/guanzhi-liu.github.io/actions)

基于 [PRISM](https://github.com/xyjoey/PRISM) 的配置、语言切换和 BibTeX 解析模块，采用 Next.js 静态导出。页面布局参考 [Haoyu Zheng 的学术主页](https://hitzhy.github.io/)。原项目的 MIT 许可见 [LICENSE](LICENSE)。

## 编辑内容

| 内容 | 英文与通用数据 | 中文 |
| --- | --- | --- |
| 姓名、学校、头像、研究方向、学术链接 | [config.toml](content/config.toml) | [中文配置](content_zh/config.toml) |
| 个人简介 | [bio.md](content/bio.md) | [中文简介](content_zh/bio.md) |
| 机器人实验、在投论文、在研工作、专利、荣誉 | [research.toml](content/research.toml) | [中文研究资料](content_zh/research.toml) |
| 已发表论文 | [publications.bib](content/publications.bib) | 中英文共用 |

- 首页跟随浏览器语言，访客切换语言和主题后会记住偏好。
- 论文目录读取 BibTeX 文件中的全部条目。添加 `selected = {true}` 后，该条目也会出现在首页。支持 DOI 跳转、BibTeX 复制、按作者或标题搜索、年份与类型筛选。
- 在投稿件和研究计划单独存放在两个语言版本的 `research.toml`，待正式发表后再将书目信息加入 BibTeX 文件并同步移除原来的在研或在投条目。
- 地空协同项目配图为 AI 生成的概念示意图。更换实拍图片时，将图片放到 `public/`，同步修改两个语言版本的 `robotics.image`、`alt`、`caption` 和项目阶段。
- GitHub 仓库和网页均公开。提交前检查图片元数据，避免上传未公开稿件、通知书、证件或个人联系方式。

## 本地预览

使用 Node.js 24 与 npm。在项目根目录执行以下命令，打开 [localhost:3000](http://localhost:3000)。

```sh
npm ci
npm run dev
```

## 构建与发布

```sh
npm run lint
npm run check
npm run build
```

网站输出到 `out/`。推送至 `main` 后，[GitHub Actions](.github/workflows/pages.yml) 自动构建并部署到 GitHub Pages。
