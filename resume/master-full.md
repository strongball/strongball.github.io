# 王豪逸 Howie Wang — 詳細履歷原始資料（Master Source）

> 此檔案為履歷的**完整原始資料來源（Master Source）**，保留所有經歷細節與歷史紀錄，供後續依不同職缺需求精簡萃取至 [`resume.md`](./resume.md) 使用。

**Senior Frontend / Full-Stack Engineer (React / Node.js / AI Copilot)** · 7 年以上工作經歷  
Email: [ms0407954@gmail.com](mailto:ms0407954@gmail.com) · GitHub: [github.com/strongball](https://github.com/strongball) · Website: [strongball.github.io](https://strongball.github.io)

擁有 7 年以上前端開發經驗，專注於金融交易平台、大型專案架構重構與跨系統共用元件設計。擅長 React、TypeScript、Canvas / SVG 高效能圖表開發與 WebSocket 即時數據處理；近期並投入 Node.js 後端服務、LLM／LangChain／LangGraph 應用整合與對話式／Human-in-the-Loop (HITL) 介面開發，同時具備 Flutter 跨平台與 Next.js 全端架構經驗。

---

## 工作經歷

### Software Developer — Zerologix 零輯台灣科技股份有限公司

_2022/9 – 仍在職_

#### 共用元件與多系統整合

- **共用 UI 元件庫與功能模組化**：盤點並重整公司內部多套系統，建立跨系統共用 UI 元件庫，將核心交易與帳號管理等各項功能模組化抽離，讓不同團隊的專案能簡單引入複用。
- **架構模組化與解耦**：針對既有大型專案進行架構重構，將核心交易邏輯與 UI 介面解耦封裝為獨立模組，提升系統擴充性與跨產品線整合效率。

#### AI 交易助手與人機協作

- **Tool Calling 開發管理與 HITL 人機協作**：串接 LLM 建置智慧助手 Agent，負責 Tool Calling 開發與管理，支援查詢客戶帳號狀態與即時市場行情；針對下單等高風險操作設計對話式提問與 Human-in-the-Loop (HITL) 確認流程，確保交易安全與操作準確性。
- **助手與前端頁面雙向互動**：實作 AI 助手與網頁交易畫面的深度互動機制，透過結構化指令讓使用者以自然語言直接在平台圖表上套用技術分析指標、繪圖與介面操作。

#### 高效能圖表庫

- **React 組合式架構重構**：將 legacy 純 JavaScript Canvas 圖表庫全面重構並遷移至 TypeScript，重新設計為支援 **React Component 組合式（Composable）** 寫法的 Chart API，建立嚴謹型別定義並大幅提升擴充性與開發體驗。
- **Canvas 多維度效能優化**：利用 Canvas 實作複雜金融圖表（含技術指標、繪圖工具），從底層渲染、狀態更新與記憶體管理等多角度持續優化，確保高頻即時數據下的流暢操作體驗。

#### 交易平台 Web 與策略回測

- **金融核心邏輯實作**：參與外匯 (Forex) 與 CFD 交易系統開發，實作保證金與損益計算引擎，並支援多幣別匯率換算。
- **高頻即時數據處理**：串接 WebSocket 並優化前端狀態更新頻率，確保在極端市場波動下介面仍維持流暢操作體驗。
- **Node.js 策略回測與實盤執行**：以 Node.js 開發交易策略回測系統與長時間穩定運行的實盤策略執行服務（Long-running Runner），並使用 Node.js 內建測試工具（`node:test`）驗證核心邏輯正確性。
- **Docker / Kubernetes 多 Pod 水平擴充與同步**：將策略 Runner 容器化（Docker）並運行於 Kubernetes (K8s) 環境，採「單一 Pod 運行多策略、Pod 可無限水平擴展」設計；解決多 Pod／多程序間的策略狀態同步問題，即時追蹤策略運行歸屬，避免重複執行或漏跑。

#### 交易平台 APP

- **跨平台交易應用**：使用 Flutter 開發行動端交易應用程式，於三個月內完成核心交易流程上線。
- **自定義手勢繪圖**：運用 CustomPainter 於 Flutter 環境實作高效能金融圖表，支援流暢的手勢縮放、平移及多維度即時技術指標顯示。

`React` `TypeScript` `Canvas` `WebSocket` `Node.js` `Docker` `Kubernetes` `LLM` `AI Agent` `Flutter` `Dart`

---

### 網頁前端工程師 — 科林儀器股份有限公司

_2020/4 – 2022/8（2年5個月）_

#### 企業內部系統數位轉型

- **系統 Web 化轉型**：採漸進式替換策略翻新既有系統，確保新舊架構穩定並行，並優化表單流程以減少冗餘輸入。
- **資料介面優化**：與後端協作規劃強型別 GraphQL Schema 與資料格式，將零碎舊資料轉化為直覺且可複用的 API 介面。
- **醫療視覺化介面**：使用 SVG 實作互動式聽力圖，提升臨床判讀與操作直覺性。
- **桌面端硬體整合**：開發 Electron 桌面工具整合讀卡機與標籤機硬體設備，優化現場報到流程。
- **會員網站全端架構設計**：採用 Next.js 負責前端頁面與後端 API 整體架構設計，涵蓋訂閱管理、訂單追蹤及醫療設備（呼吸器）數據查詢。

`React` `TypeScript` `Next.js` `GraphQL` `Node.js` `SVG` `Electron`

---

### 前端工程師 — GatherMaster

_2019/2 – 2020/3（1年2個月）_

#### 場地與活動預約平台

- **場地預約引擎**：以 Nuxt.js 開發具 SEO 效益的預約平台，實作以小時為單位的場地租借系統。
- **地圖搜尋功能**：整合 Google Maps，支援於地圖介面即時搜尋可用場地。
- **第三方金流與登入串接**：對接 Stripe、PayPal、ECPay 等支付系統，並整合 Google / Facebook 第三方登入。

`Vue.js` `Nuxt.js` `Node.js` `GraphQL` `SSR` `Google Maps`

---

### 研究助理 — 國立中山大學

_2018/8 – 2018/12（5個月）_

- 畢業後延續論文相關研究並協助碩士生論文實驗，研究自然語言處理與影像辨識問答系統。

`Python` `PyTorch` `Machine Learning` `CNN` `NLP`

---

## 專案作品

### Travel Web — AI 行程規劃與多幣別記帳平台

- GitHub: [github.com/strongball/travel-web](https://github.com/strongball/travel-web)
- Live Demo: [strongball.github.io/travel-web/?demo=1](https://strongball.github.io/travel-web/?demo=1)
- Showcase: [strongball.github.io/travel-web/showcase/](https://strongball.github.io/travel-web/showcase/)
- **瀏覽器端 LangGraph 狀態機與 HITL**：於前端運行 LangGraph 工作流並以 Supabase Postgres RLS Checkpointer 持久化對話狀態；支援多日行程讀取、路線衝突診斷與 Tavily 聯網搜尋，針對行程與待辦異動實作 Human-in-the-Loop (HITL) 中斷確認流程，確保資料變更可控。
- **AI 收據掃描記帳**：整合 Gemini API 結構化解析多語系收據品項與金額，簡化記帳流程並支援即時金額核對，掃描結果僅暫存瀏覽器草稿、不自動寫入資料庫。
- **後端 API 代理與資料權限隔離**：透過 JWT 驗證的 Supabase Edge Functions（`gemini-proxy` / `tavily-proxy`）統一代理外部 AI 請求，將金鑰控管保留於伺服端，並搭配 Postgres RLS 與私有 Storage 落實多租戶資料隔離。
- **Google Maps 路線規劃**：整合 Maps JS、Places API (New) 與 Routes API 進行景點搜尋與每日動線規劃。

`React 19` `TypeScript` `LangGraph` `Gemini API` `Supabase` `Google Maps`

### React 股市圖表

- GitHub: [github.com/strongball/react-chart-canvas](https://github.com/strongball/react-chart-canvas)
- 以 React 搭配 Canvas 自製圖表元件，實作線圖與根據滑鼠位置的輔助線，一次顯示 2,000 筆資料仍可維持低延遲渲染。

### Chart 2（技術分析圖表）

- GitHub: [github.com/strongball/react-analyze-chart](https://github.com/strongball/react-analyze-chart)
- 改善 React Chart 功能，支援流暢拖拉、技術指標顯示與多標的同圖比較。

### 網頁端影像分類

- GitHub: [github.com/strongball/react-pytorch-onnx](https://github.com/strongball/react-pytorch-onnx)
- 將 PyTorch 模型輸出為 ONNX 格式，透過網頁端讀取圖片與模型並直接在瀏覽器進行圖片分類。

---

## 專業技能

- **程式語言**：TypeScript, JavaScript, Python, Dart
- **前端與視覺化**：React, Next.js, Vue.js, Nuxt.js, Canvas, SVG, Tailwind CSS
- **後端與通訊**：Node.js, GraphQL, WebSocket
- **AI 技術與應用**：LLM, LangChain, LangGraph, PyTorch, ONNX
- **跨平台與桌面端**：Flutter, Electron

---

## 學歷

### 國立中山大學 — 資訊管理學系 碩士畢業

_2017/9 – 2018/8_

- 碩士研究接觸傳統深度學習網路（非 Transformer 架構），具備 PyTorch 實作經驗。

### 國立中山大學 — 資訊管理學系 大學畢業

_2013/9 – 2017/7_
