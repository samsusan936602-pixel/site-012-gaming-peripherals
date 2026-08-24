const fs = require('fs');
const p = 'D:/site-factory/sites/site-012-gaming-peripherals/nextjs/lib/data/products.ts';
let c = fs.readFileSync(p, 'utf8');

// Replace any literal newlines inside description strings
// The issue: description:"...\n..." has actual newlines that break TS
// Fix: replace all literal \n in the file with space (but preserve actual line structure)
// Actually the problem is that JSON.stringify in the fix script produced \n as literal newline
// We need to find description:"..." patterns and escape any literal newlines inside them

// Simplest fix: replace all literal newlines that appear between description:" and the closing "
// But since descriptions are single-line in the TS, any newline inside a description string breaks it

// Actually, let's just find and replace literal \n characters with \\n
// The issue is the Top Cover Plate description has a literal newline in it
// Let's find it and fix it

// Find all description:"..." that span multiple lines
const lines = c.split('\n');
const fixedLines = [];
let inDescription = false;
let buffer = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Check if line starts a description with opening quote
  const descStart = line.match(/description:"(.*)$/);
  
  if (descStart && !descStart[1].endsWith('"')) {
    // Description spans multiple lines - collect until closing quote
    buffer = line;
    // Keep collecting until we find the closing "
    for (let j = i + 1; j < lines.length; j++) {
      buffer += '\\n' + lines[j];  // Replace newline with escaped \n
      if (lines[j].includes('"')) {
        // Found closing quote
        i = j;
        break;
      }
    }
    fixedLines.push(buffer);
  } else {
    fixedLines.push(line);
  }
}

fs.writeFileSync(p, fixedLines.join('\n'));
console.log('Fixed multiline descriptions');

// Verify
const verify = fs.readFileSync(p, 'utf8');
const badLines = [];
verify.split('\n').forEach((l, i) => {
  // Check for unescaped characters that break TS
  if (l.includes('description:"') && !l.match(/description:"[^"]*"/)) {
    badLines.push({ line: i + 1, content: l.substring(0, 100) });
  }
});
if (badLines.length > 0) {
  console.log('Still bad lines:', badLines.length);
  badLines.forEach(b => console.log('  Line ' + b.line + ':', b.content));
} else {
  console.log('All descriptions OK');
}
