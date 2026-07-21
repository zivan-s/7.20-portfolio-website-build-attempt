# 序 / XU — 视觉设计作品集

可部署到任意普通 Web 服务器的静态作品集网站。页面使用 React 与 Vite 构建，成品不需要 Node.js、数据库或 Cloudflare Workers 常驻运行。

## 本地开发

要求 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

## 生成静态网站

```bash
npm ci
npm run build
```

构建完成后，将 `static-dist/` 目录中的全部文件上传到服务器网站根目录即可。

## Nginx 示例

```nginx
server {
    listen 80;
    server_name portfolio.zivan.cn;
    root /var/www/xu-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

生产环境建议使用 Certbot 或服务器面板为 `portfolio.zivan.cn` 开启 HTTPS。
