import { parse as parseYaml } from 'yaml';

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  type: 'email' | 'github' | 'linkedin' | 'website';
}

export interface HighlightBullet {
  label?: string;
  text: string;
}

export interface ExperienceGroup {
  title?: string;
  bullets: HighlightBullet[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  meta?: string;
  techs: string[];
  groups: ExperienceGroup[];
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

export interface LanguageItem {
  label?: string;
  text: string;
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
    location?: string;
    experienceYears?: string;
    summary: string;
    contacts: ContactLink[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  education: EducationItem[];
}

type SectionKey = 'experience' | 'projects' | 'skills' | 'languages' | 'education';

const VALID_CONTACT_TYPES = new Set<ContactLink['type']>([
  'email',
  'github',
  'linkedin',
  'website',
]);

const SECTION_HEADING_ALIASES: Record<string, SectionKey> = {
  工作經歷: 'experience',
  experience: 'experience',
  'work experience': 'experience',
  專案作品: 'projects',
  projects: 'projects',
  專業技能: 'skills',
  skills: 'skills',
  語言能力: 'languages',
  languages: 'languages',
  學歷: 'education',
  education: 'education',
};

const VALID_SECTION_KEYS = new Set<SectionKey>([
  'experience',
  'projects',
  'skills',
  'languages',
  'education',
]);

interface FrontmatterContact {
  label?: unknown;
  value?: unknown;
  href?: unknown;
  type?: unknown;
}

interface ResumeFrontmatter {
  name?: unknown;
  englishName?: unknown;
  title?: unknown;
  location?: unknown;
  experienceYears?: unknown;
  summary?: unknown;
  contacts?: unknown;
}

function parseBullet(raw: string): HighlightBullet {
  const match = raw.match(/^\*\*(.+?)\*\*[：:]\s*(.+)$/);
  if (match) {
    return { label: match[1].trim(), text: match[2].trim() };
  }
  return { text: raw.trim() };
}

function parseCsv(raw: string): string[] {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseInlineCodeTags(line: string): string[] {
  const matches = [...line.matchAll(/`([^`]+)`/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

function stripItalic(line: string): string {
  const trimmed = line.trim();
  if (
    (trimmed.startsWith('_') && trimmed.endsWith('_')) ||
    (trimmed.startsWith('*') && trimmed.endsWith('*'))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function isHtmlComment(line: string): boolean {
  return line.startsWith('<!--') && line.endsWith('-->');
}

function inferContactType(label: string, href: string): ContactLink['type'] {
  const lower = `${label} ${href}`.toLowerCase();
  if (lower.includes('mailto:') || lower.includes('email')) {
    return 'email';
  }
  if (lower.includes('github')) {
    return 'github';
  }
  if (lower.includes('linkedin')) {
    return 'linkedin';
  }
  return 'website';
}

function asNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function extractFrontmatter(markdown: string): {
  frontmatter: ResumeFrontmatter;
  content: string;
} {
  const normalized = markdown.replace(/^\uFEFF/, '');
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error('Resume markdown must start with a YAML frontmatter block (`--- ... ---`).');
  }

  const parsed = parseYaml(match[1]);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('YAML frontmatter must be a key-value object.');
  }

  return {
    frontmatter: parsed as ResumeFrontmatter,
    content: match[2],
  };
}

function parseContacts(rawContacts: unknown): ContactLink[] {
  if (!Array.isArray(rawContacts)) {
    return [];
  }

  const contacts: ContactLink[] = [];
  for (const entry of rawContacts) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const item = entry as FrontmatterContact;
    const label = asNonEmptyString(item.label) ?? '';
    const value = asNonEmptyString(item.value) ?? '';
    const href = asNonEmptyString(item.href) ?? '';
    const rawType = asNonEmptyString(item.type);
    const type =
      rawType && VALID_CONTACT_TYPES.has(rawType as ContactLink['type'])
        ? (rawType as ContactLink['type'])
        : inferContactType(label, href);

    contacts.push({ label, value, href, type });
  }
  return contacts;
}

function parseProfile(frontmatter: ResumeFrontmatter, introBlock: string): ResumeData['profile'] {
  const summaryFromIntro = introBlock
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && l !== '---' && !l.startsWith('# ') && !isHtmlComment(l))
    .join(' ');

  return {
    name: asNonEmptyString(frontmatter.name) ?? '',
    englishName: asNonEmptyString(frontmatter.englishName) ?? '',
    title: asNonEmptyString(frontmatter.title) ?? '',
    location: asNonEmptyString(frontmatter.location),
    experienceYears: asNonEmptyString(frontmatter.experienceYears),
    summary: asNonEmptyString(frontmatter.summary) ?? summaryFromIntro,
    contacts: parseContacts(frontmatter.contacts),
  };
}

function resolveSectionKey(heading: string, pendingAnchor?: SectionKey): SectionKey | undefined {
  if (pendingAnchor) {
    return pendingAnchor;
  }
  const normalized = heading.trim().toLowerCase();
  return SECTION_HEADING_ALIASES[heading.trim()] ?? SECTION_HEADING_ALIASES[normalized];
}

function splitSections(body: string): Map<SectionKey, string> {
  const sections = new Map<SectionKey, string>();
  const lines = body.split(/\r?\n/);
  let currentKey: SectionKey | undefined;
  let pendingAnchor: SectionKey | undefined;
  let buffer: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const anchorMatch = trimmed.match(/^<!--\s*section:\s*([a-zA-Z_-]+)\s*-->$/);
    if (anchorMatch) {
      const candidate = anchorMatch[1].toLowerCase() as SectionKey;
      if (!VALID_SECTION_KEYS.has(candidate)) {
        throw new Error(`Unknown section anchor: "${anchorMatch[1]}"`);
      }
      pendingAnchor = candidate;
      continue;
    }

    if (rawLine.startsWith('## ')) {
      if (currentKey) {
        sections.set(currentKey, buffer.join('\n').trim());
      }
      const heading = rawLine.slice(3).trim();
      currentKey = resolveSectionKey(heading, pendingAnchor);
      pendingAnchor = undefined;
      buffer = [];
      continue;
    }

    if (currentKey) {
      buffer.push(rawLine);
    }
  }

  if (currentKey) {
    sections.set(currentKey, buffer.join('\n').trim());
  }
  return sections;
}

function splitSubsections(content: string): { heading: string; body: string }[] {
  const items: { heading: string; body: string }[] = [];
  const lines = content.split(/\r?\n/);
  let heading = '';
  let buffer: string[] = [];

  for (const line of lines) {
    if (line.startsWith('### ')) {
      if (heading) {
        items.push({ heading, body: buffer.join('\n').trim() });
      }
      heading = line.slice(4).trim();
      buffer = [];
    } else if (heading) {
      buffer.push(line);
    }
  }
  if (heading) {
    items.push({ heading, body: buffer.join('\n').trim() });
  }
  return items;
}

function splitTitlePair(heading: string): [string, string] {
  const separator = heading.includes('—') ? '—' : '|';
  const [first, ...rest] = heading.split(separator).map((s) => s.trim());
  return [first ?? heading, rest.join(` ${separator} `).trim()];
}

function parseExperience(content: string): ExperienceItem[] {
  return splitSubsections(content).map(({ heading, body }) => {
    const [role, company] = splitTitlePair(heading);
    const item: ExperienceItem = {
      role,
      company,
      period: '',
      techs: [],
      groups: [],
    };

    let currentGroup: ExperienceGroup | null = null;
    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line === '---' || isHtmlComment(line)) {
        continue;
      }
      if (
        (line.startsWith('_') && line.endsWith('_')) ||
        (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**'))
      ) {
        const [period, location] = stripItalic(line)
          .split('·')
          .map((s) => s.trim());
        item.period = period ?? '';
        if (location) {
          item.location = location;
        }
        continue;
      }
      if (line.startsWith('`') && line.endsWith('`')) {
        item.techs = parseInlineCodeTags(line);
        continue;
      }
      if (line.startsWith('#### ')) {
        if (currentGroup && currentGroup.bullets.length > 0) {
          item.groups.push(currentGroup);
        }
        currentGroup = { title: line.slice(5).trim(), bullets: [] };
        continue;
      }
      if (line.startsWith('- ')) {
        if (!currentGroup) {
          currentGroup = { bullets: [] };
        }
        currentGroup.bullets.push(parseBullet(line.slice(2)));
      }
    }
    if (currentGroup && currentGroup.bullets.length > 0) {
      item.groups.push(currentGroup);
    }
    return item;
  });
}

function parseSkills(content: string): SkillGroup[] {
  const groups: SkillGroup[] = [];
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line === '---' || isHtmlComment(line)) {
      continue;
    }
    if (line.startsWith('- ')) {
      const bullet = parseBullet(line.slice(2));
      if (bullet.label) {
        groups.push({
          category: bullet.label,
          items: parseCsv(bullet.text),
        });
      }
    }
  }
  return groups;
}

function parseLanguages(content: string): LanguageItem[] {
  const items: LanguageItem[] = [];
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || isHtmlComment(line)) {
      continue;
    }
    if (line.startsWith('- ')) {
      items.push(parseBullet(line.slice(2)));
    }
  }
  return items;
}

function parseEducation(content: string): EducationItem[] {
  return splitSubsections(content).map(({ heading, body }) => {
    const [school, degree] = splitTitlePair(heading);
    const edu: EducationItem = {
      school,
      degree,
      period: '',
    };
    const details: string[] = [];
    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line === '---' || isHtmlComment(line)) {
        continue;
      }
      if (
        (line.startsWith('_') && line.endsWith('_')) ||
        (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**'))
      ) {
        edu.period = stripItalic(line);
      } else if (line.startsWith('- ')) {
        details.push(line.slice(2).trim());
      }
    }
    if (details.length > 0) {
      edu.details = details.join(' ');
    }
    return edu;
  });
}

function parseProjects(content: string): ProjectItem[] {
  return splitSubsections(content).map(({ heading, body }) => {
    const [name, tagline] = splitTitlePair(heading);
    const project: ProjectItem = {
      name,
      tagline,
      highlights: [],
      techs: [],
    };

    for (const rawLine of body.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line === '---' || isHtmlComment(line)) {
        continue;
      }
      if (
        (line.startsWith('_') && line.endsWith('_')) ||
        (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**'))
      ) {
        project.period = stripItalic(line);
        continue;
      }
      if (line.startsWith('`') && line.endsWith('`')) {
        project.techs = parseInlineCodeTags(line);
        continue;
      }
      if (line.startsWith('- ')) {
        const contentLine = line.slice(2).trim();
        const linkMatch = contentLine.match(
          /^(GitHub|Live Demo|Live|Demo)\s*[：:]\s*\[[^\]]+\]\(([^)]+)\)$/i
        );
        if (linkMatch) {
          const kind = linkMatch[1].toLowerCase();
          const url = linkMatch[2].trim();
          if (kind === 'github') {
            project.repoUrl = url;
          } else {
            project.liveUrl = url;
          }
          continue;
        }
        const bullet = parseBullet(contentLine);
        project.highlights.push(bullet.label ? `${bullet.label}：${bullet.text}` : bullet.text);
      }
    }

    return project;
  });
}

export function validateResumeData(data: ResumeData): string[] {
  const errors: string[] = [];

  if (!data.profile.name) {
    errors.push('profile.name is required in YAML frontmatter.');
  }
  if (!data.profile.title) {
    errors.push('profile.title is required in YAML frontmatter.');
  }
  if (!data.profile.summary) {
    errors.push('profile.summary is required (either in frontmatter or intro paragraph).');
  }
  if (data.profile.contacts.length === 0) {
    errors.push('profile.contacts must contain at least one contact.');
  } else {
    data.profile.contacts.forEach((contact, index) => {
      if (!contact.label || !contact.value || !contact.href) {
        errors.push(`profile.contacts[${index}] must include label, value, and href.`);
      }
    });
  }

  if (data.experience.length === 0) {
    errors.push('experience section must contain at least one item.');
  } else {
    data.experience.forEach((item, index) => {
      if (!item.role || !item.company) {
        errors.push(`experience[${index}] must include role and company ("### Role — Company").`);
      }
      if (!item.period) {
        errors.push(`experience[${index}] ("${item.role}") is missing italic _period_.`);
      }
      const bulletCount = item.groups.reduce((sum, g) => sum + g.bullets.length, 0);
      if (bulletCount === 0) {
        errors.push(`experience[${index}] ("${item.role}") must have at least one bullet.`);
      }
    });
  }

  if (data.skills.length === 0) {
    errors.push('skills section must contain at least one skill group.');
  } else {
    data.skills.forEach((group, index) => {
      if (!group.category || group.items.length === 0) {
        errors.push(`skills[${index}] must include category and comma-separated items.`);
      }
    });
  }

  data.projects.forEach((project, index) => {
    if (!project.name) {
      errors.push(`projects[${index}] must include a project name.`);
    }
    if (project.highlights.length === 0) {
      errors.push(`projects[${index}] ("${project.name}") must have at least one highlight.`);
    }
  });

  if (data.education.length === 0) {
    errors.push('education section must contain at least one item.');
  } else {
    data.education.forEach((edu, index) => {
      if (!edu.school || !edu.degree || !edu.period) {
        errors.push(`education[${index}] must include school, degree, and _period_.`);
      }
    });
  }

  return errors;
}

export function parseResumeMarkdown(markdown: string): ResumeData {
  const { frontmatter, content } = extractFrontmatter(markdown);
  const firstSectionMatch = content.search(/^(?:<!--\s*section:\s*[a-zA-Z_-]+\s*-->|## )/m);
  const introBlock = firstSectionMatch === -1 ? content : content.slice(0, firstSectionMatch);
  const body = firstSectionMatch === -1 ? '' : content.slice(firstSectionMatch);
  const sections = splitSections(body);

  return {
    profile: parseProfile(frontmatter, introBlock),
    experience: parseExperience(sections.get('experience') ?? ''),
    projects: parseProjects(sections.get('projects') ?? ''),
    skills: parseSkills(sections.get('skills') ?? ''),
    languages: parseLanguages(sections.get('languages') ?? ''),
    education: parseEducation(sections.get('education') ?? ''),
  };
}

export function parseAndValidateResumeMarkdown(markdown: string): ResumeData {
  const data = parseResumeMarkdown(markdown);
  const errors = validateResumeData(data);
  if (errors.length > 0) {
    throw new Error(`Invalid resume markdown:\n- ${errors.join('\n- ')}`);
  }
  return data;
}
