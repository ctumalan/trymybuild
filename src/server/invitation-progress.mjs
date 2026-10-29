import {invitationOpen} from './listing-invitation.mjs';

const emailKey = value => typeof value === 'string' ? value.trim().toLowerCase() : '';

// Called only after the admin gate. Match identity by exact invited email, never name.
export async function invitationProgress(db, rows, lookupUsers, budgetMs = 6500) {
  const accounts = new Map(), emails = [...new Set(rows.map(row => emailKey(row.recipient_email)).filter(Boolean))];
  const deadline = Date.now() + budgetMs;
  let next = 0;
  await Promise.all(Array.from({length:Math.min(4,emails.length)},async () => {
    while (next < emails.length) {
      const email = emails[next++], remaining = deadline - Date.now();
      if (remaining <= 0) { accounts.set(email,{status:'unknown'}); continue; }
      let timer;
      try {
        const result = await Promise.race([
          lookupUsers(email),
          new Promise((_,reject) => { timer = setTimeout(() => reject(Error('Account check timed out')),remaining); })
        ]);
        if (!Array.isArray(result?.data)) throw Error('Account check unavailable');
        const exact = result.data.filter(user => emailKey(user.email) === email);
        const verified = exact.filter(user => user.emailVerified === true);
        if (verified.length > 1 || result?.listMetadata?.after) accounts.set(email,{status:'unknown'});
        else if (verified.length === 1) accounts.set(email,{status:'verified',user:verified[0]});
        else accounts.set(email,{status:exact.length ? 'unverified' : 'not_found'});
      } catch { accounts.set(email,{status:'unknown'}); }
      finally { clearTimeout(timer); }
    }
  }));
  const ids = [...accounts.values()].filter(value => value.user).map(value => value.user.id);
  let members = [], memberCheck = true;
  if (ids.length) {
    try {
      const result = await db.from('users').select('id,workos_user_id,account_status,created_at').in('workos_user_id',ids);
      if (result.error) throw result.error;
      members = result.data || [];
    } catch { memberCheck = false; }
  }
  const projectIds = [...new Set(rows.map(row => row.project_id).filter(Boolean))];
  let projects = [], projectCheck = true;
  if (projectIds.length) {
    try {
      const result = await db.from('projects').select('id,owner_user_id,slug,listing_status,visibility,published_at').in('id',projectIds);
      if (result.error) throw result.error;
      projects = result.data || [];
    } catch { projectCheck = false; }
  }
  return new Map(rows.map(row => {
    const account = accounts.get(emailKey(row.recipient_email)) || {status:'unknown'};
    const member = account.user && members.find(value => value.workos_user_id === account.user.id);
    const registration = account.status === 'verified'
      ? !memberCheck ? 'unknown' : member ? member.account_status === 'active' ? 'registered' : 'restricted' : 'unfinished'
      : account.status;
    const project = projects.find(value => value.id === row.project_id && value.owner_user_id === row.claimed_by);
    const saved = Boolean(row.claimed_by), published = project ? project.listing_status === 'published' && project.visibility === 'public' : null;
    const lifecycle = row.revoked_at ? 'withdrawn' : !saved && !invitationOpen(row) ? 'expired' : 'open';
    return [row.id,{registration,registeredAt:member?.created_at || null,saved,published:!saved ? false : !projectCheck ? null : published,
      projectSlug:project?.slug || null,projectMissing:saved && projectCheck && !project, lifecycle,
      needsSave:registration === 'registered' && !saved && lifecycle === 'open'}];
  }));
}

export function progressLabel(progress) {
  if (progress.lifecycle === 'withdrawn') return 'Withdrawn';
  if (progress.lifecycle === 'expired') return 'Expired';
  if (progress.published === true) return 'Published';
  if (progress.saved) return progress.projectMissing ? 'Saved app unavailable' : 'App saved';
  if (progress.needsSave) return 'Registered · needs to save';
  return {not_found:'No account at invited email',unverified:'Email verification pending',unfinished:'Account setup incomplete',restricted:'Account restricted',unknown:'Account check unavailable'}[progress.registration] || 'Account check unavailable';
}
