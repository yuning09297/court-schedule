const CACHE_NAME = 'court-schedule-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
```[cite: 14]

### 直接在 GitHub 建立 `sw.js`（最快方式）

1. 登入 GitHub 並打開 **`yuning09297/court-schedule`** 儲存庫，點選 **Add file → Create new file**。
2. 在上方檔名欄位（Name your file...）輸入 **`sw.js`**。
3. 將上方的程式碼**全部複製並貼進**編輯區。
4. 點選右上角綠色的 **Commit changes...**，再按一次 **Commit changes** 確認儲存即可。

*(驗證方式：回到儲存庫首頁，看到 `sw.js` 與 `index.html`、`manifest.json` 並排顯示在同一層就代表成功了。)*

如果其他檔案（例如 `manifest.json` 或 `index.html`）也有無法下載的情況，直接跟我說，我也能馬上貼出完整內容讓你複製建立。