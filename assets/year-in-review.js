(function () {
  'use strict';

  var storageKey = 'emojifier-year-in-review-banner-hidden';

  // Year in Review runs from midnight Pacific on December 1 to midnight
  // Pacific on January 1, the same window Emojifier Insights opens it in.
  // California is on standard time then, so both edges are 08:00 UTC.
  // Returns the year being reviewed, or null outside that window.
  function seasonYear(now) {
    var time = now.getTime();
    var year = now.getUTCFullYear();
    if (time >= Date.UTC(year, 11, 1, 8)) return year;
    // New Year's Eve evening in California is already January 1 in UTC.
    if (time < Date.UTC(year, 0, 1, 8)) return year - 1;
    return null;
  }

  // Hidden for the rest of that year's season once someone closes it. Storage
  // can be blocked, in which case it simply shows again on the next page.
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
    } catch (error) {
      // Nothing to remember it in; closing it still hides it on this page.
    }
  }

  function banner(year) {
    return '<aside class="yir-banner" aria-label="Year in Review">' +
      '<span class="yir-banner__icon" aria-hidden="true">🎄</span>' +
      '<p><strong>Year in Review is here.</strong> See how you used Emojifier in ' + year +
      '. Run <a href="#/commands/insights"><code>/insights</code></a> in Discord to open yours.</p>' +
      '<button type="button" class="yir-banner__close" aria-label="Hide Year in Review until next year">' +
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</aside>';
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
    // At the top of every page while Year in Review is live, checked against
    // the visitor's clock, so it comes and goes each year without a deploy.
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
