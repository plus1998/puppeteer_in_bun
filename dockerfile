# 使用 Puppeteer 官方镜像作为基础镜像
FROM ghcr.io/puppeteer/puppeteer:latest

# 设置工作目录
WORKDIR /workspace/app

USER root

# 复制 release/app 到容器中
COPY release/app ./app

# 设置应用权限
RUN chmod +x ./app

# 环境变量
ENV NODE_ENV=production

# 启动应用
CMD ["/workspace/app/app"]
