# Safe

這個函式庫提供 Safe 容器來包裝可能發生錯誤的模組函式呼叫，讓程式能安全地處理執行時期錯誤，而不會直接中斷執行。

## 匯入
這個套件在官方提供的編譯器中都叫 `safe`，如果是由第三方所提供的編譯器，請參考他們的說明文件。
```
>>> "safe"
```

## 函式

- `safe(fnName, ...args)`：以安全模式呼叫名稱為 `fnName` 的模組函式並傳入參數 `args`，回傳一個包裝了結果或錯誤的 Safe 容器。
- `safeOr(defaultValue, fnName, ...args)`：以安全模式呼叫名稱為 `fnName` 的模組函式並傳入參數 `args`；若執行成功則回傳結果，若發生錯誤則回傳 `defaultValue`。
- `hasValue(s)`：判斷 Safe 容器 `s` 是否包含正常回傳值。
- `hasError(s)`：判斷 Safe 容器 `s` 是否包含錯誤。
- `value(s)`：取得 Safe 容器 `s` 中的值；若容器內為錯誤則會拋出 `UNSAFE_UNWRAP` 例外。
- `valueOr(s, defaultValue)`：取得 Safe 容器 `s` 中的值；若容器內為錯誤則回傳 `defaultValue`。
