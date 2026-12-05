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

function parseProfileHeader(headerBlock: string): ResumeData['profile'] {
  const lines = headerBlock
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && l !== '---');

  let name = '';
  let englishName = '';
  let title = '';
  let location: string | undefined;
  let experienceYears: string | undefined;
  const contacts: ContactLink[] = [];
  const summaryLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith('# ')) {
      const full = line.slice(2).trim();
      const match = full.match(/^(\S+)\s+(.+)$/);
      if (match) {
        name = match[1].trim();
        englishName = match[2].trim();
      } else {
        name = full;
      }
      continue;
    }

    if (line.startsWith('**') && line.includes('·')) {
      const parts = line.split('·').map((p) => p.replace(/\*\*/g, '').trim());
      title = parts[0] ?? '';
      if (parts.length === 2) {
        if (parts[1].includes('年')) {
          experienceYears = parts[1];
        } else {
          location = parts[1];
        }
      } else if (parts.length >= 3) {
        location = parts[1];
        experienceYears = parts[2];
      }
      continue;
    }

    if (line.includes('[') && line.includes('](')) {
      const linkMatches = [...line.matchAll(/([A-Za-z]+):\s*\[([^\]]+)\]\(([^)]+)\)/g)];
      for (const m of linkMatches) {
        contacts.push({
          label: m[1].trim(),
          value: m[2].trim(),
          href: m[3].trim(),
          type: inferContactType(m[1], m[3]),
        });
      }
      continue;
    }

    summaryLines.push(line);
  }

  return {
    name,
    englishName,
    title,
    location,
    experienceYears,
    summary: summaryLines.join(' '),
    contacts,
  };
}

function splitSections(body: string): Map<string, string> {
  const sections = new Map<string, string>();
  const lines = body.split(/\r?\n/);
  let currentTitle = '';
  let buffer: string[] = [];

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (currentTitle) {
        sections.set(currentTitle, buffer.join('\n').trim());
      }
      currentTitle = line.slice(3).trim();
      buffer = [];
    } else if (currentTitle) {
      buffer.push(line);
    }
  }
  if (currentTitle) {
    sections.set(currentTitle, buffer.join('\n').trim());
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
      if (!line || line === '---') {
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
    if (!line || line === '---') {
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
      if (!line || line === '---') {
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
      if (!line || line === '---') {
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
          /^(GitHub|Live Demo|Live|Demo)\s*[：:]\s*\[[^\]]+\]\(([^)]+)\)$/i,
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
        project.highlights.push(
          bullet.label ? `${bullet.label}：${bullet.text}` : bullet.text,
        );
      }
    }

    return project;
  });
}

export function parseResumeMarkdown(markdown: string): ResumeData {
  const normalized = markdown.replace(/^\uFEFF/, '');
  const firstSectionIndex = normalized.search(/^## /m);
  const headerBlock =
    firstSectionIndex === -1 ? normalized : normalized.slice(0, firstSectionIndex);
  const body = firstSectionIndex === -1 ? '' : normalized.slice(firstSectionIndex);
  const sections = splitSections(body);

  return {
    profile: parseProfileHeader(headerBlock),
    experience: parseExperience(sections.get('工作經歷') ?? ''),
    projects: parseProjects(sections.get('專案作品') ?? ''),
    skills: parseSkills(sections.get('專業技能') ?? ''),
    languages: parseLanguages(sections.get('語言能力') ?? ''),
    education: parseEducation(sections.get('學歷') ?? ''),
  };
}
