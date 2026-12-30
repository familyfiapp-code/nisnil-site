/* FamilyFi New Year offer: 3 months free for new users who sign up by 31 Jan 2027 (IST).
   Until then it shows a banner and changes "15-day free trial" wording to 3 months.
   From 1 Feb 2027 it does nothing, so the site is back to the normal 15-day trial by itself. */
(function () {
  var END = new Date('2027-02-01T00:00:00+05:30');
  if (Date.now() >= END) return;
  var R = [
    [/15[-\u2011 ]day free trial/g, '3-month free trial'],
    [/15[-\u2011 ]Day Free Trial/g, '3-Month Free Trial'],
    [/15 days free/g, '3 months free'],
    [/free for 15 days/g, 'free for 3 months'],
    [/15[-\u2011 ]day trial/g, '3-month trial'],
    [/15[-\u2011]day/g, '3-month']
  ];
  function fix(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentNode; if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName)) return;
      var v = t.nodeValue; if (!/15/.test(v) || /\u20b949|Lite/.test(v)) return;
      var o = v; R.forEach(function (r) { v = v.replace(r[0], r[1]); });
      if (v.trim() === '15 days') {
        var box = p.parentNode && p.parentNode.textContent || '';
        if (/free trial/i.test(box) && !/\u20b949|Lite/.test(box)) v = v.replace('15 days', '3 months');
      }
      if (v !== o) t.nodeValue = v;
    });
  }
  function bar() {
    if (document.getElementById('nyOffer')) return;
    var d = document.createElement('div'); d.id = 'nyOffer'; d.setAttribute('role', 'note');
    d.style.cssText = 'background:#f3d39c;color:#3d2604;font:600 14px/1.4 Inter,system-ui,sans-serif;text-align:center;' +
      'padding:9px max(16px,env(safe-area-inset-right,0px)) 9px max(16px,env(safe-area-inset-left,0px));position:relative;z-index:40';
    d.innerHTML = 'New Year offer: <b>3 months free</b> for new FamilyFi users \u00b7 sign up by 31 Jan 2027 ' +
      '<a href="/familyfi/#plans" style="color:#0e5a4f;font-weight:700;white-space:nowrap;margin-left:6px">Start free \u203a</a>';
    document.body.insertBefore(d, document.body.firstChild);
  }
  function run() { try { fix(document.body); bar(); } catch (e) { } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
