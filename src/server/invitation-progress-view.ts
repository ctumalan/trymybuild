import {e} from './feedback-ui';
import {progressLabel} from './invitation-progress.mjs';

export function creatorInvitationProgress(registered:boolean,saved=false,published=false,language='en') {
 const es=language==='es';
 const stages=[{label:es?'Cuenta':'Account',done:registered},{label:es?'Guardar app':'Save app',done:saved},{label:es?'Publicar':'Publish',done:published}];
 const current=stages.findIndex(stage=>!stage.done);
 return `<ol class="invitation-stage-list" aria-label="${es?'Tu progreso':'Your progress'}">${stages.map((stage,index)=>`<li class="${stage.done?'complete':index===current?'current':'pending'}" ${index===current?'aria-current="step"':''}><span aria-hidden="true">${stage.done?'✓':index+1}</span>${stage.label}<small>${stage.done?(es?'Completado':'Complete'):index===current?(es?'Siguiente paso':'Next step'):(es?'Después':'Later')}</small></li>`).join('')}</ol>`;
}
export function adminProgressStages(progress:any) {
 const registered=progress.registration==='registered'||progress.registration==='restricted';
 const account=registered?'Registered':progress.registration==='not_found'?'No matching account':progress.registration==='unverified'?'Verify email':progress.registration==='unfinished'?'Finish registration':'Registration unknown';
 const stages=[{label:account,done:registered},{label:progress.saved?'App saved':'App not saved',done:progress.saved},{label:progress.published===true?'Published':progress.published===null?'Publication unknown':'Not published',done:progress.published===true}];
 return `<span class="admin-invitation-stages" aria-label="Invitation progress">${stages.map(stage=>`<span class="${stage.done?'complete':'pending'}">${stage.done?'✓ ':''}${e(stage.label)}</span>`).join('')}</span>`;
}
export function adminProgressDetail(row:any,progress:any,resumePath:string) {
 const note=progress.needsSave?'The invited account is registered. The creator still needs to save this app.':progress.registration==='not_found'?'No account was found at the invited email. Registration with a different email will not match this invitation.':progress.registration==='unknown'?'The account check could not finish. This does not mean the creator has not registered.':progress.registration==='unverified'?'An account exists at the invited email, but its email is not verified.':progress.registration==='unfinished'?'A verified sign-in account exists, but TryMyBuild account setup has not finished.':progress.registration==='restricted'?'The matching account is restricted. Review its account status before helping the creator continue.':progress.projectMissing?'This invitation was saved previously, but its linked app is no longer available.':'Account registration, saving the app, and publishing are separate steps.';
 const spanish=new URL(resumePath);spanish.searchParams.set('lang','es');
 const open=progress.lifecycle==='open'&&!progress.saved;
 return `<section class="cw-panel invitation-progress-detail"><h2>${e(progressLabel(progress))}</h2>${adminProgressStages(progress)}<p>${e(note)}</p>${progress.lifecycle!=='open'?`<p>This invitation is ${e(progress.lifecycle)}. Its registration and save history are shown separately.</p>`:''}<p><strong>Email delivery</strong> Not recorded here. Creating a preview does not send an email.</p>${open?`<label>Creator recovery link<input readonly value="${e(resumePath)}"></label><p>Returns to this app’s save step after sign-in with the invited email.</p><a class="secondary-button" href="${e(resumePath)}" target="_blank" rel="noopener noreferrer">Open next step (English) ↗</a> <a class="secondary-button" href="${e(spanish.href)}" target="_blank" rel="noopener noreferrer">Abrir siguiente paso (Español) ↗</a>`:''}${progress.projectSlug?`<a class="secondary-button" href="/admin?section=projects">Review saved app →</a>`:''}</section>`;
}
