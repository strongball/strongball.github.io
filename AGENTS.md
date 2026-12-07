# Repository Guidelines (`AGENTS.md`)

本專案為個人履歷網站與 A4 PDF 產生器（Vite + React 19 + TypeScript + Tailwind CSS v4 + Playwright）。

## 1. 履歷與母文件的更新關係（Master vs Active Display）

`resume/` 目錄採用「**完整母文件**」與「**情境萃取展示版**」分離管理：

| 檔案                    | 角色                             | 用途與原則                                                                                                                                             |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `resume/master-full.md` | **母文件（Master Source）**      | 完整保存所有工作經歷細節、專案背景、技術選型、量化成果與歷史紀錄，不直接渲染到網頁。                                                                   |
| `resume/resume.md`      | **中文展示版（Active Display）** | 依據目標職缺或投遞情境（如 Senior Frontend、Full-Stack、AI Engineer）自 `master-full.md` 萃取整理而成。中文網站首頁與 `dist/resume.pdf` 直接讀取此檔。 |
| `resume/resume.en.md`   | **英文展示版（Active Display）** | 與 `resume.md` 對應之英文版履歷。英文網站首頁（`?lang=en`）與 `dist/resume.en.pdf` 直接讀取此檔，UI 固定文案定義於 `src/data/i18n.ts`。                |

### 更新工作流規則（Master-First & Dual-Sync）

1. **新增／補充真實經歷時，先改母文件（Master-First）**：
   - 若有新專案、新數據、新技術或更完整的描述，**優先寫入 `resume/master-full.md`**，再依需要萃取精簡版更新到 `resume/resume.md` 與 `resume/resume.en.md`。
2. **針對職缺／情境調整時，從母文件提取並維持雙語同步（Dual-Sync）**：
   - 調整重點、刪減不相關項目或改寫敘述角度時，必須以 `resume/master-full.md` 為事實依據，**不可憑空捏造母文件沒有的經歷或數據**。
   - 若使用者在對話中補充了新的真實經歷或數據，除了更新展示版，也要**同步補回 `resume/master-full.md`**，避免母文件過時。
   - 更新 `resume/resume.md` 時，預設應**同步更新 `resume/resume.en.md`**（除非使用者明確指定僅調整單一語系），並確保兩者的新增／刪減經歷與量化指標一致。
3. **英文履歷撰寫準則**：
   - 翻譯或改寫 `resume/resume.en.md` 時**勿逐字直譯**，應採用英文技術履歷慣用的 **Action Verb + Technical Scope + Impact** 句型（如 _Spearheaded_、_Refactored_、_Architected_），技術專有名詞維持業界標準寫法。
4. **篇幅與 PDF 版面控制**：
   - `resume/resume.md` 與 `resume/resume.en.md` 皆應維持精簡重點（英文通常較佔行數），避免過長導致 `#pdf` / `pnpm pdf` 產出的 `dist/resume.pdf` 與 `dist/resume.en.pdf` A4 版面溢出。

---

## 2. `resume/*.md` 結構規範（支援多語系與 Schema 驗證）

網頁透過 `src/data/parseResumeMd.ts`（`parseAndValidateResumeMarkdown`）解析 Markdown。為避免語系切換或排版微調導致靜默解析失敗，編輯 `resume/resume.md`（或新增其他語系如 `resume/resume.en.md`）時**必須遵守以下契約**：

### (1) YAML Frontmatter（必填）

檔案開頭必須包含 `--- ... ---` YAML 區塊，所有個人資訊與聯絡方式皆由此讀取：

```yaml
---
name: 王豪逸
englishName: Howie Wang
title: Senior Frontend / Full-Stack Engineer
experienceYears: 7 年以上工作經歷 # 選填
location: Taipei, Taiwan # 選填
contacts:
  - label: Email
    value: ms0407954@gmail.com
    href: mailto:ms0407954@gmail.com
    type: email # email | github | linkedin | website
---
```

- **簡介（Summary）**：放在 Frontmatter 下方、第一個 `## ` 之前（可保留 `# 姓名` 方便純文字閱讀，解析器會自動忽略 `# ` 與 `---`）。

### (2) 區塊語意錨點（Section Anchors）

每個主要 `## ` 標題上方**必須**加上對應的 HTML 註解錨點，解析器以錨點為準，因此 `## ` 標題可自由使用中文或英文：

- `<!-- section: experience -->`
- `<!-- section: skills -->`
- `<!-- section: projects -->`
- `<!-- section: education -->`
- `<!-- section: languages -->`（選填）

### (3) 區塊內部語法

- **工作經歷（`experience`）**：
  - `### 職稱 — 公司名稱`（支援 `—` 或 `|` 分隔）
  - `_期間_` 或 `_期間 · 地點_`（斜體獨立一行）
  - `#### 子分組標題`（選填）
  - `- **重點標籤**：說明文字`（支援全形 `：` 或半形 `:`）
  - `` `Tech1` `Tech2` ``（行尾獨立一行，以反引號包住每個技術標籤）
- **專業技能（`skills`）**：
  - `- **分類名稱**：Skill A, Skill B, Skill C`（以逗號分隔）
- **專案作品（`projects`）**：
  - `### 專案名稱 — 一句話簡介`
  - `- GitHub: [顯示文字](https://...)`、`- Live Demo: [顯示文字](https://...)`
  - `- **重點標籤**：說明文字`
  - `` `Tech1` `Tech2` ``
- **學歷（`education`）**：
  - `### 學校名稱 — 學位與科系`
  - `_期間_`
  - `- 補充說明`（選填）

---

## 3. 驗證與建置指令

每次修改 `resume/*.md` 或 `src/` 後，執行以下指令確認型別、格式與履歷 Schema 驗證通過：

- `pnpm fmt`：格式化程式碼
- `pnpm check`：執行 `oxlint`、`oxfmt --check`、`tsc -b` 與 `node --test scripts/parseResumeMd.test.ts`
- `pnpm build`：建置生產版本至 `dist/`
- `pnpm pdf`：需先執行 `pnpm build`，透過 Playwright 產生 `dist/resume.pdf`
