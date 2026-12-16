const fs = require('node:fs');
const path = require('node:path');
const pages = require('../src/data/pages.json');
const target = 'curs-de-limba-engleza-head-for-ketpet';
const expression = '{approvedCourseFacts.keyPreliminary.ageLabel}';
let updated = 0;
for (const page of pages) {
  const file = path.join(__dirname, '../src/pages', page.folder, 'index.tsx');
  const source = fs.readFileSync(file, 'utf8');
  let next = source.replace(/<a\b[^]*?<\/a>/g, anchor => {
    if (!new RegExp(`href=\\{["'][^"']*${target}/["']\\}`).test(anchor)) return anchor;
    return anchor.replace(/\{"12\s*[-–]\s*19 ani"\}/g, expression)
      .replace(/\{"Cursuri pentru copii și adolescenți de 12\s*[-–]\s*18 ani, disponibile la sediu și online"\}/g,
        '{`Cursuri pentru copii și adolescenți de ${approvedCourseFacts.keyPreliminary.ageLabel}, disponibile la sediu și online`}');
  });
  if (page.folder === target) {
    next = next.replace('{"Cursuri pentru copii și adolescenți de 12 - 17 ani"}', '{`Cursuri pentru copii și adolescenți de ${approvedCourseFacts.keyPreliminary.ageLabel}`}')
      .replace('{"12–14 ani"}', expression);
  }
  if (next !== source) {
    if (!next.includes("import { approvedCourseFacts }")) next = "import { approvedCourseFacts } from '@/data/approved-course-facts';\n" + next;
    fs.writeFileSync(file, next);
    updated++;
  }
}
console.log(`Applied approved age to ${updated} page modules.`);
