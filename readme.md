# 构建

### 构建二进制文件
```shell
bun run compile
```

### 使用构建docker镜像
```shell
bun run compile
docker build -t demo:latest .
```

### 使用bun runtime构建docker镜像
```shell
docker build -f dockerfile.bun -t demo:latest .
```