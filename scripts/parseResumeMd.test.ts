import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseAndValidateResumeMarkdown } from '../src/data/parseResumeMd.ts';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const resumeMdPath = path.resolve(currentDir, '../resume/resume.md');
const resumeEnMdPath = path.resolve(currentDir, '../resume/resume.en.md');

test('parses and validates active resume/resume.md', async () => {
  const raw = await fs.readFile(resumeMdPath, 'utf8');
  const data = parseAndValidateResumeMarkdown(raw);

  assert.equal(data.profile.name, '王豪逸');
  assert.equal(data.profile.englishName, 'Hao-Yi Wang');
  assert.ok(data.profile.contacts.length >= 3);
  assert.ok(data.experience.length >= 3);
  assert.ok(data.skills.length >= 4);
  assert.ok(data.projects.length >= 1);
  assert.ok(data.education.length >= 2);
});

test('parses and validates active resume/resume.en.md', async () => {
  const raw = await fs.readFile(resumeEnMdPath, 'utf8');
  const data = parseAndValidateResumeMarkdown(raw);

  assert.equal(data.profile.name, 'Hao-Yi Wang');
  assert.ok(data.profile.contacts.length >= 3);
  assert.ok(data.experience.length >= 3);
  assert.ok(data.skills.length >= 4);
  assert.ok(data.projects.length >= 1);
  assert.ok(data.education.length >= 2);
});

test('parses English i18n markdown using frontmatter and section anchors', () => {
  const englishMd = `---
name: Howie Wang
englishName: Howie Wang
title: Senior Frontend Engineer
location: Taipei, Taiwan
experienceYears: 7+ years
contacts:
  - label: Email
    value: ms0407954@gmail.com
    href: mailto:ms0407954@gmail.com
    type: email
---

# Howie Wang

Experienced frontend engineer specializing in React and TypeScript.

<!-- section: experience -->

## Work Experience

### Senior Frontend Engineer — Acme Corp

_2022/09 – Present · Taipei_

- **Architecture**: Built modular micro-frontend components.

\`TypeScript\` \`React\`

<!-- section: skills -->

## Technical Skills

- **Languages**: TypeScript, JavaScript

<!-- section: projects -->

## Selected Projects

### Travel Web — AI Trip Planner

- GitHub: [github.com/strongball/travel-web](https://github.com/strongball/travel-web)
- **Workflow**: Built browser-side LangGraph workflow.

\`React\` \`TypeScript\`

<!-- section: education -->

## Education

### National Sun Yat-sen University — M.S. in MIS

_2017/09 – 2018/08_
`;

  const data = parseAndValidateResumeMarkdown(englishMd);
  assert.equal(data.profile.name, 'Howie Wang');
  assert.equal(data.profile.location, 'Taipei, Taiwan');
  assert.equal(data.profile.experienceYears, '7+ years');
  assert.equal(data.experience[0]?.company, 'Acme Corp');
  assert.equal(data.experience[0]?.location, 'Taipei');
  assert.equal(data.skills[0]?.category, 'Languages');
  assert.equal(data.projects[0]?.repoUrl, 'https://github.com/strongball/travel-web');
  assert.equal(data.education[0]?.school, 'National Sun Yat-sen University');
});

test('throws descriptive error when frontmatter or required sections are missing', () => {
  assert.throws(() => parseAndValidateResumeMarkdown('# No Frontmatter'), /YAML frontmatter/);

  assert.throws(
    () =>
      parseAndValidateResumeMarkdown(`---
name: Test User
title: Engineer
---
Summary text.
`),
    /Invalid resume markdown/
  );
});
