// Afterglow is Loungecat now: its pages moved from /afterglow-releases/ to /loungecat-releases/. Every old link (an
// invite's code after # included) lands on the same page at the new address.
(function () {
  var l = window.location, path = l.pathname.replace(/^\/afterglow-releases(?=\/|$)/, '/loungecat-releases');
  if (path === l.pathname) path = '/loungecat-releases/';
  path = path.replace(/\/join\/?$/, '/join');
  l.replace(path + l.search + l.hash);
})();
