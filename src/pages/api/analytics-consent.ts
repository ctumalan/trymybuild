import type {APIRoute} from 'astro';
import {json} from '../../server/auth';
import {sameOrigin} from '../../server/security.mjs';
import {clearAnalyticsCookies} from '../../server/analytics-attribution.mjs';

export const DELETE:APIRoute = context => {
  if (!sameOrigin(context.request,context.url.origin)) return json({error:'Request unavailable'},403);
  clearAnalyticsCookies(context);
  return json({cleared:true});
};
