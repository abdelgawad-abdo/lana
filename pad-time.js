/* تصفير الدقايق في كل الأوقات — «١٢:٩» تبقى «١٢:٠٩»
   (ar-EG بترمي الصفر اللي في الأول، فبنصلّحه مرة واحدة لكل التطبيق) */
(function () {
  'use strict';
  var orig = Date.prototype.toLocaleTimeString;
  if (!orig || orig.__padded) return;

  function pad(s) {
    var parts = String(s).split(':');
    if (parts.length < 2) return s;
    var mi = parts[1];
    var m = mi.match(/^([٠-٩0-9])(?![٠-٩0-9])/);
    if (m) parts[1] = (/[٠-٩]/.test(m[1]) ? '٠' : '0') + mi;
    return parts.join(':');
  }

  var wrapped = function (loc, opts) {
    var s = orig.call(this, loc, opts);
    try {
      if (opts && (opts.minute !== undefined || opts.hour !== undefined) && String(loc).indexOf('ar') === 0) return pad(s);
    } catch (e) {}
    return s;
  };
  wrapped.__padded = true;
  Date.prototype.toLocaleTimeString = wrapped;
})();
