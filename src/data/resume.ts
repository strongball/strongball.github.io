export interface ContactLink {
  label: string;
  value: string;
  href: string;
  type: 'email' | 'github' | 'linkedin' | 'website';
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary?: string;
  highlights: string[];
  techs: string[];
}

export interface ProjectItem {
  name: string;
  tagline: string;
  period?: string;
  highlights: string[];
  techs: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  details?: string;
}

export interface ResumeData {
  profile: {
    name: string;
    englishName: string;
    title: string;
    location: string;
    summary: string;
    contacts: ContactLink[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
}

/**
 * 履歷資料範本：請直接修改下方欄位內容。
 * 網站畫面與匯出 PDF 皆會自動同步此份資料。
 */
export const resumeData: ResumeData = {
  profile: {
    name: '你的名字',
    englishName: 'Your Name',
    title: 'Software Engineer / Frontend Engineer',
    location: 'Taipei, Taiwan',
    summary:
      '簡短自我介紹（建議 2–3 句）：說明你的核心專長、重視的工程品質（例如效能、可維護性、使用者體驗），以及目前感興趣的技術方向。',
    contacts: [
      {
        label: 'Email',
        value: 'you@example.com',
        href: 'mailto:you@example.com',
        type: 'email',
      },
      {
        label: 'GitHub',
        value: 'github.com/username',
        href: 'https://github.com/username',
        type: 'github',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/username',
        href: 'https://linkedin.com/in/username',
        type: 'linkedin',
      },
      {
        label: 'Website',
        value: 'strongball.github.io',
        href: 'https://strongball.github.io',
        type: 'website',
      },
    ],
  },
  experience: [
    {
      company: '公司名稱 A',
      role: 'Senior Frontend Engineer',
      period: '2024.01 – Present',
      location: 'Taipei, Taiwan',
      summary: '一句話說明團隊或產品定位（選填）。',
      highlights: [
        '主導核心產品前端架構重構，導入 TypeScript 與模組化設計，提升開發與維護效率。',
        '優化關鍵頁面載入與渲染效能（例如減少 bundle size、改善 Core Web Vitals）。',
        '與產品、設計與後端團隊協作，制定共用元件規範與 CI/CD 自動化流程。',
      ],
      techs: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GraphQL'],
    },
    {
      company: '公司名稱 B',
      role: 'Frontend Engineer',
      period: '2021.06 – 2023.12',
      location: 'Taipei, Taiwan',
      highlights: [
        '從 0 到 1 開發網站前台與管理後台，串接 RESTful API 與第三方金流／驗證服務。',
        '建立自動化測試與程式碼檢查流程，降低上線回歸錯誤率。',
      ],
      techs: ['Vue', 'Nuxt', 'TypeScript', 'Docker'],
    },
  ],
  projects: [
    {
      name: '專案名稱 A',
      tagline: '一句話描述這個專案解決了什麼問題',
      period: '2025',
      highlights: [
        '實作重點或技術挑戰（例如：支援即時協作、離線快取、高效能資料視覺化）。',
        '量化成果或使用到的關鍵工具。',
      ],
      techs: ['React 19', 'TypeScript', 'Oxc', 'Tailwind CSS'],
      repoUrl: 'https://github.com/username/project-a',
      liveUrl: 'https://example.com',
    },
    {
      name: '專案名稱 B',
      tagline: '開源工具或個人 Side Project 描述',
      period: '2024',
      highlights: ['設計簡潔的 CLI 或 API 介面，並撰寫完整單元測試與文件。'],
      techs: ['Node.js', 'TypeScript', 'Vitest'],
      repoUrl: 'https://github.com/username/project-b',
    },
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML / CSS'],
    },
    {
      category: 'Backend & Data',
      items: ['Node.js', 'Python', 'GraphQL', 'RESTful API', 'PostgreSQL'],
    },
    {
      category: 'Tooling & DevOps',
      items: ['Git', 'Oxlint / Oxfmt', 'Docker', 'GitHub Actions', 'Linux'],
    },
  ],
  education: [
    {
      school: '學校名稱',
      degree: '碩士 / 學士 — 資訊工程相關科系',
      period: '2018.09 – 2020.06',
      details: '研究方向或論文題目（選填）',
    },
  ],
};
