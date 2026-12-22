// Test Case B: valid syntax
// Memastikan setiap file sumber JavaScript bisa diparse tanpa SyntaxError.
// src/index.js memiliki efek samping (langsung menjalankan main()), sehingga dicek
// dengan parser (vm.Script) tanpa benar-benar dieksekusi.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

describe('Test Case B - Valid Syntax', () => {
  test('src/config.js dapat di-require tanpa syntax error', () => {
    expect(() => require('../src/config')).not.toThrow(SyntaxError);
  });

  test('src/restClient.js dapat di-require tanpa syntax error', () => {
    expect(() => require('../src/restClient')).not.toThrow(SyntaxError);
  });

  test('src/index.js memiliki sintaks JavaScript yang valid', () => {
    const code = fs.readFileSync(path.join(__dirname, '../src/index.js'), 'utf-8');
    expect(() => new vm.Script(code)).not.toThrow(SyntaxError);
  });
});
