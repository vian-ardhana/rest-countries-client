// Test Case A: file exist
// Memastikan file-file inti project benar-benar ada sebelum pengujian lain dijalankan.

const fs = require('fs');
const path = require('path');

describe('Test Case A - File Exist', () => {
  const filesToCheck = [
    'src/index.js',
    'src/restClient.js',
    'src/config.js',
    'package.json',
  ];

  test.each(filesToCheck)('file "%s" harus ada di dalam project', (relativePath) => {
    const fullPath = path.join(__dirname, '..', relativePath);
    expect(fs.existsSync(fullPath)).toBe(true);
  });
});
