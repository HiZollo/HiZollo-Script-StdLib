# Array

這個函式庫是 JavaScript 的原生 Array 進行封裝後的容器，讓 HiZollo Script 可以直接對原生陣列進行操作。

## 匯入
這個套件在官方提供的編譯器中都叫 `Array`，如果是由第三方所提供的編譯器，請參考他們的說明文件。
```
>>> "Array"
```

## 建立容器
- `newArray()`：建立一個 JavaScript 原生陣列。

## 操作

- `ArrayPush(arr, a, b, c, ...)`：在陣列 arr 後方新增 a、b、c 等元素，數量不拘。
- `ArrayPop(arr)`：在陣列 arr 最後方移除一個物件。
- `ArrayGet(arr, n)`：取得陣列 arr 第 n 個元素。
- `ArraySet(arr, n, v)`：把陣列 arr 第 n 個元素設為 v。
- `ArrayInsert(arr, n, a, b, c, ...)`：在陣列 arr 的索引 n 位置插入 a、b、c 等元素，數量不拘。
- `ArrayRemove(arr, n, length)`：從陣列 arr 的索引 n 開始移除 length 個元素，未指定 length 時預設為 1。
- `ArraySize(arr)`：取得陣列 arr 的長度。
- `ArraySlice(arr, start, end)`：回傳陣列 arr 從索引 start 到 end（不含 end）之間的子陣列，未指定 end 時則切片至陣列結尾。
- `ArrayJoin(arr, sep)`：將陣列 arr 的所有元素以 sep 作為分隔符號連接成字串，未指定 sep 時預設為 `,`。
- `ArrayToState(arr)`：將陣列 arr 轉換成 State 容器（需同時匯入 `State` 模組）。
