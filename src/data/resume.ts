import rawResumeMarkdown from '../../resume/resume.md?raw';
import { parseResumeMarkdown } from './parseResumeMd.ts';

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

export const resumeMarkdown: string = rawResumeMarkdown;

export const resumeData = parseResumeMarkdown(rawResumeMarkdown);
