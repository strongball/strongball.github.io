export type Locale = 'zh' | 'en';

export interface UiCopy {
  htmlLang: string;
  nav: {
    experience: string;
    skills: string;
    projects: string;
    education: string;
    pdfPreview: string;
    toggleDark: string;
    toggleLight: string;
    switchToLocaleLabel: string;
  };
  hero: {
    viewPdf: string;
    highlights: {
      canvas: { label: string; value: string };
      ai: { label: string; value: string };
      architecture: { label: string; value: string };
      crossPlatform: { label: string; value: string };
    };
  };
  sections: {
    experience: string;
    skills: string;
    projects: string;
    education: string;
    languagesLabel: string;
  };
  pdf: {
    backToSite: string;
    title: string;
    subtitle: string;
    downloadMd: string;
    print: string;
    downloadPdf: string;
    mdFilename: string;
    pdfDownloadName: string;
    pdfPath: string;
  };
  footer: {
    switchToPdf: string;
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  zh: {
    htmlLang: 'zh-Hant',
    nav: {
      experience: '經歷',
      skills: '技能',
      projects: '專案',
      education: '學歷',
      pdfPreview: 'PDF 預覽 / 匯出',
      toggleDark: '切換為深色模式',
      toggleLight: '切換為淺色模式',
      switchToLocaleLabel: 'EN',
    },
    hero: {
      viewPdf: '檢視簡潔版 PDF',
      highlights: {
        canvas: { label: 'Canvas 圖表庫', value: 'React 組合式重構' },
        ai: { label: 'AI 交易助手', value: 'Streaming · Tool Calling' },
        architecture: { label: '架構與共用元件', value: '跨多系統模組化' },
        crossPlatform: { label: '全端與跨平台', value: 'React · Next · Flutter' },
      },
    },
    sections: {
      experience: '工作經歷 Experience',
      skills: '專業技能與語言 Skills & Languages',
      projects: '專案作品 Projects',
      education: '學歷 Education',
      languagesLabel: '語言能力',
    },
    pdf: {
      backToSite: '返回網站',
      title: 'A4 PDF 預覽與匯出',
      subtitle: '資料同步自 resume/resume.md · 支援一鍵下載 A4 PDF 或瀏覽器列印',
      downloadMd: '下載 .md',
      print: '列印',
      downloadPdf: '下載 PDF',
      mdFilename: 'resume.md',
      pdfDownloadName: 'Howie_Wang_Resume_ZH.pdf',
      pdfPath: 'resume.pdf',
    },
    footer: {
      switchToPdf: '切換至 A4 PDF 預覽與匯出頁面 →',
    },
  },
  en: {
    htmlLang: 'en',
    nav: {
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      pdfPreview: 'PDF Preview / Export',
      toggleDark: 'Switch to dark mode',
      toggleLight: 'Switch to light mode',
      switchToLocaleLabel: '中文',
    },
    hero: {
      viewPdf: 'View A4 PDF',
      highlights: {
        canvas: { label: 'Canvas Charting', value: 'Composable React API' },
        ai: { label: 'AI Trading Copilot', value: 'Streaming · Tool Calling' },
        architecture: { label: 'Shared Architecture', value: 'Cross-Product Modules' },
        crossPlatform: { label: 'Full-Stack & Mobile', value: 'React · Next · Flutter' },
      },
    },
    sections: {
      experience: 'Experience',
      skills: 'Skills & Languages',
      projects: 'Projects',
      education: 'Education',
      languagesLabel: 'Languages',
    },
    pdf: {
      backToSite: 'Back to Site',
      title: 'A4 PDF Preview & Export',
      subtitle: 'Synced from resume/resume.en.md · One-click A4 PDF download or browser print',
      downloadMd: 'Download .md',
      print: 'Print',
      downloadPdf: 'Download PDF',
      mdFilename: 'resume.en.md',
      pdfDownloadName: 'Howie_Wang_Resume.pdf',
      pdfPath: 'resume.en.pdf',
    },
    footer: {
      switchToPdf: 'Switch to A4 PDF Preview & Export →',
    },
  },
};

export function parseLocale(raw: string | null | undefined): Locale {
  return raw === 'en' ? 'en' : 'zh';
}
