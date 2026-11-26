/* Zambia eVisa – Disqus comments configuration.
 * ONE-TIME SETUP:
 * 1. Create or open a Disqus site at https://disqus.com/admin/.
 * 2. Copy the exact shortname from Settings > General.
 * 3. Replace YOUR_ZAMBIA_DISQUS_SHORTNAME below with that shortname.
 * 4. Publish this file next to the HTML pages on GitHub Pages or your website.
 * Do NOT replace the placeholder with another website's Disqus shortname.
 */
(function () {
  'use strict';

  var DISQUS_SHORTNAME = 'zambia-evisa';
  var thread = document.getElementById('disqus_thread');
  var status = document.getElementById('zambia-disqus-status');
  if (!thread) return;

  function message(text) {
    if (status) {
      status.textContent = text;
      status.hidden = false;
    }
  }

  if (!DISQUS_SHORTNAME || DISQUS_SHORTNAME === 'YOUR_ZAMBIA_DISQUS_SHORTNAME') {
    message('Comments are not enabled yet. The site owner needs to set the Zambia Disqus shortname.');
    return;
  }
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(DISQUS_SHORTNAME)) {
    message('Comments cannot load: the configured Disqus shortname is invalid.');
    return;
  }
  if (!/^https?:$/.test(window.location.protocol)) {
    message('To use comments, open the published website (HTTP/HTTPS), not an HTML file on your computer.');
    return;
  }

  // Normalize the homepage so / and /index.html share one comment thread.
  var pagePath = window.location.pathname.replace(/\/index\.html?$/i, '/');
  var pageUrl = window.location.origin + pagePath;

  window.disqus_config = function () {
    this.page.url = pageUrl;
    this.page.identifier = 'zambia-evisa:' + pagePath;
    this.page.title = document.title;
  };

  // The Disqus iframe signals that the widget actually became visible.
  var loadTimeout;
  var observer = typeof MutationObserver !== 'undefined' ? new MutationObserver(function () {
    if (thread.querySelector('iframe')) {
      if (status) status.hidden = true;
      clearTimeout(loadTimeout);
      observer.disconnect();
    }
  }) : null;
  if (observer) observer.observe(thread, { childList: true, subtree: true });

  var script = document.createElement('script');
  script.src = 'https://' + DISQUS_SHORTNAME + '.disqus.com/embed.js';
  script.async = true;
  script.setAttribute('data-timestamp', String(+new Date()));
  script.onerror = function () {
    message('The comment form could not be loaded. Check your internet connection or browser ad-blocking settings.');
    if (observer) observer.disconnect();
    clearTimeout(loadTimeout);
  };
  (document.head || document.body).appendChild(script);
  loadTimeout = setTimeout(function () {
    if (!thread.querySelector('iframe')) {
      message('The comment form has not loaded. Check your Disqus shortname and any browser tracking protection.');
    }
    if (observer) observer.disconnect();
  }, 18000);
}());
