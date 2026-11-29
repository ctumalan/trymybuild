// Basic consent mode: no Google request or optional attribution storage before consent.
(() => {
  if (window.CWAnalytics) return;
  const key = 'cw-analytics-consent', attributionKey = 'cw-analytics-attribution', seenKey = 'cw-analytics-signups';
  const lifetime = 7 * 24 * 60 * 60 * 1000;
  let config, active = false, currentCampaign = null, timer = null, engaged = false, activeTime = 0;
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const set = value => { try { localStorage.setItem(key,value); } catch {} };
  const cookie = (name,value,maxAge) => { document.cookie = name + '=' + encodeURIComponent(value) + '; Max-Age=' + maxAge + '; Path=/; SameSite=Lax' + (location.protocol === 'http:' ? '' : '; Secure'); };
  const clearAttribution = () => { currentCampaign = null; try { localStorage.removeItem(attributionKey); } catch {} cookie('cw_analytics_attribution','',0); };
  function approved(value) {
    if (!value || typeof value !== 'object') return null;
    const {source,medium,campaign,content,at} = value;
    const meta = ['fb','ig'].includes(source) && medium === 'paid_social' && campaign === 'trymybuild_video_test_20261021' && ['guy_talking','chalkboard'].includes(content);
    const youtube = source === 'youtube' && medium === 'paid_video' && campaign === 'trymybuild_launch' && ['guys_talking','chalkboard'].includes(content);
    if ((!meta && !youtube) || !Number.isFinite(at) || at > Date.now() || Date.now() - at >= lifetime) return null;
    return {source,medium,campaign,content,at};
  }
  const fields = value => value ? {campaign_source:value.source,campaign_medium:value.medium,campaign_name:value.campaign,campaign_content:value.content} : {};
  const params = new URLSearchParams(location.search);
  const landing = approved({source:params.get('utm_source'),medium:params.get('utm_medium'),campaign:params.get('utm_campaign'),content:params.get('utm_content'),at:Date.now()});
  let completion = null;
  if (location.pathname === '/auth/analytics-complete') {
    try { completion = JSON.parse(document.querySelector('#analytics-signup')?.textContent || 'null'); } catch {}
  }
  function rememberCampaign() {
    if (read() !== 'granted') return null;
    let saved;
    try { saved = approved(JSON.parse(localStorage.getItem(attributionKey) || 'null')); } catch {}
    // An explicit, unapproved campaign must not inherit an older paid campaign.
    if (params.has('utm_source') || params.has('utm_campaign')) saved = landing;
    const value = approved(completion?.attribution) || landing || saved;
    if (!value) { clearAttribution(); return null; }
    try { localStorage.setItem(attributionKey,JSON.stringify(value)); } catch {}
    cookie('cw_analytics_attribution',JSON.stringify(value),Math.max(0,Math.floor((value.at + lifetime - Date.now())/1000)));
    return value;
  }
  // Retain the first observed entry for seven days, without URLs or arbitrary tag values.
  const publicEntry = /^\/(?:$|(?:article|projects|people|guides|listing-invitation)(?:\/|$))/.test(location.pathname);
  function rememberSignupSource() {
    if (!publicEntry || read() !== 'granted' || localStorage.getItem('cw-signup-source-consent') !== 'yes') return;
    if (document.cookie.split(';').some(item => item.trim().startsWith('cw_signup_source='))) return;
    const tags = {fb:'Facebook',facebook:'Facebook',ig:'Instagram',instagram:'Instagram',google:'Google',bing:'Bing',reddit:'Reddit',youtube:'YouTube',newsletter:'Email',email:'Email',linkedin:'LinkedIn',chatgpt:'ChatGPT',producthunt:'Product Hunt',x:'X',twitter:'X'};
    const hosts = {'google.com':'Google','bing.com':'Bing','duckduckgo.com':'DuckDuckGo','facebook.com':'Facebook','instagram.com':'Instagram','reddit.com':'Reddit','youtube.com':'YouTube','linkedin.com':'LinkedIn','t.co':'X','x.com':'X','twitter.com':'X','chatgpt.com':'ChatGPT','producthunt.com':'Product Hunt'};
    const tag = (params.get('utm_source') || '').toLowerCase();
    let label;
    if (landing) label = ({fb:'Facebook ad',ig:'Instagram ad',youtube:'YouTube ad'})[landing.source];
    else if (tag) label = Object.hasOwn(tags,tag) ? tags[tag] : 'Other tagged link';
    else if (/^\/listing-invitation\//.test(location.pathname)) label = 'Creator invitation';
    else if (document.referrer) {
      let ref;
      try { ref = new URL(document.referrer); } catch { return; }
      if (!['http:','https:'].includes(ref.protocol) || ref.origin === location.origin || ref.hostname.endsWith('.authkit.app')) return;
      const host = Object.keys(hosts).find(domain => ref.hostname === domain || ref.hostname.endsWith('.' + domain));
      label = host ? hosts[host] : 'Other referring site';
    } else label = 'Direct or unreported';
    cookie('cw_signup_source',label,lifetime / 1000);
  }
  function saveSourceIfAllowed() {
    try { rememberSignupSource(); } catch { /* Optional storage may be disabled. */ }
  }
  const allowedPage = () => location.pathname === '/' || !!completion;
  const safeLocation = () => location.origin + (completion ? '/auth/analytics-complete' : '/');
  function referrer() {
    try {
      const ref = new URL(document.referrer);
      // AuthKit returns must not replace the original, consented ad attribution.
      return ref.origin === location.origin || ref.hostname.endsWith('.authkit.app') ? '' : ref.origin;
    } catch { return ''; }
  }
  function stopTimer() { if (timer !== null) clearInterval(timer); timer = null; }
  function engagementTimer() {
    if (engaged || timer !== null || completion || typeof setInterval !== 'function') return;
    let last = Date.now(), wasVisible = document.visibilityState !== 'hidden';
    const visibility = () => { wasVisible = document.visibilityState !== 'hidden'; last = Date.now(); };
    document.addEventListener('visibilitychange',visibility);
    timer = setInterval(() => {
      const now = Date.now(), visible = document.visibilityState !== 'hidden';
      if (read() !== 'granted' || !active) { stopTimer(); return; }
      if (visible && wasVisible) activeTime += Math.min(Math.max(now - last,0),2000);
      last = now; wasVisible = visible;
      if (activeTime >= 10000) { engaged = true; stopTimer(); window.gtag?.('event','engaged_visit',{active_seconds:10}); }
    },1000);
  }
  const finish = () => { if (completion) location.replace(completion.destination); };
  function sendSignup() {
    if (!completion || !approved(completion.attribution) || read() !== 'granted') return;
    let seen = [];
    try { seen = JSON.parse(localStorage.getItem(seenKey) || '[]').filter(item => item.at > Date.now() - lifetime).slice(-20); } catch {}
    if (seen.some(item => item.nonce === completion.nonce)) { finish(); return; }
    try { localStorage.setItem(seenKey,JSON.stringify([...seen,{nonce:completion.nonce,at:Date.now()}])); } catch {}
    // Only labels and a fixed method reach GA. Never send the nonce or destination.
    window.gtag?.('event','sign_up',{method:'authkit',...fields(currentCampaign),event_callback:finish,event_timeout:1200});
    if (typeof setTimeout === 'function') setTimeout(finish,1500);
  }
  window.CWAnalytics = {
    urlAttempt(valid) {
      if (!active || read() !== 'granted' || location.pathname !== '/') return;
      window.gtag?.('event','url_submit_attempt',{validation_result:valid === true ? 'valid' : 'invalid_url'});
    }
  };
  function start() {
    if (!allowedPage() || !config?.measurementId || read() !== 'granted') return;
    cookie('cw_analytics_consent','granted',365*24*60*60);
    currentCampaign = rememberCampaign();
    if (active) { window['ga-disable-' + config.measurementId] = false; window.gtag?.('consent','update',{analytics_storage:'granted'}); engagementTimer(); return; }
    active = true; window['ga-disable-' + config.measurementId] = false;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    const safe = {page_location:safeLocation(),page_referrer:referrer(),page_title:completion ? 'TryMyBuild signup complete' : 'TryMyBuild catalog'};
    gtag('set',safe);
    gtag('config',config.measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,...safe,...fields(currentCampaign),...(currentCampaign ? {ignore_referrer:true} : {})});
    if (completion) sendSignup();
    else {
      gtag('event','page_view',safe);
      if (landing) gtag('event','ad_landing',fields(landing));
      engagementTimer();
    }
    const script = document.createElement('script'); script.src = 'https://www.googletagmanager.com/gtag/js?id=' + config.measurementId; script.async = true; document.head.append(script);
  }
  function revoke() {
    cookie('cw_signup_source','',0);
    try { localStorage.removeItem('cw-signup-source-consent'); } catch {}
    stopTimer(); clearAttribution(); cookie('cw_analytics_consent','',0);
    try { localStorage.removeItem(seenKey); } catch {}
    if (config?.measurementId) window['ga-disable-' + config.measurementId] = true;
    window.gtag?.('consent','update',{analytics_storage:'denied'});
    fetch('/api/analytics-consent',{method:'DELETE',credentials:'same-origin'}).catch(() => {});
    document.cookie.split(';').forEach(item => { const name = item.trim().split('=')[0]; if (/^_ga(?:_|$)/.test(name)) { cookie(name,'',0); document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname; } });
  }
  function choice() {
    document.querySelector('.analytics-choice')?.remove();
    const panel = document.createElement('section'); panel.className = 'analytics-choice'; panel.setAttribute('aria-label','Analytics preferences');
    panel.innerHTML = '<strong>Help improve TryMyBuild</strong><p>Allow Google Analytics to measure visits, engagement, app-link submission attempts, and completed signups from our ads? If you allow analytics, TryMyBuild also remembers your first observed signup source for seven days and saves its label with a new account for private admin reporting. Optional analytics stays off until you allow it.</p><button class="secondary-button" data-consent="denied">No thanks</button><button class="primary-button" data-consent="granted">Allow analytics</button><p><a href="/privacy">Privacy details</a></p>';
    panel.addEventListener('click',e => { const value = e.target.closest('[data-consent]')?.dataset.consent; if (!value) return; set(value); panel.remove(); if (value === 'granted') {
      try { localStorage.setItem('cw-signup-source-consent','yes'); } catch {}
      cookie('cw_analytics_consent','granted',365*24*60*60);
      saveSourceIfAllowed(); start();
    } else revoke(); });
    document.body.append(panel);
  }
  // Private pages retain their privacy controls, but never start Google Analytics.
  const needsSourceChoice = () => {
    if (!read()) return true;
    try { return read() === 'granted' && localStorage.getItem('cw-signup-source-consent') !== 'yes'; }
    catch { return false; }
  };
  saveSourceIfAllowed();
  if (!allowedPage()) { if (publicEntry && needsSourceChoice()) choice(); document.addEventListener('click',e => { if (e.target.closest('[data-analytics-settings]')) choice(); }); return; }
  if (completion && read() !== 'granted') { finish(); return; }
  if (read() === 'granted') { cookie('cw_analytics_consent','granted',365*24*60*60); currentCampaign = rememberCampaign(); }
  fetch('/api/analytics-config').then(r => r.json()).then(data => {
    config = data;
    if (!/^G-[A-Z0-9]+$/.test(config.measurementId || '')) { config = null; if (completion) { finish(); return; } }
    if (!completion) {
      const footer = document.createElement('div'); footer.className = 'privacy-controls';
      const button = document.createElement('button'); button.className = 'share-browse-link'; button.textContent = 'Analytics preferences'; button.onclick = choice; footer.append(button);
      (document.querySelector('.site-footer,.cw-legal-footer') || document.body).append(footer);
    }
    if (!read()) { clearAttribution(); choice(); } else if (read() === 'granted') { start(); if (!completion && needsSourceChoice()) choice(); } else revoke();
  }).catch(() => { if (completion) finish(); else if (!read()) choice(); });
  document.addEventListener('click',e => {
    if (e.target.closest('[data-analytics-settings]')) { choice(); return; }
    if (!active || read() !== 'granted' || location.pathname !== '/') return;
    if (e.target.closest('[data-product], [data-similar-project]')) window.gtag?.('event','view_project');
    if (e.target.closest('[data-route="share"]')) window.gtag?.('event','begin_listing');
  });
})();
