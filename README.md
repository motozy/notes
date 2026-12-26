# 技術メモ

GitHub Pages と Jekyll で公開する技術メモです。記事の原本は `docs/articles/` 内の Markdown です。

## 初回設定

1. GitHub の公開先リポジトリに `main` ブランチをプッシュします。
2. リポジトリの **Settings → Pages → Build and deployment** を開きます。
3. **Source** で **Deploy from a branch** を選び、ブランチを `main`、フォルダを `/docs` にして保存します。
4. デプロイ完了後、同じ設定画面で公開 URL を確認します。プロジェクトサイトの標準 URL は `https://username.github.io/repository-name/` です。

サイト名と概要は `docs/_config.yml` の `title` と `description` で変更できます。

## 記事の追加と修正

`docs/articles/` 以下の任意のサブディレクトリに `.md` ファイルを追加します。既存記事は同じ場所で編集します。先頭には YAML Front Matter の区切りが必要です。項目はすべて省略でき、タイトルの既定値はファイル名、カテゴリの既定表示は「未分類」です。カテゴリを増やすには記事の `category` に新しい名前を書きます。同じカテゴリ内の記事はファイルパス順に並びます。

```markdown
---
title: 配列の走査
date: 2026-12-26
category: プログラミング
tags:
  - C++
---

# 配列の走査

本文をここに書きます。
```

記事ページではタイトルが見出しになります。本文先頭にタイトルと同じ第1見出しを置いた場合は、公開ページで1回だけ表示します。本文の節には `##` 以降を使います。

VS Code で Markdown プレビューを開いて確認し、コミットして `main` にプッシュすると記事一覧と公開ページが更新されます。表示確認用の2本は `docs/articles/ai/softmax.md` と `docs/articles/programming/array-max.md` にあり、不要になったら両方を削除できます。

## Markdown の記述例

コードブロックの開始行で言語を指定すると、公開サイトで Rouge が色を付けます。

````markdown
```cpp
int square(int value)
{
    return value * value;
}
```
````

図は `mermaid` のコードブロックに書きます。数式はインラインを `$...$`、ブロックを前後の独立した `$$` 行で囲みます。

````markdown
```mermaid
flowchart LR
    A[入力] --> B[処理]
```

インライン数式は $x^2$ です。

$$
y = x^2 + 1
$$
````

公開サイトでは Mermaid と MathJax を jsDelivr から読み込みます。VS Code 側の表示は、利用している Markdown プレビューの Mermaid・数式対応や設定に依存します。

### 画像、サンプルコード、実験ページ

次は `docs/articles/ai/` の記事からリンクする例です。記事の階層に応じて `../` の数を調整してください。

| ファイル | 配置先 | Markdown の例 |
| --- | --- | --- |
| 別の記事 | `docs/articles/programming/array-max.md` | `[最大値の求め方](../programming/array-max.md)` |
| 画像 | `docs/assets/images/flow.png` | `![処理フロー](../../assets/images/flow.png)` |
| C/C++・Python・JSON | `docs/samples/example.cpp` など | `[サンプルコード](../../samples/example.cpp)` |
| 独立した HTML デモ | `docs/demos/example/index.html` | `[実験ページ](../../demos/example/index.html)` |

記事への参照は Markdown 原本への相対リンクで書きます。VS Code では原本を参照でき、公開時は Jekyll の `jekyll-relative-links` が記事ページへのリンクに変換します。実験ページ自体の CSS・JavaScript・画像も、実験ページからの相対パスで指定するとプロジェクト URL 配下で利用できます。公開用の `docs/` には公開できるファイルを置いてください。

## サイト全体をローカルで確認する

日常の編集には VS Code の Markdown プレビューを使えます。記事一覧や公開時のリンクを確認する場合は、GitHub Pages の gem が対応する Ruby 環境で、初回のみ `gem install github-pages` を実行します。その後、リポジトリのルートで下記のコマンドを実行します。リポジトリ名に合わせて `GitHubPages` の部分を変えてください。

```sh
jekyll serve --source docs --destination _site --baseurl /GitHubPages
```

ブラウザで `http://localhost:4000/GitHubPages/` を開きます。Bundler で gem を管理している環境では、`bundle exec jekyll serve` に同じ引数を渡せます。
