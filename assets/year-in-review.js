(function () {
  'use strict';

  var storageKey = 'yir-hidden';

  function seasonYear(now) {
    var time = now.getTime();
    var year = now.getUTCFullYear();
    if (time >= Date.UTC(year, 11, 1, 8)) return year;
    if (time < Date.UTC(year, 0, 1, 8)) return year - 1;
    return null;
  }

  function hiddenFor(year) {
    try {
      return window.localStorage.getItem(storageKey) === String(year);
    } catch (error) {
      return false;
    }
  }

  function hideFor(year) {
    try {
      window.localStorage.setItem(storageKey, String(year));
    } catch (error) {}
  }

  function banner(year) {
    return '<aside class="callout note yir-banner" aria-label="Year in Review">' +
      '<p><strong>Your ' + year + ' Year in Review is ready.</strong> Run ' +
      '<a href="#/commands/insights"><code>/insights</code></a> in Discord to see how you used Emojifier.</p>' +
      '<button type="button" class="yir-banner__close" aria-label="Hide Year in Review until next year">' +
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</aside>';
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
    hook.afterEach(function (html) {
      var year = seasonYear(new Date());
      if (year === null || hiddenFor(year)) return html;
      return banner(year) + html;
    });

    hook.doneEach(function () {
      var element = document.querySelector('.yir-banner');
      if (!element || element.dataset.ready) return;
      element.dataset.ready = 'true';
      element.querySelector('.yir-banner__close').addEventListener('click', function () {
        var year = seasonYear(new Date());
        if (year !== null) hideFor(year);
        element.remove();
      });
    });
  });
}());
