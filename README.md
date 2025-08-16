# 掛け算トレーニングアプリ

1〜19の数字を使った掛け算トレーニングWebアプリケーションです。

## 機能

- 1〜19の掛け算問題をランダムに出題（1桁×1桁、×1、×2、×10は除外）
- 問題数を選択可能（10、20、30、50、100問）
- リアルタイムで正答率を表示
- 履歴機能で最近の10問を確認可能
- モバイル対応（数字専用キーボード表示）
- レスポンシブデザイン

## デプロイ方法

### GitHub Pages でのデプロイ

1. GitHubで新しいリポジトリを作成
2. 以下のコマンドを実行：

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

3. GitHubリポジトリの Settings → Pages へ移動
4. Source を "Deploy from a branch" に設定
5. Branch を "main" と "/ (root)" に設定
6. Save をクリック

数分後、`https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/` でアプリにアクセスできます。

### Vercel でのデプロイ

1. [Vercel](https://vercel.com) にアクセス
2. "Import Project" をクリック
3. GitHubリポジトリを選択
4. デプロイ設定はデフォルトのままでOK
5. "Deploy" をクリック

### Netlify でのデプロイ

1. [Netlify](https://www.netlify.com) にアクセス
2. dist フォルダをドラッグ&ドロップ
3. または GitHubと連携してデプロイ

## ローカルでの実行

ファイルをダブルクリックするか、ローカルサーバーを起動：

```bash
# Python の場合
python -m http.server 8000

# Node.js の場合
npx http-server
```

## 技術スタック

- HTML5
- CSS3
- Vanilla JavaScript
- レスポンシブデザイン

## ライセンス

MIT