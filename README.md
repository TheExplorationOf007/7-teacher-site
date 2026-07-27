# 7老师的好奇实验室

一个轻量、温暖的静态个人网站，用来收藏灵感、发起小挑战，并记录生活中的微小观察。

在线访问：[https://theexplorationof007.github.io/7-teacher-site/](https://theexplorationof007.github.io/7-teacher-site/)

## 项目内容

- 探索主题与灵感收藏
- 七日微型实验
- 本月观察清单（进度保存在浏览器本地）
- 随机“今日灵感”和问题卡片
- 一篇独立的实验室手记文章
- 适配手机与电脑屏幕

## 技术栈

这是一个纯静态前端网站，没有后端，也不需要安装 Node.js、npm 或 Python 依赖。

- HTML
- CSS
- JavaScript

## 文件结构

```text
7-teacher-site/
├── index.html                         # 网站首页
├── styles.css                         # 网站样式与响应式布局
├── script.js                          # 页面交互逻辑
└── articles/
    └── make-a-day-different.html      # 独立文章页
```

## 本地运行

### 方法一：使用 VS Code Live Server（推荐）

1. 用 VS Code 打开整个项目文件夹。
2. 安装扩展 **Live Server**。
3. 右键 `index.html`，选择 **Open with Live Server**。
4. 浏览器会打开一个本地网址，例如 `http://127.0.0.1:5500/`。

### 方法二：使用 Python 临时服务器

在项目根目录打开终端并运行：

```powershell
py -m http.server 8000
```

然后在浏览器访问：

```text
http://localhost:8000
```

停止运行时，在终端按 `Ctrl + C`。

## 部署

本站已通过 GitHub Pages 部署，访问地址为：

[https://theexplorationof007.github.io/7-teacher-site/](https://theexplorationof007.github.io/7-teacher-site/)

若以后重新配置部署，可在仓库中依次打开：

`Settings → Pages → Deploy from a branch → main → /(root) → Save`

## 更新网站

修改 `index.html`、`styles.css` 或 `script.js` 后，将改动提交并推送到 GitHub。GitHub Pages 通常会在几分钟内自动更新线上网站。
