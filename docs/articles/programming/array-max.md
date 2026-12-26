---
title: 配列の最大値を求める
category: プログラミング
---

配列を先頭から走査し、現在の最大値より大きい要素が見つかるたびに候補を更新します。

## 入力と出力

| 入力 | 最大値 |
| --- | ---: |
| `{2, 7, 3}` | 7 |
| `{-8, -2, -5}` | -2 |

## C++ の例

```cpp
#include <array>
#include <cstddef>

template <std::size_t N>
int max_value(const std::array<int, N>& values)
{
    static_assert(N > 0, "The array must have at least one element.");
    int maximum = values[0];

    for (int value : values)
    {
        if (value > maximum)
        {
            maximum = value;
        }
    }

    return maximum;
}
```

応用例は、[Softmax の計算](../ai/softmax.md)を参照してください。
