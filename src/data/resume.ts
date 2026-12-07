import rawResumeEnMarkdown from '../../resume/resume.en.md?raw';
import rawResumeZhMarkdown from '../../resume/resume.md?raw';
import type { Locale } from './i18n.ts';
import type { ResumeData } from './parseResumeMd.ts';
import { parseAndValidateResumeMarkdown } from './parseResumeMd.ts';

export type {
  ContactLink,
  EducationItem,
  ExperienceGroup,
  ExperienceItem,
  HighlightBullet,
  LanguageItem,
  ProjectItem,
  ResumeData,
  SkillGroup,
} from './parseResumeMd.ts';

export interface LocalizedResume {
  data: ResumeData;
  raw: string;
}

export const resumes: Record<Locale, LocalizedResume> = {
  zh: {
    raw: rawResumeZhMarkdown,
    data: parseAndValidateResumeMarkdown(rawResumeZhMarkdown),
  },
  en: {
    raw: rawResumeEnMarkdown,
    data: parseAndValidateResumeMarkdown(rawResumeEnMarkdown),
  },
};

export const resumeMarkdown: string = resumes.zh.raw;
export const resumeData: ResumeData = resumes.zh.data;
