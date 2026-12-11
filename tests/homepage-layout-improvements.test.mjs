import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('editorial cards leave the catalog and the article remains available in the footer',()=>{
 const app=read('app.js'),html=read('index.html');
 assert.doesNotMatch(app,/makerArticleCard|makerTipCard|Maker’s notebook|AI prompt tip of the day/);
 assert.match(html,/<a href="\/article">Articles<\/a>/);
});

test('homepage keeps the founder note after the apps',()=>{
 const app=read('app.js'),css=read('future-design.css');
 assert.match(app,/class="catalog-list"[\s\S]*?\$\{founderConversation\(\)\}<\/section>/);
 assert.match(app,/class="founder-identity"[\s\S]*?<strong>Christian Tumalan<\/strong>[\s\S]*?data-founder-about>Founder/);
 assert.match(app,/function founderConversation\(message = '“I built my apps with AI—but AI can’t tell me what confuses a <em>real person\.<\/em> I personally check all new apps and give them your first review\.”'/);
 assert.match(app,/class="founder-quote">\$\{message\}<\/p>/);
 assert.doesNotMatch(app,/founder-quote-(?:collapsed|expanded|ellipsis|more|less)/);
});

test('welcome illustrations are enlarged for desktop and mobile',()=>{
 const svg=read('assets/illustrations/feedback-loop.svg'),css=read('future-design.css');
 assert.match(svg,/step-one" transform="translate\(-24 -9\) scale\(1\.2\)"/);
 assert.match(svg,/step-two" transform="translate\(-59 -9\) scale\(1\.2\)"/);
 assert.match(svg,/translate\(474 19\) scale\(\.206\)/);
 assert.match(css,/\.welcome-animation-dialog img \{ width:112%/);
 assert.match(css,/\.welcome-animation-dialog img \{ width:120%/);
});

test('homepage headline has no decorative underline',()=>{
 assert.doesNotMatch(read('app.js'), /feedback-hand-underline/);
});

test('hero puts privacy in the URL prompt and omits the sample',()=>{
 const app=read('app.js');
 assert.ok(app.includes("const prompt = 'Paste your app or website URL - Share privately first.'"));
 assert.doesNotMatch(app,/feedback-sample|discovery-composer-note|conversation-sample-trigger/);
 assert.match(read('index.html'),/href="\/\?listing=settings" class="header-menu-action">Get started</);
});
