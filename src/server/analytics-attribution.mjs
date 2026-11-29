import {createHmac, randomUUID, timingSafeEqual} from 'node:crypto';

export const attributionCookie = 'cw_analytics_attribution';
export const consentCookie = 'cw_analytics_consent';
export const authAttributionCookie = 'cw_auth_analytics';
export const signupCookie = 'cw_signup_measurement';
export const attributionLifetime = 7 * 24 * 60 * 60 * 1000;
const proofLifetime = 10 * 60 * 1000;

// Rebuild the object from a closed vocabulary; never retain click IDs or URLs.
export function approvedAttribution(value, now = Date.now()) {
  if (!value || typeof value !== 'object') return null;
  const {source, medium, campaign, content, at} = value;
  const meta = ['fb','ig'].includes(source) && medium === 'paid_social' && campaign === 'trymybuild_video_test_20261021' && ['guy_talking','chalkboard'].includes(content);
  const youtube = source === 'youtube' && medium === 'paid_video' && campaign === 'trymybuild_launch' && ['guys_talking','chalkboard'].includes(content);
  if ((!meta && !youtube) || !Number.isFinite(at) || at > now || now - at >= attributionLifetime) return null;
  return {source, medium, campaign, content, at};
}
function options(context) {
  return {path:'/', httpOnly:true, sameSite:'lax', secure:context.url.protocol === 'https:', maxAge:600};
}
function seal(value, purpose, secret, now) {
  if (!secret || secret.length < 32) return null;
  const payload = Buffer.from(JSON.stringify({purpose, issuedAt:now, ...value})).toString('base64url');
  return payload + '.' + createHmac('sha256',secret).update(payload).digest('base64url');
}
function open(value, purpose, secret, now) {
  try {
    if (!secret || secret.length < 32 || typeof value !== 'string' || value.length > 1800) return null;
    const [payload, signature, extra] = value.split('.');
    if (extra || !payload || !signature) return null;
    const actual = Buffer.from(signature,'base64url'), expected = createHmac('sha256',secret).update(payload).digest();
    if (actual.length !== expected.length || !timingSafeEqual(actual,expected)) return null;
    const data = JSON.parse(Buffer.from(payload,'base64url').toString());
    if (data.purpose !== purpose || !Number.isFinite(data.issuedAt) || data.issuedAt > now || now - data.issuedAt >= proofLifetime) return null;
    return data;
  } catch { return null; }
}
const subject = (userId, secret) => createHmac('sha256',secret).update('signup:' + userId).digest('base64url');

export function captureAuthAttribution(context, secret, now = Date.now()) {
  context.cookies.delete(authAttributionCookie,{path:'/'});
  if (context.cookies.get(consentCookie)?.value !== 'granted') return;
  let value;
  try { value = approvedAttribution(JSON.parse(decodeURIComponent(context.cookies.get(attributionCookie)?.value || '')),now); } catch {}
  if (!value) return;
  const proof = seal({attribution:value},'auth-attribution',secret,now);
  if (proof) context.cookies.set(authAttributionCookie,proof,options(context));
}
export function takeAuthAttribution(context, secret, now = Date.now()) {
  const value = context.cookies.get(authAttributionCookie)?.value;
  context.cookies.delete(authAttributionCookie,{path:'/'});
  if (context.cookies.get(consentCookie)?.value !== 'granted') return null;
  return approvedAttribution(open(value,'auth-attribution',secret,now)?.attribution,now);
}
export function queueSignupMeasurement(context, userId, created, attribution, secret, now = Date.now(), destination = '/') {
  const value = approvedAttribution(attribution,now);
  if (created !== true || !userId || !value || context.cookies.get(consentCookie)?.value !== 'granted' || !secret || secret.length < 32) return;
  const proof = seal({attribution:value, subject:subject(userId,secret), nonce:randomUUID(), destination},'signup-complete',secret,now);
  if (proof) { context.cookies.set(signupCookie,proof,options(context)); return true; }
  return false;
}
export function takeSignupMeasurement(context, userId, secret, now = Date.now()) {
  const proof = context.cookies.get(signupCookie)?.value;
  context.cookies.delete(signupCookie,{path:'/'});
  if (!userId || context.cookies.get(consentCookie)?.value !== 'granted') return null;
  const value = open(proof,'signup-complete',secret,now);
  const attribution = approvedAttribution(value?.attribution,now);
  if (!attribution || value.subject !== subject(userId,secret) || typeof value.nonce !== 'string') return null;
  // The opaque nonce stays in first-party storage for deduplication, never GA.
  return {attribution, nonce:value.nonce, destination:value.destination};
}
const signupSources = new Set(['Facebook ad','Instagram ad','YouTube ad','Facebook','Instagram','Google','Bing','DuckDuckGo','Reddit','YouTube','Email','LinkedIn','ChatGPT','Product Hunt','X','Creator invitation','Other tagged link','Other referring site','Direct or unreported']);
export function signupSource(context) {
  if (context.cookies.get(consentCookie)?.value !== 'granted') return null;
  try {
    const source = decodeURIComponent(context.cookies.get('cw_signup_source')?.value || '');
    return signupSources.has(source) ? source : null;
  } catch { return null; }
}
export function clearAnalyticsCookies(context) {
  for (const name of ['cw_signup_source',attributionCookie,consentCookie,authAttributionCookie,signupCookie]) context.cookies.delete(name,{path:'/'});
}
