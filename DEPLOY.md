# 部署上线指南

把你的作品集网站部署到公网，让别人通过网址访问。

---

## 一、先本地打包（可选自测）

在项目根目录执行：

```bash
npm run build
```

打包完成后会生成 `dist` 文件夹，里面就是可部署的静态文件。本地可先运行 `npm run preview` 预览打包效果。

---

## 二、推荐方式：用 Vercel 部署（免费、最简单）

1. **把代码放到 GitHub**
   - 在 [GitHub](https://github.com) 新建一个仓库（如 `portfolio`）
   - 在本地执行：
     ```bash
     git init
     git add .
     git commit -m "init"
     git branch -M main
     git remote add origin https://github.com/你的用户名/portfolio.git
     git push -u origin main
     ```

2. **用 Vercel 部署**
   - 打开 [vercel.com](https://vercel.com)，用 GitHub 登录
   - 点击 **Add New → Project**，选择你的 `portfolio` 仓库
   - **Build and Output Settings** 保持默认即可（Vercel 会自动识别 Vite）：
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - 点击 **Deploy**，等一两分钟

3. **获得网址**
   - 部署完成后会得到一个地址，例如：`https://portfolio-xxx.vercel.app`
   - 可在 Vercel 项目里绑定自己的域名（可选）

之后每次往 GitHub 推送代码，Vercel 会自动重新部署。

---

## 三、其他方式

### Netlify

1. 打开 [netlify.com](https://www.netlify.com)，用 GitHub 登录
2. **Add new site → Import an existing project**，选 GitHub 和你的仓库
3. Build command: `npm run build`，Publish directory: `dist`
4. 部署后会得到 `https://xxx.netlify.app` 这样的网址

### 手动上传 dist（适合不想用 Git 的情况）

1. 本地执行 `npm run build`
2. 把 **整个 `dist` 文件夹里的内容**上传到任意静态托管：
   - 如 **Cloudflare Pages**：拖拽上传 `dist` 目录
   - 或自己的服务器：把 `dist` 里的文件放到 Nginx/Apache 的网站根目录

---

## 四、部署后建议

- 在 Vercel/Netlify 里可免费绑定自己的域名（例如 `www.你的名字.com`）
- 若使用自定义域名，需在域名服务商处添加平台要求的 CNAME 或 A 记录，按页面提示操作即可
