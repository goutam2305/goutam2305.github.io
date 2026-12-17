import { mkdir, writeFile } from 'node:fs/promises';
import { libraryGuides } from '../src/libraryGuides.js';

await mkdir('public/docs', { recursive: true });
const freeInstall = 'Download the free MZP from the tool page on the GOUTAM Lab website and accept the software terms. Drag the MZP into Max to open Install / Repair. Free personal and commercial use; modifying the software requires prior GOUTAM Lab consent.';
for (const guide of Object.values(libraryGuides)) {
  const parts = [
    `# ${guide.title} - User guide`,
    `GOUTAM Lab | ${guide.platform ?? '3ds Max 2026'} | ${guide.availability ?? 'Free beta preview'}`,
    guide.introduction,
    guide.installNote ?? freeInstall,
    // A section may name its own parts (labels), for example the OWUI roadmap: Next update / Later.
    ...guide.sections.map((section) => `## ${section.name}\n\n${section.summary}\n\n${section.video?.youtubeId ? `Video: [${section.video.title}](https://www.youtube.com/watch?v=${section.video.youtubeId})\n\n` : ''}${section.labels?.steps ? `### ${section.labels.steps}\n\n` : ''}${section.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}\n\n### ${section.labels?.settings ?? 'Settings'}\n\n| ${(section.labels?.columns ?? ['Setting', 'What it does']).join(' | ')} |\n| --- | --- |\n${section.settings.map(([name, description]) => `| ${name} | ${description} |`).join('\n')}\n\n${section.notes.join('\n\n')}`),
    ...(guide.comingSoon.length ? ['## Coming soon', ...guide.comingSoon.map((name) => `${name}: not available in this beta.`)] : []),
  ];
  await writeFile(`public/${guide.document}`, parts.join('\n\n') + '\n');
}
console.log(`Generated user guides: ${Object.values(libraryGuides).map((guide) => guide.title).join(', ')}.`);
