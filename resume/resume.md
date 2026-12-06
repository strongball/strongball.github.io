---
name: 王豪逸
englishName: Howie Wang
title: Senior Frontend / Full-Stack Engineer
experienceYears: 7 年以上工作經歷
contacts:
  - label: Email
    value: ms0407954@gmail.com
    href: mailto:ms0407954@gmail.com
    type: email
  - label: GitHub
    value: github.com/strongball
    href: https://github.com/strongball
    type: github
  - label: Website
    value: strongball.github.io
    href: https://strongball.github.io
    type: website
---

# 王豪逸 Howie Wang

擁有 7 年以上軟體開發經驗，深耕金融交易平台架構、跨系統共用元件與可組合式業務模組設計，並擅長 React、TypeScript、高負載 Canvas 圖表重構與 WebSocket 即時數據處理。同時負責 Node.js 策略回測與實盤執行引擎，將策略 Runner 容器化（Docker）並運行於 Kubernetes 環境以支援多策略並行執行，亦具備 LLM 即時串流（Streaming）與 Human-in-the-Loop (HITL) 應用整合、Flutter 跨平台與 Next.js 全端開發經驗。

---

<!-- section: experience -->

## 工作經歷

### Software Developer — Zerologix 零輯台灣科技股份有限公司

_2022/9 – 仍在職_

#### 共用元件與可組合式業務模組

- **跨產品業務模組化與隨插即用**：主導規劃公司通用 UI 元件與核心業務模組（如登入／帳號、下單／交易模組），將業務邏輯與介面高度解耦並制定統一開發規範，讓官網與各產品團隊能依商業目標自由組合接入、加速平行開發。

#### 高效能 Canvas 圖表庫

- **React 組合式架構重構**：將 legacy 純 JavaScript Canvas 圖表庫全面重構並遷移至 TypeScript，設計為支援 **React Component 組合式（Composable）** 寫法的 Chart API，提升開發體驗與擴充性。
- **高負載 Canvas 渲染優化**：針對複雜金融圖表與繪圖工具進行底層渲染、狀態更新與記憶體管理優化，在同畫面疊加 3–5 組技術指標及 2,000+ 筆資料的高負載情境下，仍可維持 **50+ FPS** 的流暢互動體驗。

#### 交易平台 Web 與跨平台 APP

- **Web 交易與即時數據**：開發外匯 (Forex) 與 CFD 交易系統、保證金／損益計算引擎，並透過 WebSocket 優化高頻即時數據更新。
- **Flutter 跨平台交易 APP**：獨立從零建置並串接完整交易 API，針對高頻即時數據與複雜金融圖表需求，將 Web Canvas 架構經驗遷移至 Flutter，以 `CustomPainter` 自研手勢縮放與技術指標圖表。

#### Node.js 後端策略引擎與容器化架構

- **策略回測與長時實盤執行**：以 Node.js 開發交易策略回測系統與長時間穩定運行的實盤策略執行服務（Long-running Runner），並使用 Node.js 內建測試工具（`node:test`）驗證核心邏輯正確性。
- **Docker / Kubernetes 並行擴充**：將策略 Runner 容器化（Docker）並運行於 Kubernetes (K8s) 環境，支援多 Runner 隔離並行執行與水平擴充。

#### AI 交易助手與即時串流協作

- **即時串流輸出與前端雙向互動**：實作 AI 助手的即時串流輸出（Streaming）與 Tool Calling 呼叫進度可視化，並透過結構化指令讓使用者以自然語言直接在圖表上套用技術指標與繪圖操作。
- **Tool Calling 管理與人機協作 (HITL)**：設計並管理前後端 Tool Calling 流程，整合帳號狀態與即時行情查詢，針對下單等高風險操作實作對話式提問與 Human-in-the-Loop (HITL) 確認機制。

`TypeScript` `React` `Node.js` `Docker` `Kubernetes` `Nx` `pnpm` `Canvas` `WebSocket` `LLM` `LangGraph` `Vitest` `Flutter`

---

### 網頁前端工程師 — 科林儀器股份有限公司

_2020/4 – 2022/8（2年5個月）_

#### 企業系統轉型與會員網站

- **系統 Web 化與 GraphQL 整合**：採漸進式策略翻新企業內部系統，與後端協作規劃強型別 GraphQL Schema 與 API 介面並優化表單流程。
- **視覺化與硬體整合**：以 SVG 實作互動式聽力圖，並開發 Electron 桌面工具整合讀卡機與標籤機設備。
- **會員網站全端架構**：採用 Next.js 負責前端頁面與後端 API 設計，涵蓋訂閱管理、訂單追蹤與呼吸器數據查詢。

`React` `TypeScript` `Next.js` `GraphQL` `Node.js` `Electron`

---

### 前端工程師 — GatherMaster

_2019/2 – 2020/3（1年2個月）_

#### 場地預約平台開發

- **場地預約與金流整合**：以 Nuxt.js (SSR) 開發具 SEO 效益的小時制場地租借平台，並串接多元線上支付系統（Stripe、PayPal、ECPay）與第三方登入驗證。

`Nuxt.js` `Node.js` `GraphQL` `SSR`

---

<!-- section: skills -->

## 專業技能

- **程式語言**：TypeScript, JavaScript, Python, Dart
- **前端與工程化**：React, Next.js, Canvas, pnpm, Nx, Vitest, Flutter
- **後端與基礎設施**：Node.js, GraphQL, WebSocket, Docker, Kubernetes (K8s)
- **AI 技術與應用**：LLM, LangChain, LangGraph, Streaming / Tool Calling, PyTorch

---

<!-- section: projects -->

## 專案作品

### Travel Web — AI 行程規劃與多幣別記帳平台

- GitHub: [github.com/strongball/travel-web](https://github.com/strongball/travel-web)
- Live Demo: [strongball.github.io/travel-web/?demo=1](https://strongball.github.io/travel-web/?demo=1)
- **瀏覽器端 LangGraph 狀態機與 HITL**：於前端運行 LangGraph 工作流並以 Supabase Postgres 持久化對話狀態；針對行程與待辦異動實作 Human-in-the-Loop (HITL) 中斷確認流程，確保資料變更可控。
- **Gemini 結構化解析與模型容錯**：採用 @google/genai Structured Outputs（responseSchema）結合 Zod 型別驗證萃取多語系收據明細，實作即時金額核對與多模型自動降級（Fallback）機制。
- **零金鑰安全架構與地圖整合**：透過 JWT 驗證的 Supabase Edge Functions 代理外部 AI API（前端零金鑰暴露），搭配 Postgres RLS 落實資料隔離，並整合 Google Maps API 規劃每日動線。

`React 19` `TypeScript` `LangGraph` `Gemini API` `Supabase` `Google Maps`

---

<!-- section: education -->

## 學歷

### 國立中山大學 — 資訊管理學系 碩士畢業

_2017/9 – 2018/8_

- 具備 PyTorch 與深度學習網路實作經驗。

### 國立中山大學 — 資訊管理學系 大學畢業

_2013/9 – 2017/7_
