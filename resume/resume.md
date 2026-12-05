# 王豪逸 Howie Wang

**Senior Frontend / Full-Stack Engineer (React / Node.js / AI Copilot)** · 7 年以上工作經歷  
Email: [ms0407954@gmail.com](mailto:ms0407954@gmail.com) · GitHub: [github.com/strongball](https://github.com/strongball) · Website: [strongball.github.io](https://strongball.github.io)

擁有 7 年以上前端開發經驗，專注於金融交易平台、大型專案架構重構與跨系統共用元件設計。擅長 React、TypeScript、Canvas 高效能圖表開發與 WebSocket 即時數據處理；近期並投入 Node.js 後端服務、LLM／LangChain／LangGraph 應用整合與對話式／Human-in-the-Loop (HITL) 介面開發，同時具備 Flutter 跨平台與 Next.js 全端架構經驗。

---

## 工作經歷

### Software Developer — Zerologix 零輯台灣科技股份有限公司

_2022/9 – 仍在職_

#### 共用元件與多系統整合

- **共用 UI 與功能模組化**：建立跨系統共用 UI 元件庫，將公司核心交易與帳號管理等功能模組化抽離並與業務系統解耦，讓不同團隊的專案能快速引入複用與平行開發。

#### AI 交易助手與人機協作

- **Tool Calling 管理與人機協作 (HITL)**：設計並管理 AI 助手的 Tool Calling 流程，針對下單等高風險操作實作對話式提問與 Human-in-the-Loop (HITL) 確認機制，並整合帳號狀態與即時行情查詢。
- **助手與前端頁面雙向互動**：實作 AI 助手與網頁交易畫面的深度互動，透過結構化指令讓使用者以自然語言直接在圖表上套用技術分析指標、繪圖與介面操作。

#### 高效能圖表庫

- **React 組合式架構重構**：將 legacy 純 JavaScript Canvas 圖表庫全面重構並遷移至 TypeScript，設計為支援 **React Component 組合式（Composable）** 寫法的 Chart API，提升開發體驗與擴充性。
- **Canvas 多維度效能優化**：利用 Canvas 實作複雜金融圖表（含技術指標、繪圖工具），從底層渲染、狀態更新與記憶體管理等多角度持續優化，確保高頻數據下的流暢操作體驗。

#### 交易平台、策略回測與 APP

- **Web 交易與即時數據**：開發外匯 (Forex) 與 CFD 交易系統、保證金／損益計算引擎，並透過 WebSocket 優化高頻即時數據更新。
- **策略回測與實盤執行**：開發交易策略回測系統與歷史數據驗證流程，並建置策略於實盤交易環境中的執行與銜接機制。
- **Flutter 跨平台交易 APP**：三個月內完成核心交易流程，並以 CustomPainter 實作支援手勢縮放與技術指標的高效能圖表。

`React` `TypeScript` `Canvas` `WebSocket` `Node.js` `LLM` `LangGraph` `AI Copilot` `Flutter` `Dart`

---

### 網頁前端工程師 — 科林儀器股份有限公司

_2020/4 – 2022/8（2年5個月）_

- **系統 Web 化與 GraphQL 整合**：採漸進式策略翻新企業內部系統，與後端協作規劃強型別 GraphQL Schema 與 API 介面並優化表單流程。
- **視覺化與硬體整合**：以 SVG 實作互動式聽力圖，並開發 Electron 桌面工具整合讀卡機與標籤機設備。
- **會員網站全端架構**：採用 Next.js 負責前端頁面與後端 API 設計，涵蓋訂閱管理、訂單追蹤與呼吸器數據查詢。

`React` `TypeScript` `Next.js` `GraphQL` `Node.js` `Electron`

---

### 前端工程師 — GatherMaster

_2019/2 – 2020/3（1年2個月）_

- **場地預約與金流整合**：以 Nuxt.js (SSR) 開發具 SEO 效益的小時制場地租借平台，並串接多元線上支付系統（Stripe、PayPal、ECPay）與第三方登入驗證。

`Nuxt.js` `Node.js` `GraphQL` `SSR`

---

## 專業技能

- **程式語言**：TypeScript, JavaScript, Python, Dart
- **前端與跨平台**：React, Next.js, Flutter, Canvas
- **後端與通訊**：Node.js, GraphQL, WebSocket
- **AI 技術與應用**：LLM, LangChain, LangGraph, PyTorch

---

## 專案作品

### Travel Web — AI 行程規劃與多幣別記帳平台

- GitHub: [github.com/strongball/travel-web](https://github.com/strongball/travel-web)
- Live Demo: [strongball.github.io/travel-web/?demo=1](https://strongball.github.io/travel-web/?demo=1)
- **瀏覽器端 LangGraph 狀態機與 HITL**：於前端運行 LangGraph 工作流並以 Supabase Postgres 持久化對話狀態；針對行程與待辦異動實作 Human-in-the-Loop (HITL) 中斷確認流程，確保資料變更可控。
- **Gemini 結構化解析與模型容錯**：採用 @google/genai Structured Outputs（responseSchema）結合 Zod 型別驗證萃取多語系收據明細，實作即時金額核對與多模型自動降級（Fallback）機制。
- **零金鑰安全架構與地圖整合**：透過 JWT 驗證的 Supabase Edge Functions 代理外部 AI API（前端零金鑰暴露），搭配 Postgres RLS 落實資料隔離，並整合 Google Maps API 規劃每日動線。

`React 19` `TypeScript` `LangGraph` `Gemini API` `Supabase` `Google Maps`

---

## 學歷

### 國立中山大學 — 資訊管理學系 碩士畢業

_2017/9 – 2018/8_

- 具備 PyTorch 與深度學習網路實作經驗。

### 國立中山大學 — 資訊管理學系 大學畢業

_2013/9 – 2017/7_
