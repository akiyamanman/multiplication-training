#!/bin/bash

# GitHub Pages デプロイスクリプト

echo "🚀 GitHub Pages へのデプロイを開始します..."

# Git の初期設定確認
if [ ! -d ".git" ]; then
    echo "Git リポジトリを初期化しています..."
    git init
    git branch -M main
fi

# ファイルをステージング
echo "ファイルをステージングしています..."
git add .

# コミット
echo "コミットを作成しています..."
git commit -m "Deploy to GitHub Pages - $(date '+%Y-%m-%d %H:%M:%S')"

# リモートリポジトリの設定確認
if ! git remote | grep -q "origin"; then
    echo "⚠️  リモートリポジトリが設定されていません"
    echo "以下のコマンドでリモートリポジトリを追加してください："
    echo "git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git"
    exit 1
fi

# プッシュ
echo "GitHub にプッシュしています..."
git push origin main

echo "✅ デプロイが完了しました！"
echo "GitHub リポジトリの Settings → Pages で GitHub Pages を有効にしてください。"