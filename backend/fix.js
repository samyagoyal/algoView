const fs = require('fs');
const file = 'C:/Users/samya/.gemini/antigravity-ide/scratch/algorithm-visualizer/backend/src/sandbox/mockSandbox.ts';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/\\`/g, '`').replace(/\\\${/g, '${');
fs.writeFileSync(file, content);
