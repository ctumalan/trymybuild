import type {APIRoute} from 'astro';
import {currentUser, env} from '../../server/auth';
import {takeSignupMeasurement} from '../../server/analytics-attribution.mjs';
import {feedbackDestination} from '../../server/feedback-policy.mjs';
import {htmlEscape} from '../../server/admin';

export const GET:APIRoute = async context => {
  const user = await currentUser(context);
  const signup = takeSignupMeasurement(context,user?.id,env('WORKOS_COOKIE_PASSWORD'));
  if (!signup) return context.redirect('/',303);
  const destination = feedbackDestination(signup.destination);
  const data = JSON.stringify({attribution:signup.attribution,nonce:signup.nonce,destination}).replace(/</g,'\\u003c');
  // Isolate optional measurement from private dashboard pages and form fields.
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="2;url=${htmlEscape(destination)}"><title>Account ready · TryMyBuild</title><link rel="stylesheet" href="/styles.css"></head><body><main class="account-hero"><h1>Your account is ready.</h1><p>Continuing to TryMyBuild…</p><a class="primary-button" href="${htmlEscape(destination)}">Continue</a></main><script type="application/json" id="analytics-signup">${data}</script><script src="/analytics.js" defer></script></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'origin','X-Robots-Tag':'noindex, nofollow'}});
};
