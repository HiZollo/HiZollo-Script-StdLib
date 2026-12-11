# 例外

這個文件紀錄 HiZollo Script 以及官方函式庫中會丟出的例外。實作核心模組的 `_panic` 時，可以參考這份文件，提供合適的報錯與錯誤處理。

## HiZollo Script 核心
### 呼叫了被禁用的模組函式
- 代碼：`MODULE_FUNCTION_DISABLED`
- 額外資訊：
  - `name`：被呼叫的函式名稱

### 找不到模組函式
- 代碼：`MODULE_FUNCTION_NOT_FOUND`
- 額外資訊：
  - `fn`：要求的函式名稱

### 不是模組函式
- 代碼：`NOT_A_MODULE_FUNCTION`
- 額外資訊：
  - `name`：要求的函式名稱

## 容器
### 錯誤的容器
- 代碼：`INCORRECT_CONTAINER`
- 額外資訊：
  - `expect`：應該傳入的容器名稱
  - `received`：實際傳入的物件類型

## 模組
### 沒有匯入需要的模組
- 代碼：`MODULE_NOT_IMPORTED`
- 額外資訊：
  - `source`：需要這個模組的函式、物件或其他來源
  - `requires`：需要的模組名稱

## 其他
### 對發生錯誤的 Safe 容器強行取值
- 代碼：`UNSAFE_UNWRAP`
- 額外資訊：
    - `originalCode`：原本發生的錯誤代碼

### 無效的陣列索引
- 代碼 `INVALID_ARRAY_INDEX`
- 額外資訊：
    - `received`：接收到的索引或索引的型別

### 無效的 State 索引
- 代碼：`INVALID_STATE_INDEX`
- 額外資訊：
  - `received`：接收到的索引值
  - `source`：觸發錯誤的操作名稱

### State 容量超過上限
- 代碼：`STATE_SIZE_LIMIT`
- 額外資訊：
  - `current`：目前容器大小
  - `adding`：嘗試新增的元素數量
  - `max`：容量上限

### 操作空的 State 容器
- 代碼：`EMPTY_STATE`
- 額外資訊：
  - `operation`：嘗試進行的操作（例如 `"access"` 或 `"set"`）

### 無效的 State 移除數量
- 代碼：`INVALID_STATE_REMOVE_COUNT`
- 額外資訊：
  - `received`：接收到的移除數量

### 無效的格式字串
- 代碼：`INVALID_FORMAT_TEMPLATE`
- 額外資訊：
    - `received`：接收到的型別
