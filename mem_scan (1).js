Java.perform(function() {
  console.log('================================================');
  console.log('  FRIDA EXPERIMENT 5 - Memory Scanner');
  console.log('  Scanning for sensitive strings in memory');
  console.log('================================================\n');

  var count = 0;

  // Patterns to search for (hex encoded)
  var patterns = [
    { name: 'password', hex: '70 61 73 73 77 6f 72 64' },
    { name: 'token',    hex: '74 6f 6b 65 6e' },
    { name: 'secret',   hex: '73 65 63 72 65 74' },
    { name: 'email',    hex: '65 6d 61 69 6c' },
    { name: 'auth',     hex: '61 75 74 68' }
  ];

  var ranges = Process.enumerateRanges('r--');
  console.log('[*] Scanning ' + ranges.length + ' memory regions...\n');

  patterns.forEach(function(pattern) {
    console.log('[*] Searching for: "' + pattern.name + '"');
    var found = 0;

    ranges.forEach(function(range) {
      try {
        var matches = Memory.scanSync(range.base, range.size, pattern.hex);
        matches.forEach(function(match) {
          found++;
          count++;
          console.log('    [FOUND #' + count + '] "' + pattern.name + '" at: ' + match.address);
        });
      } catch(e) {}
    });

    if (found === 0) {
      console.log('    [-] Not found in readable memory');
    }
    console.log('');
  });

  console.log('[*] Scan complete. Total matches: ' + count);
});
