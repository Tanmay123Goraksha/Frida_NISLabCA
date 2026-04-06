var openPtr = Module.findExportByName(null, 'open');

if (openPtr) {
  Interceptor.attach(openPtr, {
    onEnter: function(args) {
      try {
        var path = args[0].readUtf8String();
        if (path && path.length > 0 && path.startsWith('/')) {
          console.log('[open] File accessed: ' + path);
          this.path = path;
        }
      } catch(e) {}
    },
    onLeave: function(retval) {
      if (this.path) {
        console.log('[open] fd: ' + retval.toInt32() + ' -> ' + this.path);
        this.path = null;
      }
    }
  });
  console.log('[*] Hooked open() successfully — click around in Settings!');
} else {
  console.log('[-] Could not find open() export');
}
