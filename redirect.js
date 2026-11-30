(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (!root || !root.location || !root.document) return;
  const target = api.destination(root.location);
  const link = root.document.getElementById('continue');
  if (link) link.href = target;
  root.location.replace(target);
})(typeof window === 'undefined' ? null : window, function () {
  'use strict';
  const PRIMARY = 'https://sophandcoco.com';
  function destination(location) {
    const path = String(location.pathname || '/');
    // Concatenate onto a fixed origin: a //host-looking path cannot change the destination host.
    return PRIMARY + (path.startsWith('/') ? path : '/' + path) +
      String(location.search || '') + String(location.hash || '');
  }
  return { destination };
});
