const fs = require('fs');
const path = require('path');

function walk(dir) {
  let hits = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      if (item.name !== 'node_modules' && item.name !== '.next') {
        hits = hits.concat(walk(full));
      }
    } else if (/\.(tsx|ts)$/.test(item.name)) {
      const code = fs.readFileSync(full, 'utf8');
      if (code.includes('Button') && !full.endsWith('Button.tsx')) {
        hits.push(full);
      }
    }
  }
  return hits;
}

console.log('Button usages:', walk('src'));

