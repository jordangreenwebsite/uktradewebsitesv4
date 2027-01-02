(() => {
  'use strict';
  const id = 'G-PDMB0NCCSV';
  const key = 'utw-analytics-consent-v1';
  const origin = 'https://uktradewebsites.co.uk';
  const path = location.pathname;
  const eligible = path === '/' || /^\/(?:websites-for-[a-z0-9-]+|blog(?:\/[a-z0-9-]+)?|our-work(?:\/(?:residential-roofing-and-fascias|pp-power-detailing|response-training))?|case-studies|pricing|about-us|our-process|contact-us|privacy-policy)\/$/.test(path);
  const canonical = document.querySelector('link[rel="canonical"]');
  const robots = document.querySelector('meta[name="robots"]');
  if (location.origin !== origin || !eligible || !canonical || canonical.href !== origin + path || !robots || /noindex/i.test(robots.content)) return;
  const panel = document.getElementById('analytics-consent');
  if (!panel) return;
  const buttons = document.querySelectorAll('[data-analytics-settings]');
  const disable = 'ga-disable-' + id;
  let active = false;
  let choice = null;
  window[disable] = true;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function clearCookies() {
    document.cookie.split(';').map(s => s.trim().split('=')[0]).filter(n => /^_ga(?:_|$)/.test(n)).forEach(n => {
      for (const domain of ['', '; domain=' + location.hostname, '; domain=.' + location.hostname]) {
        document.cookie = n + '=; Max-Age=0; path=/' + domain + '; Secure; SameSite=Lax';
      }
    });
  }
  function start() {
    if (active) return;
    active = true;
    window[disable] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const preferences = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'};
    window.gtag('consent','default',preferences);
    window.gtag('js',new Date());
    const page = {page_location:origin+path,page_referrer:'',page_title:document.title};
    window.gtag('config',id,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,ignore_referrer:true});
    window.gtag('event','page_view',{...page,send_to:id});
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
  }
  function choose(value) {
    choice = value;
    try { localStorage.setItem(key,value); } catch (_) {}
    panel.hidden = true;
    if (value === 'accepted') start();
    else {
      window[disable] = true;
      clearCookies();
      if (active) {
        // Reload immediately so the Google script cannot emit further events.
        window.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        location.reload();
      }
    }
  }
  panel.querySelectorAll('[data-analytics-choice]').forEach(button => button.addEventListener('click',() => choose(button.dataset.analyticsChoice)));
  buttons.forEach(button => {
    button.hidden = false;
    button.addEventListener('click',() => {panel.hidden = false;panel.querySelector('button').focus();});
  });
  window.addEventListener('storage',event => {
    if (event.key !== key && event.key !== null) return;
    if (active && event.newValue !== 'accepted') {
      window[disable] = true;
      clearCookies();
      location.reload();
    }
  });
  if (choice === 'accepted') start();
  else if (choice !== 'rejected') panel.hidden = false;
  else clearCookies();
})();
