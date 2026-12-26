---
title: Softmax の計算
date: 2026-12-26
category: AI
tags:
  - Softmax
---

# Softmax の計算

Softmax はスコアを、合計が $1$ になる重みに変換します。指数関数を計算する前に、入力から最大値を引くとオーバーフローを抑えられます。

## 計算の流れ

```mermaid
flowchart LR
    A[スコアを受け取る] --> B[最大値を引く]
    B --> C[指数を計算する]
    C --> D[合計で割る]
```

$$
p_i = \frac{\exp(x_i - m)}{\sum_j \exp(x_j - m)}, \qquad m = \max_j x_j
$$

C++ で最大値を求める例は、[配列の最大値を求める](../programming/array-max.md)を参照してください。
