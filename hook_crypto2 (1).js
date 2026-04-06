Java.perform(function() {
  console.log('[FRIDA] Experiment 3 - Broad Crypto Hook');

  var Cipher = Java.use('javax.crypto.Cipher');

  // Hook ALL overloads of doFinal
  Cipher.doFinal.overload('[B').implementation = function(data) {
    console.log('[!] doFinal([B]) - Algorithm: ' + this.getAlgorithm() + ' | Input length: ' + data.length);
    return this.doFinal(data);
  };

  Cipher.doFinal.overload().implementation = function() {
    console.log('[!] doFinal() - Algorithm: ' + this.getAlgorithm());
    return this.doFinal();
  };

  Cipher.doFinal.overload('[B', 'int', 'int').implementation = function(a, b, c) {
    console.log('[!] doFinal([B,int,int) - Algorithm: ' + this.getAlgorithm() + ' | Length: ' + c);
    return this.doFinal(a, b, c);
  };

  // Also hook MessageDigest (hashing)
  var MD = Java.use('java.security.MessageDigest');
  MD.digest.overload('[B').implementation = function(data) {
    console.log('[!] MessageDigest.digest - Algorithm: ' + this.getAlgorithm() + ' | Input length: ' + data.length);
    return this.digest(data);
  };

  console.log('[FRIDA] All crypto hooks active!');
});
