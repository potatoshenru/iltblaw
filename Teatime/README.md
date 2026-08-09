# 飲料點餐系統：前後端分離 JSON API 版

## 結構

- `gas-api/Code.gs`：Google Apps Script 純 API 後端
- `frontend/index.html`：前端 HTML
- `frontend/styles.css`：前端 CSS
- `frontend/app.js`：前端 JS
- `frontend/config.js`：API URL 設定
- `API.md`：API action 文件

## 後端部署

1. 在 Apps Script 內貼上 `gas-api/Code.gs`
2. 儲存
3. 執行 `setup()` 一次
4. 部署 Web App 新版本
5. 執行身分選「我」
6. 存取權依需求選知道連結者或組織內
7. 複製 `/exec` URL

## 前端設定

打開 `frontend/config.js`，把：

```js
window.ORDER_API_URL = 'PASTE_GAS_API_EXEC_URL_HERE';
```

改成 GAS Web App 的 `/exec` URL。

## JSON 溝通

前端不再使用 `google.script.run`。

預設使用 POST 傳 JSON：

```js
fetch(API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify({ action: 'orders.list', status: 'active' })
})
```

後端回傳：

```json
{ "ok": true, "data": {} }
```

錯誤回傳：

```json
{ "ok": false, "error": "錯誤訊息" }
```

## CORS fallback

`config.js` 預設：

```js
window.ORDER_API_AUTO_JSONP_FALLBACK = true;
```

如果靜態前端跨網域時 POST 被瀏覽器擋住，會自動改用 JSONP fallback。
