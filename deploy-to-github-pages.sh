#!/bin/bash
# 部署到 GitHub Pages 的脚本

echo "正在构建项目..."
npm run build

echo "准备部署到 GitHub Pages..."
cd dist

# 初始化 git 仓库（如果不存在）
if [ ! -d ".git" ]; then
  git init
fi

# 添加所有文件
git add .

# 提交
git commit -m "Deploy to GitHub Pages"

# 推送到 GitHub Pages
echo "请输入你的 GitHub 仓库地址（如: https://github.com/你的用户名/仓库名.git）:"
read REPO_URL

git remote add origin $REPO_URL 2>/dev/null || git remote set-url origin $REPO_URL

# 推送到 gh-pages 分支
git branch -M gh-pages
git push -f origin gh-pages

# 打开网站
REPO_NAME=$(basename $REPO_URL .git)
echo "✅ 部署成功！"
echo "网站地址: https://你的用户名.github.io/$REPO_NAME/"
