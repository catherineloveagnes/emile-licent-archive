#!/bin/bash
cd /Users/imac/emile-licent-archive
git checkout -b gh-pages
cp -r dist/* .
git add -A
git commit -m "Deploy to GitHub Pages"
git push -f origin gh-pages
echo "✅ 部署完成！网站地址：https://catherineloveagnes.github.io/emile-licent-archive/"
