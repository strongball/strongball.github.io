# 履歷資料夾說明

此資料夾採用「**完整母文件**」與「**情境萃取展示版**」分離的管理方式：

- [`master-full.md`](./master-full.md)：**詳細原始資料來源（Master Source）**，完整保存所有工作經歷細節、過往專案、技術選型與補充紀錄，作為撰寫或調整履歷時的參考母本。
- [`resume.md`](./resume.md)：**精簡發布版履歷（Active Display）**，依據當前目標職缺與需求情境自 `master-full.md` 萃取整理而成。個人網站與 A4 PDF 預覽／匯出頁面皆會直接讀取並同步這份檔案。

## 更新流程

1. **有新經歷或詳細補充時**：先更新 [`master-full.md`](./master-full.md)，確保母文件資料最完整。
2. **針對目標情境調整履歷時**：從 [`master-full.md`](./master-full.md) 挑選並精簡對應重點至 [`resume.md`](./resume.md)（若在調整時補充了新事實，記得同步回寫母文件）。
3. **格式與驗證**：`resume.md` 採用 **YAML Frontmatter + `<!-- section: ... -->` 語意錨點**，詳細格式規範請見專案根目錄的 [`AGENTS.md`](../AGENTS.md)。修改後請執行 `pnpm check` 驗證結構與型別是否正確。
