const projects = [
  { slug: "afterschooltogether", name: "AfterSchool Together", category: "Family life", icon: "A", color: "coral", summary: "Find out whether one adult can actually make every after-school trip.", purpose: "Turns a week of children's activities into the drop-offs and pickups it really requires, then checks them against your own travel times.", audience: "Parents coordinating several children's activities", stage: "New", price: "Free", url: "https://afterschool-together-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Check whether your week's drop-offs and pickups actually work", note: "Made in-house by the TryMyBuild team. This is a new listing and community evidence has not been collected yet. It works entirely in your browser: no account, no cloud sync, and no maps or live traffic — travel times are the ones you enter." },
  { slug: "stackscout", name: "StackScout", category: "Technology", icon: "S", color: "teal", summary: "Compare technology choices without drowning in technical language.", purpose: "Helps you narrow down the right tools for a project by comparing what matters most.", audience: "People choosing technology for a new idea", stage: "New", price: "Free", url: "https://stack-scout-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Choose a practical technology direction", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "gamegrid", name: "GameGrid", category: "Sports & teams", icon: "G", color: "blue", summary: "Turn scattered game details into one clear team schedule.", purpose: "Keeps practices, games, locations, and team plans together so fewer details get lost.", audience: "Coaches, players, and team organizers", stage: "New", price: "Free", url: "https://game-grid-app-xi.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Build and review a sports schedule", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "lessonlab", name: "LessonLab", category: "Teaching & learning", icon: "L", color: "gold", summary: "Build a balanced lesson around the time you actually have.", purpose: "Helps teachers shape a lesson with a clear beginning, activity, and close.", audience: "Teachers, tutors, and workshop leaders", stage: "New", price: "Free", url: "https://lesson-lab-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Create a timed lesson plan", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "cartcompare", name: "CartCompare", category: "Shopping", icon: "C", color: "coral", summary: "Compare what purchases really cost before you decide.", purpose: "Places prices and practical differences side by side for a calmer buying decision.", audience: "Anyone comparing products or shopping options", stage: "New", price: "Free", url: "https://cart-compare-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Compare the true cost of several choices", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "pocketbalance", name: "PocketBalance", category: "Money", icon: "P", color: "green", summary: "See your month clearly without building a complicated budget.", purpose: "Creates a simple snapshot of money coming in, going out, and remaining.", audience: "People who want a gentler view of monthly finances", stage: "New", price: "Free", url: "https://pocket-balance-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Create a monthly financial snapshot", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "dayframe", name: "DayFrame", category: "Personal planning", icon: "D", color: "violet", summary: "Plan a day that respects your actual time and energy.", purpose: "Turns a long task list into a realistic daily plan with room to breathe.", audience: "Busy people who want a more realistic day", stage: "New", price: "Free", url: "https://day-frame-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Shape a realistic plan for today", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "mealmap", name: "MealMap", category: "Food & home", icon: "M", color: "coral", summary: "Make a practical weeknight meal plan from what works for you.", purpose: "Reduces the daily question of what to cook by mapping meals across the week.", audience: "Households planning everyday meals", stage: "New", price: "Free", url: "https://meal-map-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Create a weeknight meal plan", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "homerhythm", name: "HomeRhythm", category: "Food & home", icon: "H", color: "gold", summary: "Keep small home-maintenance jobs from becoming big surprises.", purpose: "Organizes recurring household care into a schedule you can actually follow.", audience: "Renters and homeowners managing a household", stage: "New", price: "Free", url: "https://home-rhythm-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Build a home-maintenance rhythm", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "packlight", name: "PackLight", category: "Travel", icon: "P", color: "blue", summary: "Pack for a trip without carrying your whole closet.", purpose: "Builds a focused carry-on list around the trip, weather, and activities.", audience: "Travelers who want to pack lighter", stage: "New", price: "Free", url: "https://pack-light-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Create a practical carry-on list", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
  { slug: "briefbuilder", name: "BriefBuilder", category: "Creative work", icon: "B", color: "teal", summary: "Turn a loose idea into a brief another person can understand.", purpose: "Guides creative thoughts into a clear purpose, audience, and direction.", audience: "Creators, freelancers, and small teams", stage: "New", price: "Free", url: "https://brief-builder-app.vercel.app", linkNote: "Opens the creator's website", accessNote: "No sign-in needed to try it", outcome: "Create a focused creative brief", note: "This is a new TryMyBuild listing. Community evidence has not been collected yet." },
];

// Reset only when the server received a cache-bypass document reload.
// A normal reload has the same navigation type, but no hard-refresh marker.
if (document.documentElement.dataset.hardRefresh === 'true' &&
    performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  try {
    ['tmb-welcome-seen', 'tmb-founder-dismissed', 'tmb-conversation-dismissed'].forEach(key => localStorage.removeItem(key));
    sessionStorage.removeItem('tmb-conversation-seen');
  } catch {}
}

const creators = [
  {
    slug: "christian-tumalan",
    type: "independent",
    name: "Christian Tumalan",
    initials: "CT",
    avatar: "/assets/avatars/chris-nava-founder.jpg",
    label: "Musician · Founder of TryMyBuild",
    bio: "I am a working musician building practical tools and a more human way for independent creators to learn from the people they hope to help.",
  },
];

// The launch collection is attributed to its actual in-house studio.
creators.push({ slug: "creatorworks-studio", name: "TryMyBuild Studio", initials: "TMB",
  avatar: "/assets/avatars/chris-nava-founder.jpg",
  type: "company", verified: true, founderException: true,
  label: "In-house creator · Founded by Christian Tumalan",
  bio: "Our launch collection of practical tools, built in-house at TryMyBuild. Try something useful and tell us what worked, what confused you, and what would make it better." });

projects.forEach((project, index) => {
  project.preview = `assets/previews/${project.slug}.png`;
  project.reviewCount = 0;
  project.saveCount = 0;
  project.recentOrder = projects.length - index;
});

const productBenefits = {
  afterschooltogether: ["Turn a week of activities into actual trips", "See which trips one adult cannot make", "Leave with a daily driver plan you can share"],
  stackscout: ["Compare choices side by side", "Focus on the tradeoffs that matter", "Leave with a practical direction"],
  gamegrid: ["Keep games and practices together", "Make locations easier to find", "Give the whole team one clear schedule"],
  lessonlab: ["Plan around the time you have", "Balance the lesson from start to finish", "Leave with a timed lesson plan"],
  cartcompare: ["See options side by side", "Compare the true cost", "Make a calmer buying decision"],
  pocketbalance: ["See money in and money out", "Understand what remains this month", "Get a simple financial snapshot"],
  dayframe: ["Turn tasks into a realistic day", "Plan around your available energy", "Leave room to breathe"],
  mealmap: ["Map meals across the week", "Reduce daily dinner decisions", "Build a practical weeknight plan"],
  homerhythm: ["Organize recurring home care", "See what needs attention next", "Keep small jobs from becoming surprises"],
  packlight: ["Plan around your trip and weather", "Pack for the activities ahead", "Build a focused carry-on list"],
  briefbuilder: ["Clarify the purpose of your idea", "Name the audience it should reach", "Create a brief others can understand"],
};

projects.forEach(project => { project.benefits = productBenefits[project.slug]; });
projects.forEach(project => { project.creatorSlug = "creatorworks-studio"; });

const categoryCatalog = [
  { name: "Family life", icon: "☺", prompt: "Keep family logistics workable", color: "coral" },
  { name: "Technology", icon: "⌘", prompt: "Choose tools with more confidence", color: "teal" },
  { name: "Sports & teams", icon: "◉", prompt: "Keep the whole team in sync", color: "blue" },
  { name: "Teaching & learning", icon: "✎", prompt: "Make learning easier to shape", color: "gold" },
  { name: "Shopping", icon: "◇", prompt: "Make a clearer buying decision", color: "coral" },
  { name: "Money", icon: "$", prompt: "Understand where things stand", color: "green" },
  { name: "Personal planning", icon: "✓", prompt: "Make room for what matters", color: "violet" },
  { name: "Food & home", icon: "⌂", prompt: "Make everyday home life lighter", color: "gold" },
  { name: "Travel", icon: "↗", prompt: "Prepare without overthinking", color: "blue" },
  { name: "Creative work", icon: "✦", prompt: "Give an idea a clearer shape", color: "teal" },
  { name: "AI & automation", icon: "✦", prompt: "Automate useful work", color: "violet" },
  { name: "Business & operations", icon: "◇", prompt: "Run everyday work more clearly", color: "blue" },
  { name: "Developer tools", icon: "⌘", prompt: "Build and maintain software", color: "teal" },
  { name: "Design", icon: "✦", prompt: "Shape clearer experiences", color: "coral" },
  { name: "Communication", icon: "◇", prompt: "Help people communicate", color: "blue" },
  { name: "Data & analytics", icon: "⌘", prompt: "Understand data and decisions", color: "violet" },
  { name: "Customer support", icon: "☺", prompt: "Help customers move forward", color: "green" },
  { name: "Health & wellness", icon: "☺", prompt: "Support healthier routines", color: "green" },
  { name: "Marketing & sales", icon: "↗", prompt: "Reach and serve customers", color: "coral" },
  { name: "Music & audio", icon: "✦", prompt: "Create and work with sound", color: "violet" },
  { name: "Productivity", icon: "✓", prompt: "Make work easier to finish", color: "teal" },
  { name: "Social & community", icon: "☺", prompt: "Bring people together", color: "gold" },
  { name: "Security & privacy", icon: "◇", prompt: "Protect people and their work", color: "blue" },
  { name: "HR & recruiting", icon: "☺", prompt: "Support people at work", color: "coral" },
  { name: "Legal", icon: "◇", prompt: "Make legal work easier to navigate", color: "blue" },
  { name: "Real estate", icon: "⌂", prompt: "Support property decisions", color: "green" },
  { name: "Events", icon: "✓", prompt: "Plan and run gatherings", color: "gold" },
  { name: "Gaming", icon: "◉", prompt: "Create and enjoy games", color: "violet" },
  { name: "Media & entertainment", icon: "✦", prompt: "Create and discover media", color: "coral" },
  { name: "Science & research", icon: "⌘", prompt: "Explore and explain evidence", color: "teal" },
  { name: "Sustainability", icon: "⌂", prompt: "Make lower-impact choices", color: "green" },
  { name: "Accessibility", icon: "☺", prompt: "Make experiences work for more people", color: "blue" },
  { name: "Utilities", icon: "⌘", prompt: "Solve a focused practical task", color: "teal" },
];

const primaryCategoryNames = categoryCatalog.slice(0, 10).map(category => category.name);
const categoryAliases = new Map([
  ['artificial intelligence', 'AI & automation'], ['ai', 'AI & automation'], ['automation', 'AI & automation'],
  ['business', 'Business & operations'], ['operations', 'Business & operations'],
  ['developer', 'Developer tools'], ['development', 'Developer tools'], ['software development', 'Developer tools'],
  ['education', 'Teaching & learning'], ['learning', 'Teaching & learning'],
  ['finance', 'Money'], ['financial', 'Money'], ['personal finance', 'Money'],
  ['food', 'Food & home'], ['home', 'Food & home'], ['health', 'Health & wellness'],
  ['marketing', 'Marketing & sales'], ['sales', 'Marketing & sales'],
  ['music', 'Music & audio'], ['audio', 'Music & audio'], ['community', 'Social & community'],
  ['sports', 'Sports & teams'], ['creative', 'Creative work'], ['planning', 'Personal planning'],
]);
const blockedCategoryWords = /(?:^|\s)(?:admin|administrator|all tools|everything|uncategorized|none|null)(?:\s|$)/i;

function normalizeCategory(value) {
  const clean = String(value || '').normalize('NFKC').replace(/\s+/g, ' ').trim().slice(0, 48);
  if (clean.length < 2 || blockedCategoryWords.test(clean) || !/^[\p{L}\p{N}][\p{L}\p{N} &'’+/.:-]*$/u.test(clean)) return '';
  const alias = categoryAliases.get(clean.toLocaleLowerCase());
  if (alias) return alias;
  const known = categoryCatalog.find(category => category.name.toLocaleLowerCase() === clean.toLocaleLowerCase());
  return known?.name || clean.replace(/\b\p{L}/gu, letter => letter.toLocaleUpperCase());
}

function categoriesMatch(left, right) {
  const normalizedLeft = normalizeCategory(left);
  const normalizedRight = normalizeCategory(right);
  return !!normalizedLeft && normalizedLeft === normalizedRight;
}

function categoryDefinition(name) {
  const normalized = normalizeCategory(name) || String(name || '').trim();
  return categoryCatalog.find(category => category.name === normalized) || { name: normalized, icon: '◇', prompt: `Explore ${normalized.toLocaleLowerCase()}`, color: 'teal' };
}

function publishedCategories() {
  const counts = new Map();
  projects.forEach(project => {
    const name = normalizeCategory(project.category);
    if (name) counts.set(name, (counts.get(name) || 0) + 1);
  });
  return [...counts].map(([name, count]) => ({ ...categoryDefinition(name), count }))
    .sort((a, b) => (categoryCatalog.findIndex(c => c.name === a.name) + 1 || 999) - (categoryCatalog.findIndex(c => c.name === b.name) + 1 || 999) || a.name.localeCompare(b.name));
}

function readLocalValue(key, fallback = '') { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } }
function readLocalArray(key) { try { const value=JSON.parse(readLocalValue(key,'[]')); return Array.isArray(value)?value:[]; } catch { return []; } }
function readGuestPersonalization() { try { return localStorage.getItem('trymybuild-guest-personalization') !== 'off'; } catch { return false; } }
const storedCategoryClicks = (()=>{try{const value=JSON.parse(localStorage.getItem('trymybuild-category-clicks-v1')||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}})();
const rankedStoredCategories = Object.entries(storedCategoryClicks).sort((a,b)=>b[1]-a[1]).map(([name])=>name);
const state = {
  route: new URLSearchParams(location.search).has('listing') || new URLSearchParams(location.search).get('after') === 'dashboard' ? "share" : new URLSearchParams(location.search).has('account') ? "account" : "discover",
  session: null,
  selected: null,
  category: (() => { const value = new URLSearchParams(location.search).get("category"); return value ? normalizeCategory(value) || "All" : "All"; })(),
  sort: "recent",
  price: "all",
  creatorType: "all",
  verifiedOnly: false,
  filterOpen: false,
  query: "",
  saved: new Set(readLocalArray("creatorworks-saved")),
  interests: new Set(readGuestPersonalization()?rankedStoredCategories:[]),
  personalization: readGuestPersonalization(),
  preferencesHydrated: false,
  communityPosts: window.CW_SERVER ? [] : readLocalArray("creatorworks-community-posts"),
  dailyComments: [],
  discussionCategory: "",
  discussionError: "",
  discussionExpanded: false,
  profileSlug: null,
  creatorStep: 0,
  creator: { url: "", stage: "Someone can try it", audience: "", benefit: "", participant: "" },
};

// On the server the database is authoritative: the built-in list is NOT shown as a fallback. It stays
// only for the offline/no-server prototype. 'loading' until /api/catalog answers; 'error' shows a retry.
let catalogState = window.CW_SERVER ? 'loading' : 'ready';
let discussionRequest=0;
let guestTesterPreviewPromise;
const app = document.querySelector("#app");
const nav = document.querySelector(".site-nav");
const menu = document.querySelector(".menu-toggle");
document.addEventListener('toggle',event=>{if(event.target.matches?.('.catalog-filter-menu')&&event.target.isConnected)state.filterOpen=event.target.open;},true);
let detailReturnFocus = null;
let detailProjectHistory = [];
let detailScrollY = 0;
const esc = value => String(value ?? "").replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
// Navigation must be validated as well as HTML-escaped.
function safeProjectUrl(value) {
  try {
    if(!String(value || '').trim())return '#';
    const url = new URL(String(value), location.origin + '/');
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '#';
  } catch { return '#'; }
}

function creatorFor(project) {
  return creators.find(creator => creator.slug === project.creatorSlug) || creators[0];
}

function creatorMatchesFilters(creator, creatorType = 'all', verifiedOnly = false) {
  const type = creator?.type === 'company' ? 'company' : 'independent';
  return (creatorType === 'all' || type === creatorType)
    && (!verifiedOnly || ((type === 'independent' || creator?.founderException === true) && creator?.verified === true));
}

function experienceCount(project) {
  return state.communityPosts.filter(post => post.projectSlug === project.slug).length;
}

function avatar(creator, className = "") {
  return `<span class="person-avatar ${esc(creator.color || "")} ${className}" aria-hidden="true">${creator.avatar ? `<img src="${esc(creator.avatar)}" alt="" />` : esc(creator.initials)}</span>`;
}

const studioVerification = 'Founder exception—not earned through feedback. Founder-confirmed: Christian Tumalan confirmed control of TryMyBuild Studio and its 11 listed projects on September 4, 2026. This is not independent verification or a guarantee of product quality.';

function creatorVerificationBadge(creator) {
  const verified = creator.verified === true || (!window.CW_SERVER && creator.slug === 'creatorworks-studio');
  const note = creator.slug === 'creatorworks-studio' ? studioVerification : 'Qualifying contribution and app ownership confirmed. Not a product-quality guarantee.';
  return verified ? `<span class="creator-verified" title="${esc(note)}">✓ Verified</span>` : '';
}

function creatorLink(project, compact = false, showVerification = true, byline = false) {
  const creator = creatorFor(project);
  if (byline) return `<button type="button" class="creator-byline" data-profile="${esc(creator.slug)}">${avatar(creator,'byline-avatar')}<span>by ${esc(creator.name)}${showVerification ? creatorVerificationBadge(creator) : ''}</span></button>`;
  return `<button class="creator-link ${compact ? "is-compact" : ""}" data-profile="${esc(creator.slug)}">${avatar(creator)}<span><strong>${esc(creator.name)}</strong>${showVerification ? creatorVerificationBadge(creator) : ''}<small>${esc(creator.label)}</small></span></button>`;
}

function projectDestination(url) {
  try {
    const parsed = new URL(String(url || ''), window.location.origin);
    return parsed.href;
  } catch {
    return String(url || 'Destination unavailable');
  }
}

function categoryIcon(category) {
  const paths = {
    "Family life": '<circle cx="8.5" cy="7" r="3"/><path d="M3 20v-1.4a5.5 5.5 0 0 1 11 0V20"/><circle cx="17.5" cy="11" r="2.2"/><path d="M14.9 20v-1a3.2 3.2 0 0 1 6.4 0v1"/>',
    "Technology": '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
    "Sports & teams": '<circle cx="12" cy="12" r="9"/><path d="M12 3c2.3 2.2 3.5 5.2 3.5 9S14.3 18.8 12 21M3.5 9h17M3.5 15h17"/>',
    "Teaching & learning": '<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H12v17H7.5A3.5 3.5 0 0 0 4 22V5.5ZM20 5.5A3.5 3.5 0 0 0 16.5 2H12v17h4.5A3.5 3.5 0 0 1 20 22V5.5Z"/>',
    "Shopping": '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.6 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6"/>',
    "Money": '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h5M7 10h5M7 14h3"/>',
    "Personal planning": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5 2 2 4-4"/>',
    "Food & home": '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3V11Z"/>',
    "Travel": '<path d="m22 2-7 20-4-9-9-4 20-7Z"/>',
    "Creative work": '<path d="m12 3 1.7 4.6L18 9.3 13.7 11 12 16l-1.7-5L6 9.3l4.3-1.7L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[category] || paths.Technology}</svg>`;
}

function productCard(product, compact = false) {
  const saved = state.saved.has(product.slug);
  return `<article class="product-card ${compact ? "compact" : ""}">
    <button class="save-button ${saved ? "is-saved" : ""}" data-save="${esc(product.slug)}" aria-label="${saved ? "Remove" : "Save"} ${esc(product.name)}">${saved ? "♥" : "♡"}</button>
    <button class="product-card-main" data-product="${esc(product.slug)}">
      <span class="product-preview"><img src="${esc(product.preview)}" alt="Preview of the ${esc(product.name)} website" loading="lazy" /></span>
      <span class="product-icon ${esc(product.color)}">${categoryIcon(product.category)}</span>
      <span class="product-meta"><span>${esc(product.category)}</span><span>${esc(product.stage)}</span></span>
      <strong>${esc(product.name)}</strong>
      <p>${esc(product.summary)}</p>
      <span class="product-outcome">You can: ${esc(product.outcome)}</span>
    </button>
    <div class="product-card-creator">${creatorLink(product, true)}</div>
    <div class="product-card-foot"><span>${esc(product.price)}</span><button data-product="${esc(product.slug)}">See how it helps <span>→</span></button><button type="button" class="secondary-button" data-share-product="${esc(product.slug)}" aria-label="Share ${esc(product.name)}">Share</button><span class="card-share-status" data-share-status role="status" aria-live="polite"></span></div>
  </article>`;
}

function catalogStatusPanel() {
  if (catalogState === 'loading') return `<div class="home-catalog-status" role="status"><p>Loading apps…</p></div>`;
  return `<div class="home-catalog-status" role="status"><p>Apps are temporarily unavailable.</p><button class="text-button" data-catalog-retry>Try again</button></div>`;
}
// Calendar dates keep a tip stable throughout the visitor's local day.
const creatorTips = [
  "The cheapest time to catch a flawed idea is before you build it. The most expensive is after you’ve built a system to prove it doesn’t work.",
  "Before adding another feature, watch someone try the one you already built. Their hesitation can show you what to improve next.",
  "Describe your project through the problem it solves. Give someone a clear reason to try it in one short sentence.",
  "Ask testers what they tried, where they got stuck, and what they expected. Specific questions make feedback easier to act on.",
  "Give your first visitor one useful thing to do. A clear first step makes a new project easier to explore.",
  "Test your shared link while signed out. Your first impression starts with what a new visitor can actually open.",
  "Choose one assumption to test today. A small experiment can teach you more than another week of polishing."
];
function dailyCreatorTip(now = new Date()) {
  const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const elapsed = Math.max(0, Math.floor((day - Date.UTC(2026, 8, 7)) / 86400000));
  const dayKey=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const person=state.session?.user,initials=(person?.displayName||'You').split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase();
  const identity=person?avatar({avatar:person.avatar,initials},'small'):avatar({initials:'?'},'small');
  const draft=readLocalValue('trymybuild-daily-comment');
  return `<section class="community-maker-question" aria-labelledby="community-maker-question-title"><p class="eyebrow" id="community-maker-question-title">Question for makers</p><blockquote>${esc(creatorTips[elapsed % creatorTips.length])}</blockquote><p>Has this happened to you?</p><form data-daily-discussion data-day="${dayKey}"><div class="daily-comment-compose"><div class="daily-comment-author">${identity}<span>${person?esc(person.displayName||'Your response'):'Your response'}</span></div><label><span class="visually-hidden">Your response</span><textarea name="message" rows="3" placeholder="Share your perspective…" aria-describedby="daily-comment-guidance">${esc(draft)}</textarea></label><div class="daily-comment-actions"><button type="submit" aria-label="Post response">Post</button></div></div><p id="daily-comment-guidance" class="comment-conduct"><strong>Be thoughtful. Be respectful.</strong> Discuss ideas, not people. No insults or abusive wording. <a href="/community-guidelines">Guidelines</a></p><p data-daily-status role="status"></p></form><div class="daily-comment-list">${state.dailyComments.map(dailyCommentCard).join('')}</div></section>`;
}
function projectSaveCount(project) {
  const count = Number(project?.saveCount);
  return Number.isFinite(count) && count > 0 ? count : 0;
}
function compareCatalogProjects(a, b, sort = state.sort) {
  const newestFirst = (b.recentOrder || 0) - (a.recentOrder || 0);
  if (sort === "saved") return projectSaveCount(b) - projectSaveCount(a) || newestFirst;
  if (sort === "reviewed") return experienceCount(b) - experienceCount(a) || newestFirst;
  return newestFirst;
}
function catalogSortLabel(sort = state.sort) {
  if (sort === "saved") return "Most saved first.";
  if (sort === "reviewed") return "Most reviewed first.";
  return "Newest listings first.";
}
let homeView = 'find';
function homeViewTabs(active) {
  return `<div class="home-view-tabs" role="tablist" aria-label="What would you like to do?">${[['find','Explore apps'],['test','Get feedback']].map(([key,label])=>`<button type="button" role="tab" id="home-tab-${key}" data-home-view="${key}" aria-controls="home-panel" aria-selected="${active===key}" tabindex="${active===key?'0':'-1'}">${label}</button>`).join('')}</div>`;
}
function selectHomeView(view) {
  const previous=homeView;
  homeView = view === 'test' ? 'test' : 'find';
  state.entryMode = homeView === 'test' ? 'list' : 'search';
  state.route = 'discover'; render();
  if(previous!==homeView&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const marker=document.querySelector('.home-view-tabs');marker?.classList.add(homeView==='test'?'slide-to-test':'slide-to-find');
    document.getElementById('home-panel')?.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:250,easing:'ease-out'});
  }
  const tab = document.getElementById('home-tab-'+homeView);
  tab?.focus({preventScroll:true});
}
function homeHowItWorks() {
  return `<section class="home-how" aria-labelledby="home-how-title"><p class="eyebrow">How it works</p><h2 id="home-how-title">Small contributions. Better projects.</h2><ol><li><span>1</span><div><h3>Share your project</h3><p>Bring what you’re building and explain what someone should try.</p><button class="text-button" data-route="share">Share my app →</button></div></li><li><span>2</span><div><h3>Try someone else’s</h3><p>Explore a project. Share what worked, what confused you, or what could improve.</p><button class="text-button" data-home-view="find">Find an app →</button></div></li><li><span>3</span><div><h3>Learn and improve together</h3><p>Keep the conversation going and turn honest feedback into your next improvement.</p><a href="/dashboard/messages">Your conversations →</a></div></li></ol></section>`;
}
function catalogSearchWords(value) {
  const filler = new Set('i me my we our you your have has a an the with for to of in on is it that this need want looking find app apps tool tools help problem can do something please'.split(' '));
  return [...new Set(String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g) || [])].filter(word => !filler.has(word));
}
function catalogWordsClose(a,b) {
  if(a===b)return true;
  if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1)return false;
  if(a.length===b.length){
    const differences=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])differences.push(i);
    return differences.length===1 || (differences.length===2 && differences[1]===differences[0]+1 && a[differences[0]]===b[differences[1]] && a[differences[1]]===b[differences[0]]);
  }
  const shorter=a.length<b.length?a:b,longer=a.length<b.length?b:a;
  let i=0,j=0;while(i<shorter.length&&j<longer.length){if(shorter[i]===longer[j])i++;j++;if(j-i>1)return false;}return true;
}
function rankCatalogSearch(candidates,query) {
  const terms=catalogSearchWords(query);
  if(!query.trim())return {items:[...candidates].sort(compareCatalogProjects),suggestions:false};
  const ranked=candidates.map(product=>{
    const title=catalogSearchWords(product.name);
    const words=catalogSearchWords([product.name,product.category,product.summary,product.purpose,product.audience].filter(Boolean).join(' '));
    const score=terms.reduce((total,term)=>total+(title.includes(term)?6:words.includes(term)?3:words.some(word=>catalogWordsClose(term,word))?1:0),0);
    return {product,score};
  }).sort((a,b)=>b.score-a.score||compareCatalogProjects(a.product,b.product));
  const relevant=ranked.filter(result=>result.score>0);
  return {items:(relevant.length?relevant:ranked.slice(0,6)).map(result=>result.product),suggestions:!relevant.length};
}
// The launch hero accepts app links only; catalog search remains available internally.
function homepageAppUrl(value) {
  const raw = String(value || '').trim();
  if (!raw || /\s/.test(raw)) return '';
  const candidate = /^https?:\/\//i.test(raw) ? raw : /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#].*)?$/i.test(raw) ? 'https://' + raw : '';
  if (!candidate) return '';
  try { const url = new URL(candidate); return url.hostname.includes('.') && !url.username && !url.password ? url.href : ''; } catch { return ''; }
}
function homepageEntryIntent(value) {
  const url = homepageAppUrl(value);
  return { url, label: 'Get feedback on my app' };
}
function updateHomepageEntry(form) {
  const value = form.querySelector('[data-app-link-entry]').value;
  const intent = homepageEntryIntent(value);
  state.entryUrl = value;
  form.querySelector('[data-entry-submit-label]').textContent = intent.label;
  form.querySelector('[data-entry-status]').textContent = '';
  return intent;
}
function discoveryHero(listing = false) {
  const value = state.entryUrl || '';
  const intent = homepageEntryIntent(value);
  const prompt = 'Paste your app or website URL';
  const publishedSlug = listing && typeof listingDraft !== 'undefined' && listingDraft.serverStatus === 'published' ? listingDraft.serverSlug : '';
  const catalogAction = publishedSlug
    ? `<a class="secondary-button listing-catalog-return" href="/?catalog=${encodeURIComponent(publishedSlug)}">View my app in the catalog <span aria-hidden="true">→</span></a>`
    : '<button type="button" class="secondary-button listing-catalog-return" data-entry-mode="search">View app catalog <span aria-hidden="true">→</span></button>';
  return `<header class="discovery-hero discovery-hero-minimal discovery-hero-action${listing ? ' listing-entry-header' : ''}" aria-label="Share your app">
    <div class="discovery-hero-copy">
      ${listing ? '' : `<div class="discovery-title-row"><div class="discovery-title-copy"><h1 class="discovery-promise"><span>Stop guessing. Get <em>human feedback<svg class="feedback-hand-underline" viewBox="0 0 420 16" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M3 10C42 5 72 9 111 7S181 9 218 6S288 7 321 5S383 5 417 2L411 5C377 9 351 7 320 10S252 9 218 11S146 10 111 12S41 10 3 13Z" /></svg></em> on your early-stage app.</span></h1><p class="discovery-instrument-copy">Type your app's URL to start exchanging reviews with another creator: they try your app, and you try theirs. <span class="discovery-intro-ending">It's completely free.</span></p></div></div>`}
      ${listing ? '' : feedbackConversationExample()}
      ${listing ? catalogAction : `<form class="discovery-entry" data-discovery-entry>
        <label class="visually-hidden" for="discovery-input">${prompt}</label>
        <div class="discovery-entry-row"><div class="discovery-entry-field"><input id="discovery-input" data-app-link-entry value="${esc(value)}" type="text" maxlength="2048" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${prompt}" /><span class="entry-placeholder" aria-hidden="true"><span class="entry-placeholder-track">${prompt}</span></span></div><div class="discovery-composer-toolbar"><span class="discovery-composer-note">Share privately first.</span><button type="submit" class="primary-button" data-entry-submit><span data-entry-submit-label>${intent.label}</span><span aria-hidden="true">→</span></button></div></div>
        <p class="discovery-entry-status" data-entry-status role="status"></p>
      </form>${state.listingInProgress ? '<button type="button" class="text-button entry-resume" data-entry-mode="list">Continue your draft →</button>' : ''}`}
    </div>
    ${listing ? '' : founderConversation()}
  </header>`;
}
function feedbackConversationExample() {
  return `<section id="feedback-sample" class="sample-conversation" aria-label="Illustrative feedback conversation" hidden><header class="sample-project-header"><div class="sample-project-icon sample-project-domain" aria-hidden="true">yourURL.com</div><div><h3>Your app, getting better 😊</h3></div><span class="sample-example-badge">Illustrative example</span></header><div class="sample-conversation-body"><div class="sample-message sample-message-creator"><img class="sample-avatar" src="/assets/avatars/example-maker-selfie.jpg" alt="Illustrative creator portrait" width="192" height="192" loading="lazy"><div class="sample-bubble"><span class="sample-label">You <span>· Creator</span></span><p>“I added a save feature. Was it easy to use?”</p></div></div><div class="sample-message sample-message-tester"><img class="sample-avatar" src="/assets/avatars/example-visitor-selfie.jpg" alt="Illustrative tester portrait" width="192" height="192" loading="lazy"><div class="sample-bubble"><span class="sample-label">Your tester <span>· First impression</span></span><p>“Saving was easy. I just couldn’t find my work afterward.”</p></div></div><div class="sample-message sample-message-creator"><img class="sample-avatar" src="/assets/avatars/example-maker-selfie.jpg" alt="Illustrative creator portrait" width="192" height="192" loading="lazy"><div class="sample-bubble"><span class="sample-label">You <span>· Creator</span></span><p>“Oh, I hadn’t thought of that. I’ll make it easier to find.”</p></div></div></div></section>`;
}
function displayPreference(key) {
  try { return localStorage.getItem(key) === 'true'; } catch { return false; }
}
function rememberDisplayDismissal(key) {
  try { localStorage.setItem(key, 'true'); } catch {}
}
function founderConversation(message = '“I built my apps with AI—but AI can’t tell me what confuses a <em>real person.</em> I personally check all new apps and give them your first review.”', storageKey = 'tmb-founder-dismissed', extraClass = '') {
  if (displayPreference(storageKey)) return '';
  return `<section class="founder-conversation founder-banner ${esc(extraClass)}" aria-label="A note from Christian Tumalan"><div class="founder-identity"><img class="founder-conversation-avatar" src="/assets/avatars/chris-nava-founder.jpg" alt="Christian Tumalan" width="48" height="48"><span class="founder-conversation-name"><strong>Christian Tumalan</strong><button type="button" class="founder-about-link" data-founder-about>Founder</button></span></div><div class="founder-conversation-messages"><div class="founder-speech"><p class="founder-quote">${message}</p><button type="button" class="founder-banner-close" data-close-founder-quote="${esc(storageKey)}" aria-label="Close founder quote">×</button></div></div></section>`;
}
function catalogCategoryNavigation() {
  const categories=publishedCategories(),preferred=['Family life','Technology','Food & home','Personal planning','Creative work'];
  const visible=preferred.map(name=>categories.find(item=>item.name===name)).filter(Boolean);
  const wide=categories.filter(category=>!preferred.includes(category.name));
  const button=(category,slot='primary')=>`<button type="button" data-category-slot="${slot}" data-category-filter="${esc(category.name)}" aria-pressed="${state.category===category.name}">${categoryIcon(category.name)}<span>${esc(category.name==='Personal planning'?'Productivity':category.name)}</span></button>`;
  const menu=categories.map(category=>button(category,preferred.includes(category.name)?'responsive-overflow':'overflow'));
  return `<nav class="discovery-categories" aria-label="Browse apps by category"><span class="all-apps-guide"><span class="catalog-first-apps-sticker" id="catalog-first-apps-sticker"><span>Explore the first apps</span><svg class="catalog-first-apps-arrow" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2v23"/><path d="m5 18 7 7 7-7"/></svg></span><button type="button" data-category-filter="All" aria-describedby="catalog-first-apps-sticker" aria-pressed="${state.category==='All'}">All apps</button></span>${visible.map(category=>button(category)).join('')}${wide.map(category=>button(category,'wide')).join('')}<details><summary>More categories</summary><div>${menu.join('')}</div></details></nav>`;
}
function discover(communityFocused = false) {
  // Never fall back to the built-in catalog on the server; show loading/unavailable instead.
  const activeView = communityFocused ? 'test' : homeView;
  if (activeView === 'test') return `<section class="page-shell discover-page future-discover listing-in-place">${discoveryHero(true)}<div id="home-panel" class="listing-entry-panel" aria-label="Share your app">${listingJourney()}</div></section>`;
  if (window.CW_SERVER && catalogState !== 'ready') return `<section class="page-shell discover-page future-discover">${discoveryHero()}<div id="home-panel" tabindex="-1">${catalogStatusPanel()}</div></section>`;
  const candidates = projects.filter(product => {
    const categoryMatch = state.category === "All" || categoriesMatch(product.category, state.category);
    const kind = CWPricing.kind(product.price);
    const priceMatch = state.price === 'all' || state.price === kind;
    const creatorMatch = creatorMatchesFilters(creatorFor(product), state.creatorType, state.verifiedOnly);
    return categoryMatch && priceMatch && creatorMatch;
  });
  const query = state.entryMode === 'search' ? state.query : '';
  const searchResults=rankCatalogSearch(candidates,query);
  const filtered=searchResults.items;
  const resultsHeading=query.trim()||state.category!=='All'?`<div class="results-heading"><div><div class="catalog-title-line"><h2>${query.trim()?'Closest matches':esc(state.category)}</h2></div><span>${query.trim()&&!searchResults.suggestions?'Most relevant first.':catalogSortLabel()}</span></div></div>`:'';
  return `<section class="page-shell discover-page future-discover">
    ${discoveryHero()}<div id="home-panel" tabindex="-1" aria-label="Discover apps">
    <div class="catalog-results">${resultsHeading}${catalogCategoryNavigation()}${query.trim()?`<p class="search-guidance">${searchResults.suggestions?'Try describing a specific task. Here are some apps to explore within your filters.':'Explore these apps, or tell creators what you still need.'} <button class="text-button" data-wish-focus>Submit a wish</button></p>`:''}<div class="catalog-list">${filtered.length ? `${filtered.map(product => catalogRow(product)).join("")}${query.trim()?'':`<button type="button" class="catalog-wish-card" data-wish-focus aria-label="Submit a wish"><span class="catalog-wish-kicker"><span aria-hidden="true">✦</span> The next idea</span><span class="catalog-wish-orbit" aria-hidden="true"><span>+</span></span><span class="catalog-wish-copy"><strong>Missing an app?<br>Start the idea.</strong><span class="catalog-wish-description">Tell creators what would make your day easier.</span><span class="catalog-wish-action">Submit a wish <b aria-hidden="true">→</b></span></span></button>`}` : `<div class="empty-state"><h2>${query.trim()?'Explore more possibilities':'More apps are on the way'}</h2><p>${state.verifiedOnly?'No verified creators match these filters. TryMyBuild Studio holds a disclosed founder exception.':'There are no published apps within these filters yet. Broaden your filters or share what you need.'}</p><button class="secondary-button" data-clear-search>Browse all apps</button><button class="primary-button" data-wish-focus>Submit a wish</button></div>`}</div></div>
  </div></section>`;
}

function discussionDraftKey(category = state.category) {
  return 'trymybuild-category-comment:' + encodeURIComponent(category);
}
function discussionDraft(category = state.category) {
  try { return localStorage.getItem(discussionDraftKey(category)) || ''; } catch { return ''; }
}
function saveDiscussionDraft(category, value) {
  try { localStorage.setItem(discussionDraftKey(category), value); return true; } catch { return false; }
}
function communityRail() {
  if (state.category === 'All') return '';
  const category=state.category, draft=discussionDraft();
  const now=new Date(),day=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  const comments=state.discussionCategory===category?state.dailyComments:[];
  const posts=state.communityPosts.filter(post=>projects.some(project=>project.slug===post.projectSlug&&categoriesMatch(project.category,category)));
  return `<section id="category-community" class="category-community" aria-labelledby="category-community-title">
    <header><h2 id="category-community-title">Conversations about ${esc(category.toLowerCase())}</h2><p>See what people tried, what helped, and what they’re still looking for.</p></header>
    <div class="category-conversations">${comments.length||posts.length?[...comments.map(dailyCommentCard),...posts.map(post=>experienceCard(post,true))].slice(0,state.discussionExpanded?Infinity:3).join(''):'<p class="category-community-empty">No conversations yet. What would make this part of your life easier?</p>'}</div>
    ${comments.length+posts.length>3?`<button class="text-button" data-more-conversations>${state.discussionExpanded?'Show fewer conversations':'See more conversations'}</button>`:''}
    ${state.discussionError?`<p role="status">${esc(state.discussionError)} <button class="text-button" data-retry-discussion>Try again</button></p>`:''}
    <form data-daily-discussion data-discussion-category="${esc(category)}" data-day="${day}">
      <div class="daily-comment-compose"><label for="category-comment">Share your experience or ask a question</label><textarea id="category-comment" name="message" rows="3" placeholder="What has helped you, or what are you looking for?" aria-describedby="daily-comment-guidance">${esc(draft)}</textarea>
      <div class="daily-comment-actions"><button type="submit">${state.session?.authenticated?'Post comment':'Sign up to post'}</button></div></div>
      <p class="comment-conduct">${state.session?.authenticated?'Your comment will appear after moderation review.':'Write first. Your draft stays private in this browser. Create an account or sign in, then return here to post. Comments appear after moderation review.'}</p>
      <p id="daily-comment-guidance" class="comment-conduct"><strong>Be thoughtful. Be respectful.</strong> Discuss ideas, not people. <a href="/community-guidelines">Guidelines</a></p><p data-daily-status role="status"></p>
    </form>
  </section>`;
}

function projectFirstStep(product) {
  return projectPresentation[product.slug]?.[4] || 'Try one feature and share what worked or what got in your way.';
}
function homeCommunity() {
  const candidates = [...projects].sort((a,b) => Number(creatorFor(a).type === 'company') - Number(creatorFor(b).type === 'company')).slice(0,2);
  return `<section class="home-community" id="home-community" tabindex="-1" aria-labelledby="home-community-title"><p class="eyebrow">Community</p><div class="home-community-heading"><div><h2 id="home-community-title">Help a creator move forward</h2><p>A few minutes of your time can make the next version better.</p></div><a href="/dashboard/community#credit-rules">How participation works →</a></div><div class="home-community-grid">${candidates.length ? candidates.map(p=>`<article class="home-community-card">${creatorLink(p,true)}<h3>${esc(p.name)}</h3><p class="community-step-label">A first step to try</p><p>${esc(projectFirstStep(p))}</p><button class="text-button" data-product="${esc(p.slug)}">Try &amp; give feedback →</button></article>`).join('') : '<div class="home-community-empty"><h3>Bring the first conversation.</h3><p>Share a project you’re working on and invite people to try it.</p><button class="secondary-button" data-route="share">Share my app</button></div>'}</div><p class="home-community-note">Try a first task, then share what worked, what confused you, or what could improve.</p></section>`;
}
const openedCatalogApps = new Set();
function catalogRow(product) {
  const firsthand = product.communityReviewCount || 0;
  const impressions = product.firstImpressionCount || 0;
  return `<article class="catalog-row future-card" data-catalog-project="${esc(product.slug)}" tabindex="-1">
    <div class="row-media"><button class="row-preview" data-product="${esc(product.slug)}" aria-label="View ${esc(product.name)} details"><img src="${esc(product.preview)}" alt="Preview of the ${esc(product.name)} website" loading="lazy" /></button></div>
    <div class="future-card-heading"><div class="future-card-copy"><p class="future-card-summary">${esc(product.summary)}</p><button class="row-title" data-product="${esc(product.slug)}">${esc(product.name)}</button><div class="future-card-creator"><span>By</span>${creatorLink(product, true)}</div><div class="future-card-meta"><span class="future-card-category">${esc(product.category)}</span><span class="price-badge">${esc(product.price)}</span></div></div></div>
    <div class="future-card-foot"><a class="card-feedback-counts conversation-flow-count" href="/projects/${esc(encodeURIComponent(product.slug))}#feedback"><span>${esc(firsthand)} firsthand ${firsthand === 1 ? 'review' : 'reviews'}</span> ${impressions ? `<span>· ${esc(impressions)} first ${impressions === 1 ? 'impression' : 'impressions'}</span>` : ''}</a><div class="card-try-actions"><button type="button" class="primary-button" data-product="${esc(product.slug)}" aria-label="Explore ${esc(product.name)}">Explore app</button></div></div>
  </article>`;
}

const projectPresentation = {
  "afterschooltogether": [
    "A calmer school week",
    "Can one adult make every pickup?",
    "Check your children’s activities against the trips and travel times you enter.",
    "Spot overlapping trips before you’re trying to be in two places at once.",
    "Add a day of activities and review the pickup plan."
  ],
  "stackscout": [
    "Make sense of your options",
    "Compare tools. Choose your next step.",
    "Choose less. Ship sooner.",
    "Understand the tradeoffs without getting lost in technical language.",
    "Compare a few options for something you want to build."
  ],
  "gamegrid": [
    "Everyone on the same page",
    "Bring your team’s schedule together.",
    "Organize games, practices, times, and locations.",
    "Keep team details in one place instead of scattered messages.",
    "Add your team’s next practice and game."
  ],
  "lessonlab": [
    "More room to teach",
    "Plan a lesson that fits your time.",
    "Arrange lesson activities into a timed plan.",
    "See how the lesson fits together before you start teaching.",
    "Plan one lesson with an opening, activity, and close."
  ],
  "cartcompare": [
    "A clearer buying decision",
    "Compare purchases. See the real cost.",
    "Compare prices and practical differences between purchases.",
    "Make a decision with the important details side by side.",
    "Add two options you’re considering and compare them."
  ],
  "pocketbalance": [
    "A clearer month ahead",
    "See what comes in. Know what’s left.",
    "Organize monthly income and expenses into a simple snapshot.",
    "See where your money goes without building a complicated spreadsheet.",
    "Enter example income and expenses to explore a month."
  ],
  "dayframe": [
    "A little room to breathe",
    "Make a plan your day can actually hold.",
    "Arrange tasks into a daily plan around your available time.",
    "Notice an overloaded day before you commit to everything.",
    "Add a few tasks and shape a plan for today."
  ],
  "mealmap": [
    "Less “what’s for dinner?”",
    "Plan your dinners. See what they’ll cost.",
    "Organize your dinners and estimate their cost.",
    "Make fewer last-minute dinner decisions and keep your budget in sight.",
    "Add a few meals and see how your plan adds up."
  ],
  "homerhythm": [
    "Stay ahead of the little jobs",
    "Give home maintenance a place in your week.",
    "Organize recurring household tasks into a schedule.",
    "Keep track of routine care without relying on memory.",
    "Add a few maintenance jobs you want to remember."
  ],
  "packlight": [
    "Less to carry",
    "Pack for your trip. Leave the extras.",
    "Build a carry-on list around your trip and activities.",
    "Keep packing focused on what you need.",
    "Make a list for your next weekend away."
  ],
  "briefbuilder": [
    "Give your idea a clear direction",
    "Turn a loose idea into a useful brief.",
    "Organize a creative idea’s purpose, audience, and direction.",
    "Help someone else understand what you want to make.",
    "Describe one idea and shape it into a brief."
  ]
};

function commentWordCount(value) { return (String(value||'').match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length; }
function projectCommentDraftKey(slug) { return 'trymybuild-project-comment:' + encodeURIComponent(slug); }
function projectCommentDraft(slug) {
  try { return localStorage.getItem(projectCommentDraftKey(slug)) || ''; } catch { return ''; }
}
function saveProjectCommentDraft(slug, value) {
  try { localStorage.setItem(projectCommentDraftKey(slug), value); return true; } catch { return false; }
}
function projectCommentComposer(product, compact = false, context = '') {
  const draft = projectCommentDraft(product.slug);
  const id = (context || (compact ? 'card-' : 'detail-')) + product.slug;
  const empty = !state.communityPosts.some(post=>post.projectSlug===product.slug);
  const conversation = context === 'conversation-';
  const placeholder = conversation ? 'Ask the maker a question, share an idea, or tell us what you tried…' : compact && empty ? 'Be the first to leave a public comment' : 'What is the first thing you liked? Was the price right? What was confusing? Mention one or two improvements.';
  if (conversation) return `<form class="detail-comment-form conversation-composer" data-project-comment="${esc(product.slug)}"><label class="visually-hidden" for="comment-${esc(id)}">Leave a public comment</label><div class="conversation-input-shell"><textarea id="comment-${esc(id)}" name="comment" rows="1" required data-project-comment-field placeholder="Ask the maker a question or share a thought.">${esc(draft)}</textarea><div class="comment-composer-tools"><details class="conversation-guidelines"><summary aria-label="Comment guidelines">?</summary><p>Discuss the app, not the person. One comment per app; sign in to update yours. Guests appear as Guest. <a href="/community-guidelines">Community guidelines</a></p></details><button class="comment-send" type="submit" aria-label="Post comment"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M3 3.7c-.5-.2-1 .3-.8.8l3 6.5 9.5 1-9.5 1-3 6.5c-.2.5.3 1 .8.8l18-8.5a.9.9 0 0 0 0-1.6L3 3.7Z"/></svg></button></div></div><p data-comment-status role="status" aria-live="polite"></p></form>`;
  return `<form class="detail-comment-form compact-comment${conversation ? ' conversation-composer' : ''}" data-project-comment="${esc(product.slug)}"><div class="comment-input-wrap"><label class="visually-hidden" for="comment-${esc(id)}">Leave a public comment</label><textarea id="comment-${esc(id)}" name="comment" rows="2" required data-project-comment-field placeholder="${placeholder}">${esc(draft)}</textarea><button class="comment-send" type="submit" aria-label="${conversation?'Post comment':'Send comment'}">➤</button></div><details class="inline-help"><summary aria-label="Comment guidelines">?</summary><p><strong>Be thoughtful. Be respectful.</strong> Discuss the app, not the person. Use clear, considerate language. <a href="/community-guidelines">Guidelines</a>. Guests appear as Guest.</p></details><p data-comment-status role="status" aria-live="polite"></p></form>`;
}

// A return is an invitation to comment, never proof that an app was used.
const promptedReturnApps = new Set();
let pendingReturnFeedback = null;
function armReturnFeedback(slug) {
  pendingReturnFeedback = {slug, awayAt: null};
}
function markFeedbackDeparture() {
  if (pendingReturnFeedback && pendingReturnFeedback.awayAt === null) pendingReturnFeedback.awayAt = Date.now();
}
function maybeShowReturnFeedback() {
  if (document.visibilityState !== 'visible' || !document.hasFocus()) return;
  const pending = pendingReturnFeedback;
  if (!pending || pending.awayAt === null) return;
  pendingReturnFeedback = null;
  const awayMs = Date.now() - pending.awayAt;
  if (awayMs < 7000) return;
  const promptKey = `${pending.slug}:quick`;
  if (promptedReturnApps.has(promptKey) || window.CWReturnPrompts?.suppressed('quick')) return;
  if (document.querySelector('dialog[open]:not(.cw-overlay)') || document.activeElement?.matches('textarea, input, [contenteditable="true"]')) return;
  const product = projects.find(item => item.slug === pending.slug);
  if (!product) return;
  promptedReturnApps.add(promptKey);
  const previousFocus = document.activeElement;
  const dialog = document.createElement('dialog');
  dialog.dataset ||= {};
  dialog.className = 'return-feedback-dialog';
  dialog.setAttribute('aria-labelledby', 'return-feedback-title');
  const quickOptions = [
    {value:'completed',label:'I completed it',icon:'✓'},
    {value:'stuck',label:'I got stuck',icon:'!'},
    {value:'blocked',label:'I couldn’t start',icon:'×'},
    {value:'not_tried',label:'I’m still exploring',icon:'↗'}
  ];
  let selectedAttempt='';
  const productContext=()=>`<header class="return-app-context"><span class="return-app-thumb">${product.preview?`<img src="${esc(product.preview)}" alt="">`:'▣'}</span><span><strong>${esc(product.name)}</strong><small>Back from the app</small></span><span class="return-private-badge">▣ 10 seconds · Private</span></header>`;
  const closeButton=()=>'<button type="button" class="return-feedback-close" aria-label="Close feedback prompt">×</button>';
  const dismiss = () => {
    dialog.close(); dialog.remove();
    if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  };
  const bindChrome=()=>{dialog.querySelector('.return-feedback-close').onclick=dismiss;dialog.querySelector('[data-return-dismiss]')?.addEventListener('click',dismiss);};
  const showQuick=()=>{
    dialog.dataset.phase='quick';dialog.classList.remove('guided-feedback-dialog','return-feedback-success','return-feedback-public');
    dialog.innerHTML=`${closeButton()}${productContext()}<div class="return-feedback-intro"><h2 id="return-feedback-title">How did ${esc(product.name)} go?</h2><p>Give the maker one quick signal.</p></div><form data-quick-return-feedback><fieldset><legend class="visually-hidden">Choose one quick signal</legend><div class="return-signal-grid">${quickOptions.map(option=>`<label class="return-signal"><input type="radio" name="reason" value="${option.value}" required><span class="return-signal-icon" aria-hidden="true">${option.icon}</span><strong>${esc(option.label)}</strong></label>`).join('')}</div></fieldset><button class="primary-button return-feedback-send" type="submit">Send privately →</button><button type="button" class="return-more-action" data-return-more>Want to say more? <strong>Add one useful detail</strong></button><p class="return-privacy-note"><span aria-hidden="true">▣</span> Shared privately with the maker. Add detail if you want a reply in Messages.</p><p data-quick-status role="status"></p></form>${window.CWReturnPrompts?.option()||''}<button type="button" class="text-button" data-return-dismiss>Maybe later</button>`;
    bindChrome();
    const form=dialog.querySelector('[data-quick-return-feedback]');
    form.addEventListener('change',event=>{if(event.target.name==='reason')selectedAttempt=event.target.value;});
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = dialog.querySelector('[data-quick-status]');
      const chosen=form.elements.reason.value;
      if (!chosen) {status.textContent='Choose the option that fits best, or select Maybe later.';return;}
      selectedAttempt=chosen;
      const form = event.currentTarget;
      const button = form.querySelector('[type="submit"]');
      form.dataset.requestId ||= crypto.randomUUID();
      button.disabled = true;
      status.textContent = 'Sending…';
      try {
        const response = await fetch('/api/quick-feedback', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:product.slug,reasons:[chosen],requestId:form.dataset.requestId})});
        const data = await response.json();
        if (!response.ok || !data.ok) throw Error(data.error || 'Your response could not be sent.');
        showSuccess(false,data);
      } catch(error) {status.textContent=error.message || 'Your response could not be sent. Please try again.';button.disabled=false;}
    });
    dialog.querySelector('[data-return-more]').onclick=()=>showGuided();
    dialog.querySelector('input').focus({preventScroll:true});
  };
  const showGuided=()=>{
    dialog.dataset.phase='guided';dialog.classList.add('guided-feedback-dialog');dialog.classList.remove('return-feedback-success','return-feedback-public');
    dialog.innerHTML=`${closeButton()}${productContext()}<div class="return-guided-heading"><span>Optional · Add useful detail</span><strong data-return-step-label>Step 1 of 3</strong></div>${guidedReturnComposer(product)}`;
    bindChrome();
    const form=dialog.querySelector('[data-guided-feedback]');
    if(selectedAttempt){const input=form.querySelector(`input[name="attempt"][value="${selectedAttempt}"]`);if(input)input.checked=true;}
    const helpful=form.elements.helpful;
    const updateHelpful=()=>{helpful.value={completed:'yes',stuck:'somewhat',blocked:'not_yet',not_tried:'not_tried'}[form.elements.attempt.value]||'unclear';};
    const showStep=step=>{
      form.dataset.step=String(step);form.querySelectorAll('[data-return-step]').forEach(panel=>panel.hidden=Number(panel.dataset.returnStep)!==step);
      dialog.querySelector('[data-return-step-label]').textContent=`Step ${step} of 3`;
      form.querySelectorAll('[data-return-progress]').forEach(item=>{item.classList.toggle('is-current',Number(item.dataset.returnProgress)===step);item.classList.toggle('is-complete',Number(item.dataset.returnProgress)<step);});
      if(step===3){updateHelpful();form.querySelector('[data-return-summary]').textContent=`${quickOptions.find(option=>option.value===form.elements.attempt.value)?.label||'Your experience'} · ${form.elements.focus.options?form.elements.focus.options[form.elements.focus.selectedIndex]?.text:form.querySelector('input[name="focus"]:checked')?.dataset.label||'Your focus'}`;}
      form.querySelector(`[data-return-step="${step}"] h3`)?.focus({preventScroll:true});
    };
    form.addEventListener('change',event=>{if(event.target.name==='attempt'){selectedAttempt=event.target.value;updateHelpful();}});
    form.querySelectorAll('[data-return-next]').forEach(button=>button.onclick=()=>{
      const step=Number(form.dataset.step||1);
      if(step===1&&!form.elements.attempt.value){form.querySelector('[data-return-step-status]').textContent='Choose the option that fits best.';return;}
      if(step===2){if(!form.elements.focus.value){form.querySelector('[data-return-step-status]').textContent='Choose what the maker should look at first.';return;}if(!form.elements.message.value.trim()){form.querySelector('[data-return-step-status]').textContent='Add one useful detail.';form.elements.message.focus();return;}}
      form.querySelector('[data-return-step-status]').textContent='';showStep(Math.min(3,step+1));
    });
    form.querySelectorAll('[data-return-back]').forEach(button=>button.onclick=()=>showStep(Math.max(1,Number(form.dataset.step||1)-1)));
    window.CWGuidedFeedback?.hydrate(dialog);form.elements.visibility.value='private';updateHelpful();showStep(1);
  };
  const showSuccess=(guided,data={})=>{
    dialog.dataset.phase='success';dialog.classList.remove('guided-feedback-dialog','return-feedback-public');dialog.classList.add('return-feedback-success');
    dialog.innerHTML=`${closeButton()}${productContext()}<section class="return-success-card"><span class="return-success-check" aria-hidden="true">✓</span><h2 id="return-feedback-title">${guided?'Your feedback is with the maker.':'Your signal is with the maker.'}</h2><p>${guided?'They can reply in Messages. Want to help the next person too?':'Want to make your signal more useful or help the next person?'}</p><div class="return-success-actions">${guided&&data.href?`<a class="secondary-button" href="${esc(data.href)}">Open conversation</a>`:`<button type="button" class="secondary-button" data-return-more>Add one useful detail</button>`}<button type="button" class="primary-button" data-return-public>Share a public tip →</button></div><button type="button" class="text-button" data-return-dismiss>Done</button><small>Public tips appear only after review.</small></section>`;
    bindChrome();dialog.querySelector('[data-return-more]')?.addEventListener('click',showGuided);dialog.querySelector('[data-return-public]').onclick=showPublicTip;dialog.querySelector('h2').focus({preventScroll:true});
  };
  const showPublicTip=()=>{
    dialog.dataset.phase='public';dialog.classList.remove('guided-feedback-dialog','return-feedback-success');dialog.classList.add('return-feedback-public');
    dialog.innerHTML=`${closeButton()}${productContext()}<div class="return-feedback-intro"><span class="return-public-label">Optional · Community</span><h2 id="return-feedback-title">Share what others should know</h2><p>Help the next person with one useful tip.</p></div><div class="return-tip-starters"><button type="button" data-tip-starter="Best part: ">Best part</button><button type="button" data-tip-starter="Watch out for: ">Watch out for</button><button type="button" data-tip-starter="I’d improve: ">I’d improve</button></div>${projectCommentComposer(product,false,'return-')}<p class="return-public-note">Visible publicly after review. Your private feedback stays private.</p><button type="button" class="text-button" data-return-dismiss>Done</button>`;
    bindChrome();const textarea=dialog.querySelector('textarea');dialog.querySelectorAll('[data-tip-starter]').forEach(button=>button.onclick=()=>{if(!textarea.value.trim())textarea.value=button.dataset.tipStarter;textarea.focus();});const submit=dialog.querySelector('[type="submit"]');submit.textContent='Share with the community →';submit.className='primary-button return-feedback-send';textarea.focus({preventScroll:true});
  };
  const showFinal=()=>{
    dialog.dataset.phase='final';dialog.classList.remove('return-feedback-public');dialog.classList.add('return-feedback-success');dialog.innerHTML=`${closeButton()}<section class="return-success-card"><span class="return-success-check" aria-hidden="true">✓</span><h2 id="return-feedback-title">Thanks for helping shape ${esc(product.name)}.</h2><p>Your private feedback is with the maker, and your public tip is awaiting review.</p><button type="button" class="primary-button" data-return-dismiss>Done</button></section>`;bindChrome();dialog.querySelector('[data-return-dismiss]').focus({preventScroll:true});
  };
  dialog.addEventListener('cw-feedback-complete',event=>{if(dialog.dataset.phase==='guided')showSuccess(true,event.detail||{});else if(dialog.dataset.phase==='public')showFinal();});
  dialog.addEventListener('cancel', event => {event.preventDefault(); dismiss();});
  dialog.addEventListener('click', event => {if (event.target === dialog) {const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismiss();}});
  document.body.append(dialog);
  dialog.showModal();
  showQuick();
}
window.addEventListener('blur', markFeedbackDeparture);
window.addEventListener('focus', maybeShowReturnFeedback);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') markFeedbackDeparture();
  else maybeShowReturnFeedback();
});
function projectDetailContent(product, preview = false, disabledLaunch = false) {
  const copy = projectPresentation[product.slug] || ['', '',product.summary,'',''];
  const presentation = product.presentation || {headline:copy[2],help:copy[3],firstTry:copy[4]};
  const previewName=state.session?.user?.displayName||'You',previewCreator={name:previewName,avatar:state.session?.user?.avatar||'',initials:String(previewName).split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()||'Y'};
  const creator = preview ? `<span class="creator-byline">${avatar(previewCreator,'byline-avatar')}<span>by ${esc(previewName)}</span></span>` : creatorLink(product,true,true,true);
  const saved = state.saved.has(product.slug);
  const headingActions = preview ? '' : `<div class="invite-actions"><button class="secondary-button detail-save ${saved?'is-saved':''}" data-save="${esc(product.slug)}">${saved?'♥ Saved':'♡ Save'}</button><button class="secondary-button detail-share" data-share-product="${esc(product.slug)}">Share</button><span class="detail-share-status" data-share-status role="status"></span></div>`;
  return CWProjectView.hero({...product, presentation, url:product.url ? safeProjectUrl(product.url) : ''}, {creator, preview, disabledLaunch, listingSignup:preview, headingActions, titleId:preview ? '' : 'detail-title-'+product.slug});
}
function projectConversation(product) {
  return CWProjectView.conversation(product, {posts:state.communityPosts.filter(post=>post.projectSlug===product.slug), loading:!!window.CW_SERVER, composer:projectCommentComposer(product,false,'conversation-')});
}
function mountDrawerConversation(root = document.querySelector('.detail-overlay')) {
  if (window.CW_SERVER) CWProjectView.mountProjectConversation(root?.querySelector('[data-conversation]'));
}
function projectPanel(product) {
  return `<main class="recipient-main project-detail-content invitation-detail mealmap-detail" data-showcase-theme="${CWProjectView.theme(product)}" data-public-project="${esc(product.slug)}"><header class="public-detail-header">${CWProjectView.title(product)}</header>${projectDetailContent(product)}<div class="mealmap-after">${projectConversation(product)}</div>${similarSection(product)}</main>`;
}
function detailDrawer(product) {
  return `<div class="detail-overlay" data-detail-overlay>
    <button class="detail-backdrop" data-detail-close aria-label="Close app details"></button>
    <section class="detail-dialog mealmap-detail invitation-detail" data-showcase-theme="${CWProjectView.theme(product)}" role="dialog" aria-modal="true" aria-labelledby="detail-title-${esc(product.slug)}" tabindex="-1">
      <div class="detail-scroll">
        <header class="project-panel-bar"><span class="overlay-brand" aria-label="TryMyBuild"><img class="brand-mark" src="/assets/brand/trymybuild-mark.svg" width="40" height="40" alt=""><span class="brand-name">TryMy<span class="brand-name-works">Build</span></span></span><button class="detail-close" data-detail-close aria-label="Close ${esc(product.name)} details">×</button></header><div class="project-detail-content"><header class="public-detail-header">${detailProjectHistory.length ? `<button type="button" class="detail-back" data-detail-back aria-label="Previous project">←</button>` : ''}${CWProjectView.title(product)}</header>${projectDetailContent(product)}
        <div class="mealmap-after">${projectConversation(product)}</div>${similarSection(product)}</div>
      </div>
    </section>
  </div>`;
}

document.addEventListener('input', event => {
  const projectField=event.target.closest('[data-project-comment-field]');
  if(projectField){const form=projectField.closest('[data-project-comment]');saveProjectCommentDraft(form.dataset.projectComment,projectField.value);projectField.setCustomValidity(projectField.value.trim()?'':'Write a comment.');return;}
  const field=event.target.closest('[data-daily-discussion] textarea');if(!field)return;
  saveDiscussionDraft(field.closest('form').dataset.discussionCategory,field.value);field.setCustomValidity(field.value.trim()?'':'Write a response.');
});
document.addEventListener('submit', async event => {
  const daily=event.target.closest('[data-daily-discussion]');
  if(daily){
    event.preventDefault();const field=daily.elements.message,status=daily.querySelector('[data-daily-status]');
    if(!field.value.trim()){status.textContent='Write a response.';field.focus();return;}
    if(!saveDiscussionDraft(daily.dataset.discussionCategory,field.value)){status.textContent='Your browser cannot save this draft. Copy your comment before signing in.';return;}
    if(!state.session?.authenticated){const destination='/?category='+encodeURIComponent(daily.dataset.discussionCategory)+'#category-community';location.href='/auth/sign-in?signup=1&next='+encodeURIComponent(destination);return;}
    const button=daily.querySelector('button');button.disabled=true;status.textContent='Posting…';
    try{const response=await fetch('/api/daily-comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({day:daily.dataset.day,category:daily.dataset.discussionCategory,message:field.value.trim()})}),data=await response.json();if(!response.ok)throw Error(data.error||'Unable to post');saveDiscussionDraft(daily.dataset.discussionCategory,'');field.value='';status.textContent=data.message;await loadDailyComments();}
    catch(error){status.textContent=error.message||'Your response could not be saved.';}finally{button.disabled=false;}return;
  }
  const form = event.target.closest('[data-project-comment]');
  if (!form) return;
  event.preventDefault();
  const field = form.elements.comment;
  const status = form.querySelector('[data-comment-status]');
  if(!field.value.trim()){status.textContent='Write a comment.';field.focus();return;}
  if(!saveProjectCommentDraft(form.dataset.projectComment,field.value)){status.textContent='Your browser cannot save this draft. Copy your comment before joining.';return;}
  if(window.CW_SERVER&&!state.session){status.textContent='Checking your account…';try{state.session=await (await fetch('/api/me')).json();}catch{state.session={authenticated:false};}}
  if (!window.CW_SERVER&&!state.session?.authenticated) {
    state.route='account';render();
    return;
  }
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    form.dataset.requestId ||= crypto.randomUUID();
    const response = await fetch('/api/experiences', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: form.dataset.projectComment, response: field.value.trim(),requestId:form.dataset.requestId }) });
    if(response.status===401){location.href='/auth/sign-in?signup=1&next='+encodeURIComponent('/?project='+encodeURIComponent(form.dataset.projectComment));return;}
    const data=await response.json();if (!response.ok) throw new Error(data.error||'Unable to send');
    if(data.duplicate){status.textContent=data.message;if(data.guest)window.CWGuestComment?.offer(status);if(form.closest('.return-feedback-dialog'))setTimeout(()=>form.closest('.return-feedback-dialog')?.dispatchEvent(new Event('cw-feedback-complete')),350);return;}
    saveProjectCommentDraft(form.dataset.projectComment,'');status.textContent = data.message||'Your comment is now public.';
    if(data.guest)window.CWGuestComment?.offer(status);
    delete form.dataset.requestId;
    form.reset();field.value='';
    field.setCustomValidity('');
    const conversation=form.closest('[data-conversation]');if(conversation)await window.CWProjectView?.loadProjectConversation(conversation);
    if(form.closest('.return-feedback-dialog'))setTimeout(()=>form.closest('.return-feedback-dialog')?.dispatchEvent(new Event('cw-feedback-complete')),350);
  } catch(error) { status.textContent = error.message||'Your comment could not be sent. Please try again.'; }
  finally { button.disabled = false; }
});

function openProductDetail(product, trigger) {
  if (!product) return;
  const current = document.querySelector('.detail-overlay');
  if (current) {
    if (state.selected?.slug === product.slug) return;
    detailProjectHistory.push({product: state.selected, scrollTop: current.querySelector('.detail-scroll')?.scrollTop || 0});
    state.selected = product;
    current.outerHTML = detailDrawer(product);
    CWProjectView.mountGuidanceTyping(document.querySelector('.detail-overlay'));
    mountDrawerConversation();
    document.querySelector('.detail-back')?.focus({preventScroll:true});
    return;
  }
  detailProjectHistory = [];
  closeProductDetail(false);
  state.selected = product;
  detailReturnFocus = trigger || document.activeElement;
  detailScrollY = window.scrollY;
  document.body.insertAdjacentHTML("beforeend", detailDrawer(product));
  CWProjectView.mountGuidanceTyping(document.querySelector('.detail-overlay'));
  mountDrawerConversation();
  document.body.classList.add("is-dialog-open");
  window.CWDrawerState.lock('catalog', {inertBackground:true});
  document.querySelector(".detail-close")?.focus({preventScroll:true});
}

function backProductDetail() {
  const previous = detailProjectHistory.pop();
  const current = document.querySelector('.detail-overlay');
  if (!previous || !current) return;
  state.selected = previous.product;
  current.outerHTML = detailDrawer(previous.product);
  CWProjectView.mountGuidanceTyping(document.querySelector('.detail-overlay'));
  mountDrawerConversation();
  document.querySelector('.detail-scroll').scrollTop = previous.scrollTop;
  (document.querySelector('.detail-back') || document.querySelector('.detail-close'))?.focus({preventScroll:true});
}

function closeProductDetail(restoreFocus = true) {
  const closing=document.querySelector('.detail-overlay');
  if(restoreFocus&&closing&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!closing.dataset.finished){
    if(closing.dataset.closing)return;closing.dataset.closing='true';
    closing.querySelector('.detail-dialog').animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX(65px)'}],{duration:200,easing:'ease-in',fill:'forwards'});
    closing.querySelector('.detail-backdrop').animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
    setTimeout(()=>{if(document.querySelector('.detail-overlay')===closing){closing.dataset.finished='true';closeProductDetail(true);}},210);return;
  }
  document.querySelector(".detail-overlay")?.remove();
  document.body.classList.remove("is-dialog-open");
  window.CWDrawerState.unlock('catalog');
  if (restoreFocus && detailReturnFocus?.isConnected) detailReturnFocus.focus({ preventScroll: true });
  detailReturnFocus = null;
  detailProjectHistory = [];
}

function experienceCard(post, showProject = false) {
  const project = projects.find(item => item.slug === post.projectSlug);
  if (!project) return "";
  return `<article class="experience-card"><div class="experience-person">${avatar({avatar:post.avatar,initials:post.initials||'G'},'small')}<span><strong>${esc(post.author || "Guest participant")}</strong><small>${esc(post.label || "TryMyBuild participant")}</small></span></div>${showProject ? `<button class="experience-project" data-product="${esc(project.slug)}">Tried ${esc(project.name)} <span>→</span></button>` : ""}<p>${esc(post.response)}</p>${post.signals?.length ? `<div class="experience-signals">${post.signals.map(signal => `<span>${esc(signal)}</span>`).join("")}</div>` : ""}<small class="experience-time">Shared from this prototype · ${esc(post.createdAt || "Recently")}</small></article>`;
}

function dailyCommentCard(post) {
  return `<article class="daily-comment ${post.status==='pending'?'is-pending':''}"><div class="experience-person">${avatar({avatar:post.avatar,initials:post.initials||'M'},'small')}<span><strong>${esc(post.author||'Member')}</strong><small>${esc(post.label||'TryMyBuild member')}</small></span></div><p>${esc(post.response)}</p><small>${post.status==='pending'?'Awaiting review · ':''}${esc(new Date(post.createdAt).toLocaleDateString())}</small></article>`;
}

function communityPage() { return discover(true); }

function profilePage() {
  const creator = creators.find(item => item.slug === state.profileSlug) || creators[0];
  const creatorProjects = projects.filter(project => project.creatorSlug === creator.slug);
  return `<section class="page-shell profile-page"><header class="profile-hero profile-identity-card"><div class="profile-identity-row">${avatar(creator, "large")}<div class="profile-identity-copy"><p class="eyebrow">Creator profile</p><div class="profile-name-line"><h1>${esc(creator.name)}</h1>${creatorVerificationBadge(creator)}</div></div></div><p class="profile-identity-meta">${esc(creator.label)}</p><p class="profile-bio">${esc(creator.bio)}</p></header><div class="profile-trust"><span>${creatorProjects.length} ${creatorProjects.length === 1 ? 'project' : 'projects'}</span><span>Public creator profile</span></div><section class="profile-work"><div class="section-heading"><div><p class="eyebrow">Creator’s Collection</p><h2>Practical tools, ready to explore.</h2></div></div><div class="catalog-list">${creatorProjects.map(catalogRow).join("")}</div></section></section>`;
}

function feedbackPage() {
  const product = state.selected || projects[0];
  const creator = creatorFor(product);
  if (window.CW_SERVER) return `<section class="page-shell feedback-page"><div class="feedback-card">${creatorLink(product, true)}<p class="eyebrow">Your experience with ${esc(product.name)}</p><h1>What happened when you tried it?</h1><p>Anyone who tries a project can respond. No invitation needed.</p>${state.session?.authenticated ? `<p>Sharing as ${esc(state.session.user.displayName)}.</p><div class="feedback-choices"><button data-feedback-choice>It helped me finish the task</button><button data-feedback-choice>I understood how it worked</button><button data-feedback-choice>I got stuck somewhere</button><button data-feedback-choice>I would use it again</button></div><label>Your observation<textarea data-feedback-response placeholder="What worked? What could be better?"></textarea></label><p class="comment-conduct"><strong>Be thoughtful. Be respectful.</strong> Discuss the app, not the person. Insults, harassment, and abusive wording aren’t welcome. <a href="/community-guidelines">Guidelines</a></p><p class="feedback-error" data-feedback-error aria-live="polite"></p><button class="primary-button" data-feedback-submit>Share my experience</button><p class="prototype-disclosure">Your name and observation will be public once reviewed. This feedback goes to TryMyBuild Studio.</p>` : '<p>Sign in so your observation has a person behind it.</p><a class="primary-button" href="/auth/sign-in">Sign in to respond</a>'}</div></section>`;
  return `<section class="page-shell feedback-page"><div class="feedback-card">${creatorLink(product, true)}<p class="eyebrow">Your experience with ${esc(product.name)}</p><h1>What happened when you tried it?</h1><p>You do not need an invitation. Share something useful with ${esc(creator.name.split(" ")[0])} and with people considering this project.</p><div class="feedback-identity"><label>Name to show<input data-feedback-name maxlength="60" placeholder="Your name or public nickname" /></label><label>How you describe yourself<input data-feedback-label maxlength="60" placeholder="For example: Musician or Parent" /></label></div><div class="feedback-choices"><button data-feedback-choice>It helped me finish the task</button><button data-feedback-choice>I understood how it worked</button><button data-feedback-choice>I got stuck somewhere</button><button data-feedback-choice>I would use it again</button></div><label>What should the creator understand?<textarea data-feedback-response placeholder="Tell them what worked, what surprised you, or what got in your way."></textarea></label><p class="comment-conduct"><strong>Be thoughtful. Be respectful.</strong> Discuss the app, not the person. Insults, harassment, and abusive wording aren’t welcome. <a href="/community-guidelines">Guidelines</a></p><p class="feedback-error" data-feedback-error aria-live="polite"></p><div class="form-actions"><button class="secondary-button" data-product="${esc(product.slug)}">Not now</button><button class="primary-button" data-feedback-submit>Share my experience</button></div><p class="prototype-disclosure">Prototype note: this is not a verified account yet. Your response is saved only in this browser and can be cleared with browser data.</p></div></section>`;
}

function readListingDraft() {
  const defaults = { title: '', url: '', does: '', helps: '', firstTry: '', pricing: 'free', stage: 'Ready for a first try', category: 'Technology', visibility: 'draft', sharingPreference: 'private', image: '', imageData: '', imageSourceUrl: '', imageMode: '', imageCapturedAt: '', imageTheme: '', imageHistory: '[]', serverId: '', serverSlug: '', serverStatus: '', imported: '', imageUploadedFor: '', clientToken: '', video: '', accountOwner: '' };
  try {
    const saved = CWListingStorage.read();
    for (const key of Object.keys(defaults)) if (typeof saved[key] === 'string') defaults[key] = key === 'imageData' ? CWPreviewUtils.imageData(saved[key]) : saved[key].slice(0, 2000);
  } catch {}
  return defaults;
}
const listingDraft = readListingDraft();
let listingStep = 0;
let listingSettings = new URLSearchParams(location.search).get('listing') === 'settings' || new URLSearchParams(location.search).get('after') === 'dashboard';
let listingCategoryOtherOpen = !primaryCategoryNames.includes(normalizeCategory(listingDraft.category));
// Start a brand-new listing (independent of any existing draft), used by "＋ New listing".
function resetListingDraft() {
  Object.assign(listingDraft, { title: '', url: '', does: '', helps: '', firstTry: '', pricing: 'free', stage: 'Ready for a first try', category: 'Technology', visibility: 'draft', sharingPreference: 'private', image: '', imageData: '', imageSourceUrl: '', imageMode: '', imageCapturedAt: '', imageTheme: '', imageHistory: '[]', serverId: '', serverSlug: '', serverStatus: '', imported: '', imageUploadedFor: '', clientToken: '', video: '', accountOwner: '' });
  CWListingStorage.clear();
}
function startFreshListingUrl() {
  invalidateListingCapture(); resetListingDraft(); listingSettings = false; listingStep = 0; listingCategoryOtherOpen = false;
  state.route = 'share'; state.listingInProgress = true; state.entryMode = 'list'; state.entryUrl = '';
  history.replaceState({}, '', '/?listing=start'); render();
  requestAnimationFrame(() => { const field=document.querySelector('[data-inline-listing] [data-listing-field="url"]'); field?.focus({preventScroll:true}); field?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'}); });
}
if (new URLSearchParams(location.search).get('new') === '1') { resetListingDraft(); listingSettings = false; history.replaceState({}, '', '/?listing=start'); }
function saveListingDraft() {
  return CWListingStorage.save(listingDraft);
}
function listingUrl(value) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : ''; } catch { return ''; }
}
function listingNameFromUrl(value) {
  const url = listingUrl(value); if (!url) return '';
  const host = new URL(url).hostname.replace(/^www\./i,'').split('.')[0];
  return host.split(/[-_]+/).filter(Boolean).map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ').slice(0,80);
}
let listingCapture = { state: 'idle', message: '', attempted: '', revision: 0, controller: null }, listingFailedImage = '';
function listingImage() {
  // A stored image may be an absolute http(s) link or a same-origin server path (/api/project-image/…).
  const stored = listingDraft.image ? (listingDraft.image.startsWith('/') ? listingDraft.image : listingUrl(listingDraft.image)) : '';
  const image=CWPreviewUtils.imageData(listingDraft.imageData) || stored;
  return image&&image!==listingFailedImage?image:'';
}
function listingImageHistory() { try { const history=JSON.parse(listingDraft.imageHistory||'[]'); return Array.isArray(history)?history.slice(0,3):[]; } catch { return []; } }
function setListingImageHistory(history) { listingDraft.imageHistory=JSON.stringify((Array.isArray(history)?history:[]).slice(0,3).map(item=>({id:item.id||item.path||'',source:item.source||'uploaded',capturedAt:item.capturedAt||item.captured_at||'',replacedAt:item.replacedAt||item.replaced_at||''})).filter(item=>item.id)); }
function listingImageSourceLabel() {
  if (listingDraft.imageMode === 'upload') return 'Uploaded by you';
  if (listingDraft.imageMode === 'studio') return 'Managed by TryMyBuild Studio';
  if (listingDraft.imageMode === 'automatic') return `Captured from your website${listingDraft.imageCapturedAt ? ' · '+new Date(listingDraft.imageCapturedAt).toLocaleDateString() : ''}`;
  return listingImage() ? 'Current preview' : '';
}
function refreshListingPreview() {
  const identity = document.querySelector('.listing-identity-confirmation');
  if (identity) identity.outerHTML = listingIdentityConfirmation();
  const region = document.querySelector('[data-listing-preview-region]');
  if (region) region.outerHTML = listingPreview(region.dataset.listingPreviewEditable !== 'false');
  const video = document.querySelector('[data-listing-video-preview]');
  if (video) video.innerHTML = videoPlayer(listingDraft.video);
}
function invalidateListingCapture() {
  listingCapture.revision++; listingCapture.controller?.abort(); listingCapture.state = 'idle'; listingCapture.message = ''; listingCapture.attempted = '';
  // Preserve the last good preview. An owner upload is never replaced automatically; a captured
  // preview is refreshed only after the new URL produces a valid image.
  if (listingDraft.imageSourceUrl !== listingUrl(listingDraft.url)) listingCapture.message = listingDraft.imageMode === 'upload'
    ? 'Your uploaded preview is staying in place. Choose Refresh preview if you want a capture of the new website.'
    : 'Your current preview is staying in place while the new website is captured.';
  saveListingDraft();
}
async function ensureListingScreenshot(force = false) {
  const url = listingUrl(listingDraft.url);
  const sourceMatches = listingDraft.imageSourceUrl === url;
  if (!url || (!force && (listingDraft.imageMode === 'upload' || (listingImage() && sourceMatches) || listingCapture.attempted === url)) || listingCapture.state === 'loading') return;
  const revision = ++listingCapture.revision;
  listingCapture.attempted = url; listingCapture.state = 'loading'; listingCapture.message = 'Capturing your website… You can keep going while it loads.';
  listingCapture.controller?.abort(); const controller = new AbortController(); listingCapture.controller = controller;
  refreshListingPreview();
  const timer = setTimeout(() => controller.abort(), 28000);
  const slowTimer = setTimeout(() => {
    if(revision!==listingCapture.revision||listingCapture.state!=='loading')return;
    listingCapture.message='Still capturing the public page… This can take a few more seconds.';
    refreshListingPreview();
  },7000);
  try {
    const response = await fetch('/api/listing-preview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }), signal: controller.signal });
    const result = await response.json().catch(() => { throw Error('Website capture is unavailable. Retry or upload a screenshot.'); });
    if (!response.ok || !CWPreviewUtils.imageData(result.image)) throw Error(result.error || 'No screenshot was returned. Upload an image or retry.');
    if (revision !== listingCapture.revision || url !== listingUrl(listingDraft.url)) return;
    listingDraft.imageData = result.image; listingDraft.imageSourceUrl = url; listingDraft.imageMode = 'automatic'; listingDraft.imageCapturedAt = result.capturedAt || '';
    listingFailedImage = '';
    listingDraft.imageUploadedFor = '';
    listingDraft.imageTheme = JSON.stringify(CWPreviewUtils.theme(result.appearance));
    listingCapture.state = 'ready'; listingCapture.message = saveListingDraft() ? 'Website screenshot added and saved with this draft.' : 'Image added, but your browser could not save it. Keep this tab open or choose a smaller image.';
  } catch (error) {
    if (revision !== listingCapture.revision) return;
    listingCapture.state = 'error'; listingCapture.message = error.name === 'AbortError' ? 'Capture took too long. Retry or upload your own screenshot.' : error.message;
  } finally { clearTimeout(timer); clearTimeout(slowTimer); if (revision === listingCapture.revision) refreshListingPreview(); }
}
async function useListingScreenshot(file) {
  const error = CWPreviewUtils.fileError(file);
  if (error) { listingCapture.message = error; refreshListingPreview(); return; }
  const url = listingUrl(listingDraft.url), revision = ++listingCapture.revision;
  listingCapture.controller?.abort(); listingCapture.state = 'uploading'; listingCapture.attempted = url; listingCapture.message = 'Preparing your screenshot…'; refreshListingPreview();
  let bitmap;
  try {
    const bytes = new Uint8Array(await file.slice(0,12).arrayBuffer());
    const signature = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 ? 'image/jpeg' : bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 ? 'image/png' : String.fromCharCode(...bytes.slice(0,4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8,12)) === 'WEBP' ? 'image/webp' : '';
    if (signature !== file.type) throw Error('That file is not a supported screenshot. Choose a PNG, JPG, or WebP image.');
    bitmap = await createImageBitmap(file);
    if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 40000000) throw Error('Choose a screenshot smaller than 40 megapixels.');
    const canvas = document.createElement('canvas'), scale = Math.min(1,1280 / bitmap.width,1280 / bitmap.height);
    canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    let image = canvas.toDataURL('image/jpeg', .8); if (image.length > 900000) image = canvas.toDataURL('image/jpeg', .55);
    if (!CWPreviewUtils.imageData(image)) throw Error('This image is too detailed to save. Try a smaller screenshot.');
    const sample = document.createElement('canvas'); sample.width = 12; sample.height = 12; const sampleCtx = sample.getContext('2d'); sampleCtx.drawImage(canvas,0,0,12,12);
    const pixels = sampleCtx.getImageData(0,0,12,12).data, colors = new Map(); let accent = '#173b30', saturation = 0;
    for (let i=0;i<pixels.length;i+=4) { const c = [pixels[i],pixels[i+1],pixels[i+2]], key = 'rgb(' + c.map(n=>Math.min(255,Math.round(n/32)*32)).join(',') + ')'; colors.set(key,(colors.get(key)||0)+1); const s = Math.max(...c)-Math.min(...c); if(s > saturation) { saturation = s; accent = key; } }
    const background = [...colors].sort((a,b)=>b[1]-a[1])[0]?.[0] || '#fff';
    if (revision !== listingCapture.revision || url !== listingUrl(listingDraft.url)) return;
    listingDraft.imageData = image; listingDraft.imageSourceUrl = url; listingDraft.imageMode = 'upload'; listingDraft.imageCapturedAt = ''; listingDraft.imageTheme = JSON.stringify(CWPreviewUtils.theme({ background, accent }));
    listingFailedImage = '';
    listingDraft.imageUploadedFor = '';
    listingCapture.state = 'ready'; listingCapture.message = saveListingDraft() ? 'Your screenshot is saved with this draft on this device.' : 'Image added, but your browser could not save it. Keep this tab open or use a smaller image.';
  } catch (error) { if(revision === listingCapture.revision) {listingCapture.state = 'error'; listingCapture.message = error.message || 'We couldn’t read that image.';} }
  finally { bitmap?.close(); if(revision === listingCapture.revision) refreshListingPreview(); }
}
function listingImageControls() {
  const busy = ['loading','uploading'].includes(listingCapture.state);
  const history=listingImageHistory();
  const versions=history.length?`<div class="listing-preview-history"><h4>Earlier previews</h4>${history.map((item,index)=>`<div><span>${item.source==='captured'?'Website capture':'Your upload'}${item.replacedAt?' · '+esc(new Date(item.replacedAt).toLocaleDateString()):''}</span><button type="button" class="secondary-button" data-listing-preview-restore="${esc(item.id)}">Restore</button></div>`).join('')}</div>`:'';
  return `<section class="listing-image-tools" aria-label="Website screenshot"><div class="listing-image-heading"><div><h3>Website screenshot</h3>${listingImage()?`<small class="listing-preview-source">${esc(listingImageSourceLabel())}</small>`:''}</div><details class="listing-image-help"><summary aria-label="About website screenshots">?</summary><p class="listing-image-note">Automatic capture reads only the public website, never a page signed in to your app. An image you upload stays in place until you choose to replace or refresh it. Failed captures keep the last good preview.</p></details></div><p role="status" aria-live="polite">${esc(listingCapture.message || (listingImage() ? 'Your website preview is ready.' : 'Add a screenshot of the page people will try.'))}</p><div class="listing-image-drop" data-listing-image-drop><label class="listing-upload-button"><span>${listingImage() ? 'Replace screenshot' : 'Upload a screenshot'}</span><input class="sr-only" type="file" data-listing-image-upload accept="image/png,image/jpeg,image/webp"></label><span>or drop a PNG, JPG, or WebP here · up to 5 MB</span></div><button type="button" class="secondary-button listing-refresh-button" data-listing-capture ${busy?'disabled':''}>${busy?'Preparing image…':'Capture a fresh website preview'}</button>${versions}</section>`;
}
document.addEventListener('click', event => { if(event.target.closest('[data-listing-capture]')) void ensureListingScreenshot(true); });
document.addEventListener('click', async event => {
  const button=event.target.closest('[data-listing-preview-restore]');if(!button||!listingDraft.serverSlug)return;
  button.disabled=true;listingCapture.message='Restoring that preview…';refreshListingPreview();
  try{const response=await fetch('/api/project-image/'+encodeURIComponent(listingDraft.serverSlug),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'restore',historyId:button.dataset.listingPreviewRestore})});const result=await response.json();if(!response.ok)throw Error(result.error||'That preview could not be restored.');listingFailedImage='';listingDraft.image=result.preview||listingDraft.image;listingDraft.imageData='';listingDraft.imageMode=result.previewSource==='captured'?'automatic':result.previewSource==='studio'?'studio':'upload';listingDraft.imageSourceUrl=result.previewSourceUrl||'';listingDraft.imageCapturedAt=result.previewCapturedAt||'';setListingImageHistory(result.previewHistory);listingDraft.imageUploadedFor=listingDraft.serverSlug;listingCapture.state='ready';listingCapture.message='Earlier preview restored. Save or publish your other changes when you are ready.';saveListingDraft();refreshListingPreview();}
  catch(error){listingCapture.state='error';listingCapture.message=error.message||'That preview could not be restored.';refreshListingPreview();}
});
document.addEventListener('change', event => { if(event.target.matches('[data-listing-image-upload]')) void useListingScreenshot(event.target.files?.[0]); });
document.addEventListener('dragover', event => { if(event.target.closest('[data-listing-image-drop]')) {event.preventDefault();event.dataTransfer.dropEffect='copy';} });
document.addEventListener('drop', event => { if(event.target.closest('[data-listing-image-drop]')) {event.preventDefault();void useListingScreenshot(event.dataTransfer.files?.[0]);} });
document.addEventListener('error', event => { if(event.target.matches?.('[data-listing-screenshot]')) {const failed=event.target.getAttribute('src')||'';if(failed===listingFailedImage)return;listingFailedImage=failed;listingCapture.state='error';listingCapture.message='That image could not be displayed. The saved preview has not been replaced.';saveListingDraft();refreshListingPreview();} },true);
function listingField(key, label, placeholder, multiline = false) {
  const control = multiline
    ? `<textarea data-listing-field="${key}" maxlength="${CWListingRules.limit(key)}" required aria-describedby="words-${key}" placeholder="${placeholder}">${esc(listingDraft[key])}</textarea><small class="word-rules">A short sentence is enough · Up to ${CWListingRules.limit(key)} characters</small>`
    : `<input data-listing-field="${key}" value="${esc(listingDraft[key])}" maxlength="${key === 'url' ? 2000 : 80}" type="${key === 'url' ? 'url' : 'text'}" required placeholder="${placeholder}" />`;
  return `<label class="listing-field">${label}${control}</label>`;
}
function listingPricingField() { return '<label class="listing-field">What’s your app’s pricing?<select data-listing-field="pricing">'+Object.entries(CWPricing.labels).map(([value,label])=>'<option value="'+value+'" '+(listingDraft.pricing===value?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'; }
function listingCategoryPicker() {
  const normalized = normalizeCategory(listingDraft.category);
  const selected = categoryCatalog.find(c=>c.name.toLowerCase()===normalized.toLowerCase())?.name || normalized;
  const choice = listingCategoryOtherOpen || !categoryCatalog.some(c=>c.name===selected) ? '__other__' : selected;
  return `<fieldset class="listing-category-field"><legend>What’s your app’s category?</legend>
    <label class="listing-field"><span class="sr-only">Choose a common category or Other</span><select data-listing-category-choice>
      ${categoryCatalog.map(({name}) => `<option value="${esc(name)}" ${choice === name ? 'selected' : ''}>${esc(name)}</option>`).join('')}
      <option value="__other__" ${choice === '__other__' ? 'selected' : ''}>Other…</option>
    </select></label>
    ${choice === '__other__' ? `<label class="listing-field listing-category-search">Suggest a category
      <input data-listing-category-custom list="creatorworks-category-catalog" value="${esc(selected)}" maxlength="48" autocomplete="off" placeholder="Start typing, for example: Music & audio" required aria-describedby="listing-category-help" />
      <datalist id="creatorworks-category-catalog">${categoryCatalog.map(category => `<option value="${esc(category.name)}"></option>`).join('')}</datalist>
    </label><p class="share-name-hint" id="listing-category-help">Choose a match when possible. If none fits, enter a short category people would naturally search for.</p>` : ''}
  </fieldset>`;
}
function listingPreview(editable = true) {
  const url = listingUrl(listingDraft.url);
  const image = listingImage();
  queueMicrotask(() => { void ensureListingScreenshot(); });
  const title=listingDraft.title||'Your project';
  const product={slug:'listing-preview',name:title,price:CWPricing.labels[listingDraft.pricing]||'',category:listingDraft.category,stage:listingDraft.stage,preview:image,url,presentation:{headline:listingDraft.does||title,help:listingDraft.helps||'Add the benefit people should understand in your dashboard.',firstTry:listingDraft.firstTry||'Give visitors one clear place to begin after you save this app.'}};
  const assurance=!editable?`<div class="listing-copy-assurance"><strong>This wording is only a starting point.</strong><span>You can edit the description, “How it helps,” and “One thing to try first” after you save.</span></div>`:'';
  return `<div data-listing-preview-region data-listing-preview-editable="${editable}"><article class="listing-preview-card project-detail-content invitation-detail mealmap-detail" data-showcase-theme="${esc(CWProjectView.theme(product))}"><header class="public-detail-header">${CWProjectView.title(product,{preview:true})}</header>${projectDetailContent(product,true,!editable)}</article>${assurance}${editable?listingImageControls():''}</div>`;
}
function listingIdentityConfirmation() {
  const image = listingImage();
  const busy = ['loading','uploading'].includes(listingCapture.state);
  const message = listingCapture.message || (image ? listingImageSourceLabel() : 'We’ll capture the public page. You can replace the image.');
  queueMicrotask(() => { void ensureListingScreenshot(); });
  const visual=image?`<img data-listing-screenshot src="${esc(image)}" alt="Screenshot captured from your app" referrerpolicy="no-referrer" />`:busy?`<div class="listing-capture-placeholder" aria-label="Website preview is loading"><span></span><span></span><span></span></div>`:`<div class="listing-capture-fallback" role="img" aria-label="Website preview unavailable"><strong>Preview unavailable</strong><span>${esc(message)}</span></div>`;
  return `<div class="listing-identity-confirmation">${visual}<div class="listing-identity-tools"><p role="status" aria-live="polite">${esc(message)}</p><div><label class="secondary-button">${image?'Replace image':'Upload screenshot'}<input class="sr-only" type="file" data-listing-image-upload accept="image/png,image/jpeg,image/webp"></label><button type="button" class="secondary-button" data-listing-capture ${busy?'disabled':''}>${busy?'Preparing…':'Refresh preview'}</button></div></div></div>`;
}
function listingSettingsPage() {
  if (!window.CW_SERVER && !state.session) return listingAccountPage();
  if (!state.session) return `<section class="page-shell listing-review"><h1>Loading your account…</h1></section>`;
  if (!state.session.authenticated) return listingAccountPage();
  const name = esc(state.session.user?.displayName || 'a TryMyBuild member');
  const hasServer = !!listingDraft.serverId;
  const status = listingDraft.serverStatus;
  const statusNote = !hasServer ? 'Your answers are saved on this device only.'
    : status === 'in_review' ? 'Ready to publish. Choose Publish my app to appear in the catalog.'
    : status === 'published' ? 'Published and publicly discoverable.'
    : status === 'unpublished' ? 'Unpublished. Hidden from the catalog until you submit it again.'
    : 'Saved to your account as a private draft. Only you can see it.';
  const appUpdates = hasServer ? `<section class="cw-panel listing-app-updates"><h2>App updates</h2><p>Share what changed and let visitors know which version they should try.</p><a class="secondary-button" href="/dashboard/builds?project=${encodeURIComponent(listingDraft.serverSlug)}">Manage updates</a></section>` : '';
  const invitePanel = status === 'published' ? `<section class="cw-panel tester-handoff"><p class="eyebrow">Your next step</p><h2>Invite friends or specific people to try your app</h2><p>Choose how you want to reach someone. Ask them to try one clear task and tell you what happened.</p><div class="tester-handoff-actions"><details class="invite-send-menu"><summary class="primary-button">Send an invite</summary><div class="invite-send-options"><button type="button" data-invite-project="${esc(listingDraft.serverSlug)}" data-invite-mode="email">Send by email</button><button type="button" data-copy-feedback-link="${esc(listingDraft.serverSlug)}">Copy invitation link</button><button type="button" data-invite-project="${esc(listingDraft.serverSlug)}" data-invite-mode="member">Ask a TryMyBuild member</button></div></details><a class="tester-feedback-link" href="/projects/${encodeURIComponent(listingDraft.serverSlug)}?invite=1">View feedback</a><p data-copy-feedback-status role="status"></p></div><p class="tester-audience-help"><a href="/guides/first-app-testers">Not sure whom to invite? Start here →</a></p></section>` : '';
  const publishes = status === 'published' || listingDraft.sharingPreference === 'public';
  const primaryAction = status === 'published'
    ? `<button class="primary-button listing-final-publish" type="submit" form="listing-settings-form" data-listing-save-publish>Save changes and view my app</button>`
    : `<button class="primary-button listing-final-save" type="submit" form="listing-settings-form" ${publishes?'hidden':''}>Save my app as a private draft</button><button class="primary-button listing-final-publish" type="submit" form="listing-settings-form" data-listing-save-publish ${publishes?'':'hidden'}>Publish my app and view it in the catalog</button>`;
  const finalActions = `<section class="listing-final-actions" data-listing-settings-actions><p role="status" data-listing-server-status>${esc(statusNote)}</p>${primaryAction}<details class="listing-more-actions"><summary>More options</summary><div><button type="button" data-listing-review>Return to the previous step</button><button type="button" data-listing-reset>Start over with a different app</button>${hasServer?`<a href="/dashboard?view=creator">Go to My apps</a>`:''}${status==='published'?'<button type="button" data-listing-unpublish>Unpublish this app</button>':''}</div></details><p class="privacy-note">${publishes?'Publishing adds the app to the public catalog and opens its catalog page. You can unpublish later.':'Your app stays private until you choose to publish it.'}</p></section>`;
  const editor = `<div class="listing-settings-editor"><form id="listing-settings-form" data-listing-settings>${sharingPreferenceFields()}${listingField('title', 'Confirm your app’s name', 'Your app’s name')}${listingField('url', 'Confirm your app’s link', 'https://your-app.com')}${listingCategoryPicker()}${listingPricingField()}${listingField('does','What does your app do?','Describe your app in a short sentence.',true)}${listingField('helps','How does it help people?','Explain the benefit in a short sentence.',true)}${listingField('firstTry','What should someone try first?','Suggest one action in a short sentence.',true)}${videoField()}<p data-video-status class="video-status" role="status"></p><p data-listing-status role="status"></p></form>${appUpdates}${invitePanel}${finalActions}</div>`;
  return `<section class="page-shell listing-review listing-settings-page"><header class="listing-settings-heading"><p class="eyebrow">Your app · Settings</p><h1>A few details before you share</h1><p>Signed in as ${name}. Everything here can be changed later.</p></header><div class="listing-settings-layout">${editor}<aside class="listing-live-preview" aria-label="Live app preview"><div class="listing-live-preview-heading"><p class="eyebrow">Live preview</p><span>Updates as you type</span></div>${listingPreview()}</aside></div></section>`;
}
function listingAccountPage() {
  if (state.session?.authenticated) return listingSettingsPage();
  return listingSignupPreview();
}
function sharePage() {
  return discover(true);
}
function listingJourney() {
  if (new URLSearchParams(location.search).get('after') === 'dashboard') return `<section class="listing-signup-handoff" aria-live="polite"><span class="listing-handoff-spinner" aria-hidden="true"></span><p class="eyebrow">Your account is ready</p><h1>Saving your app…</h1><p data-listing-status>We’re adding your private draft, then taking you to your dashboard.</p></section>`;
  if (listingSettings) return listingSettingsPage();
  if (listingStep === 0) return inlineListingForm();
  return listingSignupPreview();
}
function listingSignupPreview() {
  const preference=['private','public'].includes(listingDraft.sharingPreference)?listingDraft.sharingPreference:'private';
  listingDraft.sharingPreference=preference;
  const signIn='/auth/sign-in?next='+encodeURIComponent('listing-dashboard');
  const changeUrl='<button class="text-button listing-change-url" type="button" data-listing-change-url>Use a different URL</button>';
  const saveControls=state.session?.authenticated
    ? `<div class="listing-save-block"><button class="primary-button listing-save-hero" type="button" data-listing-create-account>Save this app</button><div class="listing-save-secondary">${changeUrl}</div></div>`
    : `<div class="listing-save-block"><button class="primary-button listing-save-hero" type="button" data-listing-create-account>Save this app</button><div class="listing-save-secondary"><p class="listing-account-signin">Already have an account? <a href="${signIn}">Sign in</a></p><span aria-hidden="true">·</span>${changeUrl}</div></div>`;
  const testerPreview=!state.session?.authenticated?`<section class="guest-tester-preview" aria-labelledby="guest-tester-title"><div class="guest-tester-copy"><p class="eyebrow">After you publish</p><h2 id="guest-tester-title">People ready to test your app</h2><p>Invite members who volunteered to exchange thoughtful feedback. You choose who to contact.</p><small>Public, opted-in profiles · Invitations require an account</small></div><div class="guest-tester-list" data-guest-tester-preview><p role="status">Finding available testers…</p></div></section>`:'';
  const founderNoteKey=`tmb-listing-founder-dismissed:${String(listingDraft.url||'new-app').trim().toLowerCase()}`;
  const founderNote=founderConversation('“Sharing your app with the world takes courage, and it matters. Taking the first step is usually the hardest.”',founderNoteKey,'listing-founder-note');
  return `<section class="page-shell listing-review listing-signup-preview"><header class="listing-preview-heading"><p class="eyebrow">Your app preview</p><h1>Congratulations—your app has started.</h1>${founderNote}</header><div class="listing-preview-conversion"><div>${listingPreview(false)}</div><aside class="listing-preview-decision"><p class="eyebrow">Before you save</p><h2>Who should see it?</h2>${listingJourneyVisibility()}<p class="listing-visibility-assurance">${preference==='public'?'Public when ready. We’ll save it privately until you finish the details and publish.':'Keep it private. Only you will see this draft in your dashboard.'}</p>${saveControls}<p data-listing-account-status role="status" aria-live="polite"></p></aside></div>${testerPreview}</section>`;
}

function loadGuestTesterPreview(){
 const target=document.querySelector('[data-guest-tester-preview]');if(!target)return;
 guestTesterPreviewPromise ||= fetch('/api/tester-preview').then(response=>response.ok?response.json():Promise.reject()).then(data=>Array.isArray(data.testers)?data.testers:[]);
 guestTesterPreviewPromise.then(testers=>{
  if(!target.isConnected)return;
  target.innerHTML=testers.length?testers.map(t=>{const initials=String(t.name||'Member').split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase();return `<article><a href="/people/${encodeURIComponent(t.slug)}" target="_blank" rel="noopener">${t.avatar?`<img src="${esc(t.avatar)}" alt="">`:`<span aria-hidden="true">${esc(initials)}</span>`}<strong>${esc(t.name)}</strong></a><small>${esc(t.label||'TryMyBuild member')}</small><p>${esc(t.bio||'Ready to exchange thoughtful feedback with another creator.')}</p></article>`;}).join(''):'<p role="status">New testers are joining. You can also invite people you already know after publishing.</p>';
 }).catch(()=>{if(target.isConnected)target.innerHTML='<p role="status">Tester profiles are temporarily unavailable. You can still save your app privately.</p>';});
}
document.addEventListener('input', event => {
  const field = event.target.closest('[data-listing-field]');
  if (field) { const changed = listingDraft[field.dataset.listingField] !== field.value; listingDraft[field.dataset.listingField] = field.value; if (changed && field.dataset.listingField === 'url') invalidateListingCapture(); if(changed && field.dataset.listingField === 'image') listingDraft.imageData = ''; saveListingDraft(); if (changed) refreshListingPreview(); }
  const category = event.target.closest('[data-listing-category-custom]');
  if (category) { listingDraft.category = category.value; category.setCustomValidity(normalizeCategory(category.value)?'':'Enter a short, recognizable category name.'); saveListingDraft(); refreshListingPreview(); }
});
document.addEventListener('change', event => {
  const field = event.target.closest('[data-listing-field]');
  if (field) { const changed = listingDraft[field.dataset.listingField] !== field.value; listingDraft[field.dataset.listingField] = field.value; if (changed && field.dataset.listingField === 'url') invalidateListingCapture(); if(changed && field.dataset.listingField === 'image') listingDraft.imageData = ''; saveListingDraft(); if (changed) refreshListingPreview(); }
  const choice = event.target.closest('[data-listing-category-choice]');
  if (choice) {
    listingCategoryOtherOpen = choice.value === '__other__';
    if (!listingCategoryOtherOpen) listingDraft.category = normalizeCategory(choice.value);
    else if (categoryCatalog.some(c=>c.name.toLowerCase()===normalizeCategory(listingDraft.category).toLowerCase())) listingDraft.category = '';
    saveListingDraft(); renderMenuChange('[data-listing-category-choice]');
  }
  const category = event.target.closest('[data-listing-category-custom]');
  if (category) {
    const normalized = normalizeCategory(category.value);
    if (normalized) { listingDraft.category = normalized; category.value = normalized; saveListingDraft(); }
  }
});
function markListingFieldsForAttention(form) {
  form.dataset.validationAttempted = 'true';
  let firstInvalid = null;
  form.querySelectorAll('[data-listing-field]').forEach(field => {
    const key = field.dataset.listingField;
    const invalid = ['does','helps','firstTry'].includes(key)
      ? !CWListingRules.valid(field.value)
      : key === 'url' ? !listingUrl(field.value) : !field.validity.valid;
    field.setAttribute('aria-invalid', String(invalid));
    if (invalid && !firstInvalid) firstInvalid = field;
  });
  return firstInvalid;
}
document.addEventListener('invalid', event => {
  const form = event.target.closest('[data-listing-step], [data-listing-settings]');
  if (form) markListingFieldsForAttention(form);
}, true);
document.addEventListener('input', event => {
  const form = event.target.closest('[data-listing-step], [data-listing-settings]');
  if (form?.dataset.validationAttempted) markListingFieldsForAttention(form);
});
document.addEventListener('submit', event => {
  const form = event.target.closest('[data-discovery-entry]');
  if (!form) return;
  event.preventDefault();
  const { url } = updateHomepageEntry(form);
  window.CWAnalytics?.urlAttempt(Boolean(url));
  if (!url) {
    form.querySelector('[data-entry-status]').textContent = 'Enter your app’s web address, or browse the apps below.';
    return;
  }
  const different = listingDraft.url && listingUrl(listingDraft.url) !== url;
  if (different && !confirm('Start a listing for this URL? This replaces the draft saved on this device. Listings saved to your account stay unchanged.')) return;
  if (different) { invalidateListingCapture(); resetListingDraft(); }
  listingDraft.url = url;
  if (!listingDraft.title.trim()) listingDraft.title = listingNameFromUrl(url);
  if (!saveListingDraft()) { form.querySelector('[data-entry-status]').textContent = 'This browser cannot keep your draft through sign-in. Open TryMyBuild in Safari or Chrome, or enable site storage, then try again.'; return; }
  if (!['private','public'].includes(listingDraft.sharingPreference)) listingDraft.sharingPreference='private';
  listingSettings = false; listingStep = 1; state.route = 'share'; state.listingInProgress = true; state.entryMode = 'list';
  void ensureListingScreenshot(); render(true);
});
document.addEventListener('submit', event => {
  const form = event.target.closest('[data-listing-step], [data-listing-settings]');
  if (!form) return;
  event.preventDefault();
  const publishAfterSave = Boolean(event.submitter?.matches?.('[data-listing-save-publish]'));
  const status = form.querySelector('[data-listing-status]');
  const firstInvalidField = markListingFieldsForAttention(form);
  const journeyFields = {0:['url'],1:['title'],2:['does'],3:['helps'],4:['firstTry']};
  const fields = form.hasAttribute('data-listing-settings') ? ['title','url','does','helps','firstTry'] : (journeyFields[listingStep] || []);
  if (fields.some(key => !listingDraft[key].trim())) { status.textContent = 'Please add a short answer to each field.'; return; }
  if ((form.hasAttribute('data-listing-settings') ? ['does','helps','firstTry'] : fields).some(key=>['does','helps','firstTry'].includes(key)&&!CWListingRules.valid(listingDraft[key],key))) { status.textContent='Add a short answer within the character limit before continuing.'; firstInvalidField?.focus(); return; }
  if (!listingUrl(listingDraft.url)) { status.textContent = 'Enter a complete http or https project link.'; return; }
  if (form.hasAttribute('data-listing-settings')) {
    const normalizedCategory = normalizeCategory(listingDraft.category);
    if (!normalizedCategory) { status.textContent = 'Choose a category or enter a short, recognizable category name.'; return; }
    listingDraft.category = normalizedCategory;
  }
  if (!saveListingDraft()) { status.textContent = 'Your draft is still on this page, but could not be saved for sign-in. Keep this tab open and enable site storage, then try again.'; return; }
  if (form.hasAttribute('data-listing-settings')) {
    if (window.CW_SERVER && state.session?.authenticated) {
      // Material changes return a live listing to a private draft — warn first.
      if (!publishAfterSave && (listingDraft.serverStatus === 'published' || listingDraft.serverStatus === 'in_review') &&
          !confirm('Saving changes takes this listing out of the public catalog. Choose Publish my app afterward to make the update public immediately. Continue?')) {
        status.textContent = 'No changes saved.'; return;
      }
      status.textContent = publishAfterSave ? 'Saving and publishing your app…' : 'Saving to your account…';
      const action = publishAfterSave ? publishServerListing(status) : saveServerListing(status);
      action.then(() => { if (!publishAfterSave) { status.textContent = 'Saved to your account. This listing is a private draft; publish it when you’re ready.'; render(); } })
        .catch(error => { status.textContent = error.message || 'Could not save to your account. Your on-device draft is kept.'; });
    } else {
      status.textContent = 'Draft settings saved on this device. Your project has not been published.';
    }
    return;
  }
  if (listingStep === 0) { if (!listingDraft.title.trim()) listingDraft.title = listingNameFromUrl(listingDraft.url); saveListingDraft(); void ensureListingScreenshot(); }
  listingStep = 1; render();
});

// Server-backed listing persistence. The on-device draft is never cleared until the server confirms,
// and the account is only ever attached after an explicit action by the signed-in creator.
async function saveServerListing(statusEl) {
  if (listingDraft.accountOwner && listingDraft.accountOwner !== state.session?.user?.id) throw new Error('This draft belongs to another account. Open a project from My apps or choose Start over.');
  if (listingDraft.video && !CWMedia.videoUrl(listingDraft.video)) throw new Error('Use a YouTube, Vimeo, or Loom video URL or iframe embed.');
  const currentUrl=listingUrl(listingDraft.url);
  // URL changes refresh captured previews, while owner uploads remain untouched unless the owner
  // explicitly chooses Refresh preview. Failed captures leave the current saved image in place.
  if(currentUrl&&listingDraft.imageMode!=='upload'&&listingDraft.imageSourceUrl!==currentUrl)await ensureListingScreenshot(true);
  const body = { action: 'save', title: listingDraft.title, url: listingDraft.url, does: listingDraft.does, helps: listingDraft.helps, firstTry: listingDraft.firstTry, sharingPreference: listingDraft.sharingPreference, category: normalizeCategory(listingDraft.category), pricing: listingDraft.pricing, stage: listingDraft.stage, video: listingDraft.video };
  if (listingDraft.serverId) body.id = listingDraft.serverId;
  else {
    // Stable per-draft identity → retrying a create returns the same project instead of duplicating it.
    if (!listingDraft.clientToken) { listingDraft.clientToken = (self.crypto && crypto.randomUUID) ? crypto.randomUUID() : `t-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`; saveListingDraft(); }
    body.clientToken = listingDraft.clientToken;
  }
  const res = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok || !data.project) throw new Error(data.error || 'Could not save to your account.');
  listingDraft.serverId = data.project.id; listingDraft.serverSlug = data.project.slug; listingDraft.serverStatus = data.project.status; listingDraft.imported = 'yes'; listingDraft.accountOwner = state.session?.user?.id || '';
  saveListingDraft();
  if (listingDraft.imageData && listingDraft.imageUploadedFor !== data.project.slug) {
    if (statusEl) statusEl.textContent = 'Saving your screenshot…';
    const source=listingDraft.imageMode==='automatic'?'captured':'uploaded';
    const up = await fetch('/api/project-image/' + encodeURIComponent(data.project.slug), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: listingDraft.imageData, source, sourceUrl: source==='captured'?listingDraft.imageSourceUrl:'', capturedAt: source==='captured'?listingDraft.imageCapturedAt:'' }) });
    const upData = await up.json();
    if (!up.ok) throw new Error(upData.error || 'Your text saved, but the screenshot upload failed. Please retry.');
    listingFailedImage='';listingDraft.image=upData.preview||listingDraft.image;listingDraft.imageData='';listingDraft.imageMode=upData.previewSource==='captured'?'automatic':upData.previewSource==='studio'?'studio':'upload';listingDraft.imageSourceUrl=upData.previewSourceUrl||listingDraft.imageSourceUrl;listingDraft.imageCapturedAt=upData.previewCapturedAt||listingDraft.imageCapturedAt;setListingImageHistory(upData.previewHistory);
    listingDraft.imageUploadedFor = data.project.slug; saveListingDraft();
  }
  // Trigger the one-time welcome only after the draft and any captured preview are safely stored,
  // so its completion numbers match the dashboard the creator is about to see.
  await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'welcome', id: data.project.id }), keepalive: true }).catch(() => {});
  return data.project;
}

async function publishServerListing(statusEl) {
  if (listingDraft.sharingPreference && listingDraft.sharingPreference !== 'public' && listingDraft.serverStatus !== 'published') throw new Error('Choose Publicly in sharing preferences before publishing.');
  await saveServerListing(statusEl);
  if (statusEl) statusEl.textContent = 'Publishing your app…';
  const res = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'submit', id: listingDraft.serverId }) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Could not publish your app.');
  listingDraft.serverStatus = data.project.status;
  listingDraft.serverSlug = data.project.slug || listingDraft.serverSlug;
  saveListingDraft();
  location.assign('/?catalog=' + encodeURIComponent(listingDraft.serverSlug));
  return data.project;
}

document.addEventListener('click', async event => {
  const saveBtn = event.target.closest('[data-listing-save-server]');
  const publishBtn = event.target.closest('[data-listing-publish]');
  const unpublishBtn = event.target.closest('[data-listing-unpublish]');
  if (!saveBtn && !publishBtn && !unpublishBtn) return;
  event.preventDefault();
  const statusEl = document.querySelector('[data-listing-server-status]') || document.querySelector('[data-listing-status]');
  const button = saveBtn || publishBtn || unpublishBtn;
  button.disabled = true;
  try {
    if (saveBtn) { await saveServerListing(statusEl); }
    else if (publishBtn) { await publishServerListing(statusEl); return; }
    else if (unpublishBtn) { const res = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'unpublish', id: listingDraft.serverId }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Could not update.'); listingDraft.serverStatus = data.project.status; saveListingDraft(); }
    render();void loadDailyComments();
  } catch (error) { if (statusEl) statusEl.textContent = error.message || 'That did not work. Your draft is safe; please try again.'; button.disabled = false; }
});
document.addEventListener('click', event => {
  const stage = event.target.closest('[data-listing-stage]');
  if (stage) { listingDraft.stage = stage.dataset.listingStage; saveListingDraft(); render(); }
  if (event.target.closest('[data-listing-change-url]')) { event.preventDefault(); startFreshListingUrl(); return; }
  if (event.target.closest('[data-listing-back]')) { listingStep = Math.max(0,listingStep-1); render(); }
  if (event.target.closest('[data-listing-review]')) { listingSettings = false; listingStep = 7; state.route = 'share'; render(); }
  if (event.target.closest('[data-listing-decide-later]')) { listingDraft.sharingPreference = 'not_sure'; saveListingDraft(); listingStep = 7; render(); }
  if (event.target.closest('[data-listing-share]')) {
    if (!saveListingDraft()) { document.querySelector('[data-listing-status]').textContent = 'Keep this tab open. Enable site storage before signing in so your draft can be restored.'; return; }
    if (state.session?.authenticated) { listingSettings = true; void saveServerListing().then(() => render()).catch(error => { const el = document.querySelector('[data-listing-status]'); if (el) el.textContent = error.message; }); } else listingStep = 8;
    render();
  }
});

function shareFrame(title, copy, body, nextLabel = "Continue") {
  const progress = ((state.creatorStep + 1) / 6) * 100;
  const visual = state.creatorStep === 3 ? `<aside class="share-visual share-visual-intro"><div class="share-visual-copy"><p class="eyebrow">For people who make things</p><h2>A small difference can mean a lot.</h2></div><div class="share-evidence"><p>“Focus on the user’s problem rather than possible solutions.”</p><p class="share-evidence-source">— GOV.UK Service Manual, guidance on understanding user needs. <a href="https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs" target="_blank" rel="noopener noreferrer">Source</a></p></div><img src="assets/illustrations/creatorworks-small-difference-v1.png" width="1536" height="1024" alt="The creator imagines someone feeling relieved after completing an everyday task with his project." /><p class="share-reassurance"><strong>What would a good experience look like?</strong> A little time saved, a frustrating task made easier, or something enjoyable created. Start with what you hope will happen—real feedback will help you find out.</p></aside>` : state.creatorStep === 2 ? `<aside class="share-visual share-visual-intro"><div class="share-visual-copy"><p class="eyebrow">For people who make things</p><h2>Someone you know might be glad you asked.</h2></div><div class="share-evidence"><p>We tend to underestimate how willing people are to help—and overestimate the inconvenience.</p><p class="share-evidence-source">Research by Xuan Zhao and Nicholas Epley, 2022. <a href="https://pubmed.ncbi.nlm.nih.gov/36067802/" target="_blank" rel="noopener noreferrer">Source</a></p></div><img src="assets/illustrations/creatorworks-reach-out-v1.png" width="1536" height="1024" alt="A hopeful creator holds his phone and imagines reaching out to a friend." /><p class="share-reassurance"><strong>Start with someone you can talk to.</strong> A friend can do more than leave a review—you can ask what confused them, hear why, and try an improvement together. Choose someone who might actually use your project, and invite honesty over encouragement.</p></aside>` : state.creatorStep === 1 ? `<aside class="share-visual share-visual-intro"><div class="share-visual-copy"><p class="eyebrow">For people who make things</p><h2>Let real use shape what comes next.</h2></div><div class="share-evidence"><p>“The feedback you get from engaging directly with your earliest users will be the best you ever get.”</p><p class="share-evidence-source">— Paul Graham, <a href="https://paulgraham.com/ds.html" target="_blank" rel="noopener noreferrer">Do Things That Don’t Scale</a>, 2013.</p></div><img src="assets/illustrations/creatorworks-first-user-v1.png" width="1536" height="1024" alt="The creator takes notes while an early user tries his project on a laptop." /><p class="share-reassurance"><strong>Start small. Learn from someone using what you’ve made.</strong> Their experience can reveal what works, what’s confusing, and what to improve next.</p></aside>` : state.creatorStep === 0 ? `<aside class="share-visual share-visual-intro"><div class="share-visual-copy"><p class="eyebrow">For people who make things</p><h2>You have an idea.<br>How do you know if it’s good?</h2></div><div class="share-evidence"><p><strong>42% of failed startups said people didn’t need their product.</strong></p><p class="share-evidence-source">Based on 101 failed startups studied by CB Insights. <a href="https://s3-us-west-2.amazonaws.com/cbi-content/research-reports/The-20-Reasons-Startups-Fail.pdf" target="_blank" rel="noopener noreferrer" aria-label="Read the CB Insights startup failure study (opens in a new tab)">Source</a></p></div><img src="assets/illustrations/creatorworks-idea-v1.png" width="1536" height="1024" alt="A smiling creator at his laptop imagines an idea, shown as a lightbulb in a thought bubble." /><p class="share-reassurance"><strong>You don’t have to figure it out alone.</strong> Share what you’re making with real people, hear what helps, and discover what to improve.</p></aside>` : `<aside class="share-visual"><div class="share-visual-copy"><p class="eyebrow">For people who make things</p><h2>You do not have to sell it yet.</h2><p>Share it with a few people. Learn what truly helps. Improve it with confidence.</p></div><img src="assets/illustrations/creatorworks-creator-benefit-v2.png" alt="A creator shares an early product, learns from trusted people, and improves it before selling." /></aside>`;
  return `<div class="share-layout${state.creatorStep < 4 ? " share-layout-intro" : ""}">${visual}<div class="share-work"><div class="share-progress"><span style="width:${progress}%"></span></div><p class="eyebrow">${state.creatorStep >= 2 && state.creatorStep <= 3 ? "Your project" : "Your private workspace"} · ${state.creatorStep + 1} of 6</p><h1>${title}</h1><p class="share-copy">${copy}</p>${body}<div class="form-actions${state.creatorStep < 4 ? " share-start-actions" : ""}">${state.creatorStep > 3 ? `<button class="secondary-button" data-share-back>Back</button>` : ""}<button class="primary-button" data-share-next>${nextLabel}</button>${state.creatorStep === 0 ? `<button type="button" class="share-browse-link" data-route="discover">Browse other projects</button>` : state.creatorStep > 0 && state.creatorStep < 4 ? `<button type="button" class="share-browse-link" data-share-back>Back</button>` : ""}</div><p class="privacy-note">🔒 ${state.creatorStep === 3 ? "Your best guess is enough for now." : state.creatorStep === 2 ? "No invitation is sent and nothing is published at this step." : "Private until you choose otherwise. Your work remains yours."}</p></div></div>`;
}

function shareStart() {
  return shareFrame("What are you making?", "Start with the place where someone can experience it.", `<label class="big-input">Project link<input data-creator-field="url" value="${esc(state.creator.url)}" placeholder="https://your-project.com" /></label><button class="drop-zone" data-demo-drop><span>＋</span><strong>Or add a safe preview</strong><small>Screenshot, short video, or public description</small></button>`, "I’m ready");
}
function shareStage() {
  const options = [
    ["I’m still shaping it", "Still taking shape", "I have an idea or early work, but nothing people can try yet."],
    ["Someone can try it", "Ready for a first try", "I have a working version someone can explore."],
    ["People already use it", "Being tested by early users", "A few people are using it and helping me improve it."],
    ["Finished and launched", "Finished and launched", "My project is publicly available, and I’m looking for feedback."]
  ];
  const choices = `<div class="choice-grid stage-choices" role="group" aria-label="Project stage">${options.map(([value, label, description]) => `<button type="button" class="choice-button ${value === state.creator.stage ? "is-selected" : ""}" aria-pressed="${value === state.creator.stage}" data-creator-choice="stage" data-value="${esc(value)}"><span aria-hidden="true">${value === state.creator.stage ? "✓" : ""}</span><div><strong>${label}</strong><small>${description}</small></div></button>`).join("")}</div>`;
  return shareFrame("What stage is your project at?", "Choose the closest match. It’s okay if you’re still figuring things out.", choices, "Continue");
}
function shareAudience() {
  return shareFrame("Anyone come to mind?", "If someone comes to mind, write their first name. You don’t have to predict their answer—or choose anyone right now.", `<label class="big-input">Their first name · Optional<input data-creator-field="participant" value="${esc(state.creator.participant)}" maxlength="60" placeholder="For example: Alex" aria-describedby="share-name-hint" /></label><p class="share-name-hint" id="share-name-hint">You can leave this blank and continue.</p><div class="share-optional-note"><strong>No one comes to mind? You can still move forward.</strong><p>List your project for others to discover, and decide later who you’d like to invite.</p></div>`, "Continue");
}
function shareBenefit() {
  const options = ["Save time", "Make a task easier", "Create or express something", "Stay organized", "Make a decision", "Learn something new", "Have fun or connect with others", "Something else"];
  const legacy = { "Save them time": "Save time", "Make something easier": "Make a task easier", "Help them create": "Create or express something", "Keep them organized": "Stay organized", "Help them decide": "Make a decision" };
  const selected = legacy[state.creator.benefit] || state.creator.benefit;
  const choices = `<div class="choice-grid benefit-choices" role="group" aria-label="Main project benefit">${options.map(option => `<button type="button" class="choice-button ${option === selected ? "is-selected" : ""}" aria-pressed="${option === selected}" data-creator-choice="benefit" data-value="${esc(option)}"><span aria-hidden="true">${option === selected ? "✓" : ""}</span>${option}</button>`).join("")}</div>${selected === "Something else" ? `<label class="big-input benefit-other">In a few words · Optional<input data-creator-field="benefitOther" value="${esc(state.creator.benefitOther || "")}" maxlength="160" placeholder="For example: feel more confident" /></label>` : ""}`;
  return shareFrame("What do you hope your project helps people do?", "Choose the closest match. You can refine it as you learn.", choices, "Continue");
}
function shareInvitation() {
  return shareFrame("Who could try it first?", "Begin with one honest conversation—not a public launch.", `<label class="big-input">First person<input data-creator-field="participant" value="${esc(state.creator.participant)}" placeholder="Their first name" /></label><div class="invitation-preview"><span>Private invitation</span><p>“I made something and thought of you. Would you try it and tell me what happened?”</p><small>One person · private link · not searchable</small></div>`, "Create my private invitation");
}
function shareComplete() {
  const name = state.creator.participant || "someone you trust";
  return shareFrame("You are ready for one honest conversation.", `Your work does not need to compete yet. Let ${esc(name)} experience it and tell you what is true.`, `<div class="completion-mark">✓</div><div class="completion-summary"><span>What happens next</span><strong>Share privately → Listen → Improve → Decide when you are ready</strong></div>`, "Return to the catalog");
}

function optionButtons(options, selected, field) {
  return `<div class="choice-grid">${options.map(option => `<button class="choice-button ${option === selected ? "is-selected" : ""}" data-creator-choice="${field}" data-value="${option}"><span>${option === selected ? "✓" : ""}</span>${option}</button>`).join("")}</div>`;
}

function accountPage() {
  if (window.CW_SERVER && state.session?.authenticated && new URLSearchParams(location.search).get('welcome') === '1') return optionalRecommendationsPage();
  if (window.CW_SERVER) return (state.session?.authenticated ? '<nav class="page-shell account-actions" aria-label="My workspaces"><a class="primary-button" href="/dashboard">For me →</a><a class="secondary-button" href="/dashboard?view=creator">Creator workspace →</a></nav>' : '') + serverAccountPage();
  return welcomeAccountPage();
}

function serverAccountPage() {
  const session = state.session;
  if (!session) return `<section class="account-hero"><h1>Your TryMyBuild</h1><p>Checking your sign-in…</p></section>`;
  if (!session.authenticated) return welcomeAccountPage();
  const person = session.user;
  return `<section class="page-shell feedback-page"><div class="feedback-card">${session.isAdmin ? '<p><a class="secondary-button" href="/admin">Administration →</a></p>' : ""}<p class="eyebrow">Your TryMyBuild</p><h1>Welcome, ${esc(person.displayName)}.</h1>${session.databaseReady ? `<form data-profile-form><div class="feedback-identity"><label>Your public name<input name="displayName" value="${esc(person.displayName)}" maxlength="60" required></label><label>How you describe yourself<input name="label" value="${esc(person.label || '')}" maxlength="60" placeholder="Musician, Parent, Engineer…"></label></div><label>A little about you<textarea name="bio" maxlength="500">${esc(person.bio || '')}</textarea></label><label class="profile-visibility"><input type="checkbox" name="isPublic" ${person.isPublic ? 'checked' : ''}> Make my profile public</label><p data-profile-status role="status"></p><button class="primary-button" type="submit">Save my profile</button></form>` : '<p>You are signed in. Profile saving is being connected; changes are not available yet.</p>'}<form action="/auth/sign-out" method="post"><button class="secondary-button" type="submit">Sign out</button></form><p>Not your account? Sign out first, then sign in or create an account with your own email.</p></div></section>`;
}

document.addEventListener('submit', async event => {
  if (!event.target.matches('[data-profile-form]')) return;
  event.preventDefault();
  const form = event.target;
  const values = new FormData(form);
  const status = form.querySelector('[data-profile-status]');
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = 'Saving…';
  try {
    const result = await fetch('/api/me', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({displayName: values.get('displayName'), label: values.get('label'), bio: values.get('bio'), isPublic: values.get('isPublic') === 'on'}) });
    const data = await result.json();
    if (!result.ok) throw new Error(data.error || 'Please try again.');
    state.session = await (await fetch('/api/me')).json();
    status.textContent = 'Your profile is saved.';
  } catch (error) { status.textContent = error.message || 'Your profile could not be saved.'; }
  finally { button.disabled = false; }
});

function renderMenuChange(selector) {
  const before = document.querySelector(selector);
  const top = before?.getBoundingClientRect().top;
  const scrollY = window.scrollY, scrollX = window.scrollX;
  render(true);
  const after = document.querySelector(selector);
  after?.focus({preventScroll:true});
  // Anchor to the control, since filtering can change the content height above it.
  const delta = top !== undefined && after ? after.getBoundingClientRect().top - top : 0;
  window.scrollTo({left:scrollX, top:after && top !== undefined ? window.scrollY + delta : scrollY, behavior:'instant'});
}
let homepageEntryAutofocusDone = false;
function focusHomepageEntry() {
  if (homepageEntryAutofocusDone) return;
  requestAnimationFrame(() => {
    if (homepageEntryAutofocusDone) return;
    const input = document.querySelector('.discovery-hero-action:not(.listing-entry-header) [data-app-link-entry]');
    if (!input || input.value || !matchMedia('(hover: hover) and (pointer: fine)').matches) { homepageEntryAutofocusDone = true; return; }
    if (document.querySelector('dialog[open]')) return;
    if (document.activeElement !== document.body) { homepageEntryAutofocusDone = true; return; }
    homepageEntryAutofocusDone = true;
    input.focus({preventScroll:true});
  });
}
let catalogGuideShown = false;
let catalogGuideCleanup = () => {};
function mountCatalogGuide() {
  catalogGuideCleanup();
  const sticker = app.querySelector('.catalog-first-apps-sticker');
  if (!sticker || catalogGuideShown) return;
  const categories = sticker.closest('.discovery-categories');
  const quote = app.querySelector('.founder-banner') || app.querySelector('.discovery-hero');
  const startScroll = window.scrollY;
  let previousScroll = startScroll;
  let hideTimer;
  const onScroll = () => {
    const currentScroll = window.scrollY;
    const scrollingDown = currentScroll > previousScroll;
    previousScroll = currentScroll;
    if (!scrollingDown || currentScroll - startScroll < 24 || document.querySelector('dialog[open], .detail-dialog')) return;
    const categoryTop = categories.getBoundingClientRect().top;
    if (categoryTop < 72 || categoryTop > window.innerHeight - 36) return;
    if (quote && quote.getBoundingClientRect().bottom > window.innerHeight * .75) return;
    catalogGuideShown = true;
    window.removeEventListener('scroll', onScroll);
    sticker.classList.add('is-revealed');
    hideTimer = window.setTimeout(() => sticker.classList.remove('is-revealed'), 2000);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  catalogGuideCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.clearTimeout(hideTimer);
  };
}
function render(preserveScroll = false) {
  const focusedSearch = document.activeElement?.matches('[data-app-link-entry]') ? { start: document.activeElement.selectionStart, end: document.activeElement.selectionEnd } : null;
  closeProductDetail(false);
  const routes = { discover, community: communityPage, profile: profilePage, feedback: feedbackPage, share: sharePage, account: accountPage, about: aboutPage, contact: contactPage };
  const content = (routes[state.route] || discover)();
  const listingPanel = app.querySelector('.listing-entry-panel');
  if (listingPanel && (state.route === 'share' || (state.route === 'discover' && homeView === 'test'))) {
    // Advance only the form: keep the familiar navigation in place through every step.
    const template = document.createElement('template');
    template.innerHTML = content;
    listingPanel.innerHTML = template.content.querySelector('.listing-entry-panel').innerHTML;
  } else app.innerHTML = content;
  syncQuoteVisibility();
  document.querySelectorAll(".site-nav [data-route]").forEach(button => button.classList.toggle("is-active", button.dataset.route === state.route));
  nav.classList.remove("is-open");
  menu?.setAttribute("aria-expanded", "false");
  if (window.CW_SERVER) {
    document.querySelectorAll('[data-route="share"]').forEach(el => { el.hidden = false; });
    const profile = document.querySelector('.profile-button');
    if (profile) { profile.innerHTML = state.session?.authenticated ? avatar({ initials: (state.session.user?.displayName || 'M').slice(0,1).toUpperCase(), avatar: state.session.user?.avatar }) : state.session ? 'Sign in' : 'Checking account…';
    profile.setAttribute('aria-label', state.session?.authenticated ? 'My account' : 'Sign in to TryMyBuild');
    profile.classList.add('signed-out');
    profile.disabled = !state.session; }
    if(state.session) window.CWAccountMenu?.mount(state.session);
    if(state.session?.preferences) { state.personalization=state.session.preferences.personalization!==false;if(!state.preferencesHydrated){state.interests = new Set(state.session.preferences.interests || []);state.preferencesHydrated=true;} document.body.classList.toggle('hide-guidance', state.session.preferences.tips === false); }
  }
  const guestControls=document.querySelector('[data-guest-discovery]');
  if(guestControls){guestControls.hidden=!!state.session?.authenticated;guestControls.querySelector('input').checked=state.personalization;}
  if (focusedSearch) { const input = document.querySelector('[data-app-link-entry]'); input?.focus({preventScroll:true}); input?.setSelectionRange(focusedSearch.start, focusedSearch.end); }
  else if (!preserveScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  window.CWEntryIntro?.mount(app);
  loadGuestTesterPreview();
  focusHomepageEntry();
  mountCatalogGuide();
}

document.addEventListener('keydown', event => {
  if (!event.target.matches('[role="tab"][data-home-view]')) return;
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  selectHomeView(event.key === 'Home' ? 'find' : event.key === 'End' ? 'test' : event.target.dataset.homeView === 'find' ? 'test' : 'find');
});
document.addEventListener("click", async event => {
  const createAccount = event.target.closest('[data-listing-create-account]');
  if (createAccount) {
    event.preventDefault();
    const status = document.querySelector('[data-listing-account-status]');
    if (!saveListingDraft()) { status.textContent = 'Your draft is still on this page, but could not be saved for sign-in. Keep this tab open and enable site storage, then try again.'; return; }
    createAccount.disabled = true;
    createAccount.textContent = state.session?.authenticated ? 'Saving your app…' : 'Opening secure sign-up…';
    if (state.session?.authenticated) {
      try { const project=await saveServerListing(status); location.assign('/dashboard/overview?started='+encodeURIComponent(project.slug)); }
      catch(error) { status.textContent=error.message||'Your app could not be saved. Your draft is still here.';createAccount.disabled=false;createAccount.textContent='Save this app'; }
    }
    else location.assign('/auth/sign-in?signup=1&next=listing-dashboard');
    return;
  }
  const entryMode = event.target.closest('[data-entry-mode]');
  if (entryMode) {
    const searching = entryMode.dataset.entryMode === 'search';
    state.listingInProgress = true;
    state.entryMode = searching ? 'search' : 'list';
    state.route = searching ? 'discover' : 'share';
    homeView = searching ? 'find' : 'test';
    renderMenuChange(searching ? '[data-app-link-entry]' : '[data-entry-mode="search"]');
    return;
  }
  const browseApps = event.target.closest('[data-browse-apps]');
  if (browseApps) {
    const panel = document.getElementById('home-panel');
    panel?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'});
    panel?.focus({preventScroll:true});
    return;
  }
  const tryApp = event.target.closest('[data-try-app]');
  if (tryApp) {
    armReturnFeedback(tryApp.dataset.tryApp);
    openedCatalogApps.add(tryApp.dataset.tryApp);
    document.querySelectorAll('[data-return-prompt]').forEach(prompt => {
      if (prompt.dataset.returnPrompt === tryApp.dataset.tryApp) {
        prompt.hidden = false;
      }
    });
  }

  const viewButton = event.target.closest('[data-home-view]');
  if (viewButton) { selectHomeView(viewButton.dataset.homeView); return; }
  const homeSection = event.target.closest('[data-home-section]');
  if (homeSection) {
    selectHomeView(homeSection.dataset.homeSection === 'home-community' ? 'test' : 'find'); return;
  }
  const verificationInfo = event.target.closest('[data-verification-info]');
  if (verificationInfo) {
    const expanded = verificationInfo.getAttribute('aria-expanded') !== 'true';
    verificationInfo.setAttribute('aria-expanded', String(expanded));
    document.getElementById(verificationInfo.getAttribute('aria-controls')).hidden = !expanded;
    return;
  }
  if (event.target.closest("[data-detail-back]")) { backProductDetail(); return; }
  if (event.target.closest("[data-detail-close]")) { closeProductDetail(); return; }
  const profile = event.target.closest("[data-profile]");
  if (profile) { state.profileSlug = profile.dataset.profile; if(window.CW_SERVER && !state.profileSlug.startsWith("creator-"))window.CWPanels.open("/people/"+encodeURIComponent(state.profileSlug),"profile"); else window.CWPanels.show(profilePage(),"profile"); return; }
  const route = event.target.closest("[data-route]");
  if (route?.dataset.route === 'account' && window.CW_SERVER) {
    event.preventDefault();
    location.assign(state.session?.authenticated ? '/dashboard/overview' : '/auth/sign-in?signup=1&next=%2Fdashboard%2Foverview');
    return;
  }
  if (route) { event.preventDefault(); state.route = route.dataset.route; if (state.route === 'share') homeView = 'test'; if (state.route === 'discover') homeView = 'find'; render(); const heading=app.querySelector('h1'); if(heading)heading.tabIndex=-1; (heading || app).focus({preventScroll:true}); return; }
  const productButton = event.target.closest("[data-product]");
  if (productButton) {
    const product = projects.find(item => item.slug === productButton.dataset.product);
    if(product)trackCategoryInterest(product.category);
    if (product && productButton.closest('.cw-overlay')) {
      window.CWPanels.show(projectPanel(product), 'project');
      mountDrawerConversation([...document.querySelectorAll('.cw-overlay [data-public-project]')].at(-1));
      return;
    }
    if (state.route !== "discover") { state.route = "discover"; state.category = "All"; state.query = ""; render(); }
    openProductDetail(product, productButton);
    return;
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) { selectDiscussionCategory(categoryButton.dataset.category); state.query = ""; state.route = "discover"; render(); return; }
  const categoryFilter = event.target.closest("[data-category-filter]");
  if (categoryFilter) { selectDiscussionCategory(categoryFilter.dataset.categoryFilter); trackCategoryInterest(state.category); return; }
  const interest = event.target.closest("[data-interest]");
  if (interest) {
    state.interests.has(interest.dataset.interest) ? state.interests.delete(interest.dataset.interest) : state.interests.add(interest.dataset.interest);
    localStorage.setItem("creatorworks-interests", JSON.stringify([...state.interests]));
    render();
    return;
  }
  const save = event.target.closest("[data-save]");
  if (save) {
    const wasSaved = state.saved.has(save.dataset.save);
    if (window.CW_SERVER) {
      if (!state.session?.authenticated) { window.CWJoin.offer({action:'save',slug:save.dataset.save,project:save.closest('.detail-dialog')?save.dataset.save:undefined,browse:{category:state.category,query:state.query,price:state.price,sort:state.sort,creatorType:state.creatorType,verifiedOnly:state.verifiedOnly}}); return; }
      save.disabled = true;
      try {
        const response = await fetch('/api/saved', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: save.dataset.save, saved: !wasSaved }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
      } catch (error) { save.textContent = error.message || 'Could not save. Try again.'; save.disabled = false; return; }
      save.disabled = false;
    }
    wasSaved ? state.saved.delete(save.dataset.save) : state.saved.add(save.dataset.save);
    const savedProject = projects.find(project => project.slug === save.dataset.save);
    if (savedProject) savedProject.saveCount = Math.max(0, projectSaveCount(savedProject) + (wasSaved ? -1 : 1));
    localStorage.setItem("creatorworks-saved", JSON.stringify([...state.saved]));
    if (save.closest(".detail-dialog")) {
      const isSaved = state.saved.has(save.dataset.save);
      save.textContent = isSaved ? "♥ Saved" : "♡ Save";
      save.classList.toggle("is-saved", isSaved);
      document.querySelectorAll(`[data-save="${save.dataset.save}"]:not(.detail-dialog *)`).forEach(button => {
        button.classList.toggle("is-saved", isSaved);
        button.textContent = button.classList.contains("save-button") ? (isSaved ? "♥" : "♡") : (isSaved ? "♥ Saved" : "♡ Save");
      });
    } else render();
    return;
  }
  if (event.target.closest("[data-clear-search]")) { state.query = ""; state.category = "All"; state.price = 'all'; state.creatorType = 'all'; state.verifiedOnly = false; render(); return; }
  const feedback = event.target.closest("[data-feedback]");
  if (feedback && window.CW_SERVER) { location.href = '/tell/' + encodeURIComponent(feedback.dataset.feedback); return; }
  if (feedback) { state.selected = projects.find(product => product.slug === feedback.dataset.feedback); state.route = "feedback"; render(); return; }
  if (event.target.closest("[data-feedback-submit]")) {
    const card = event.target.closest(".feedback-card");
    const response = card.querySelector("[data-feedback-response]").value.trim();
    const signals = [...card.querySelectorAll("[data-feedback-choice].is-selected")].map(button => button.textContent.trim());
    if (!response.trim()) { card.querySelector("[data-feedback-error]").textContent = "Add your observation."; return; }
    if (window.CW_SERVER) {
      if (!state.session?.authenticated) { saveProjectCommentDraft(state.selected.slug,response); window.CWJoin.offer({action:'comment',slug:state.selected.slug,project:state.selected.slug}); return; }
      const button = card.querySelector('[data-feedback-submit]');
      button.disabled = true;
      try {
        const result = await fetch('/api/experiences', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: state.selected.slug, response: response || signals.join('. ') }) });
        const data = await result.json();
        if (!result.ok) throw new Error(data.error);
        card.innerHTML = `<div class="thank-you"><span>✓</span><h1>Thank you for sharing.</h1><p>Your experience has been sent for review. It will appear in Community once approved.</p><button class="primary-button" data-route="discover">Keep discovering</button></div>`;
      } catch (error) { card.querySelector('[data-feedback-error]').textContent = error.message || 'Please try again.'; button.disabled = false; }
      return;
    }
    const author = card.querySelector("[data-feedback-name]").value.trim() || "Guest participant";
    const words = author.split(/\s+/).filter(Boolean);
    const initials = words.slice(0, 2).map(word => word[0]).join("").toUpperCase() || "G";
    state.communityPosts.unshift({ id: String(Date.now()), projectSlug: state.selected.slug, author, initials, label: card.querySelector("[data-feedback-label]").value.trim() || "TryMyBuild participant", response: response || signals[0], signals, createdAt: "Just now" });
    localStorage.setItem("creatorworks-community-posts", JSON.stringify(state.communityPosts));
    card.innerHTML = `<div class="thank-you"><span>✓</span><h1>Your experience is now part of this project’s story.</h1><p>It will appear in the local community prototype on this device.</p><div class="form-actions"><button class="secondary-button" data-product="${esc(state.selected.slug)}">Return to ${esc(state.selected.name)}</button><button class="primary-button" data-route="community">See the community</button></div></div>`;
    return;
  }
  const creatorChoice = event.target.closest("[data-creator-choice]");
  if (creatorChoice) { state.creator[creatorChoice.dataset.creatorChoice] = creatorChoice.dataset.value; render(); return; }
  if (event.target.closest("[data-share-back]")) { state.creatorStep = Math.max(0, state.creatorStep - 1); render(); return; }
  if (event.target.closest("[data-share-next]")) { if (state.creatorStep === 5) { state.route = "discover"; state.creatorStep = 0; } else state.creatorStep += 1; render(); return; }
  const choice = event.target.closest("[data-feedback-choice]");
  if (choice) choice.classList.toggle("is-selected");
  if (event.target.closest("[data-demo-drop]")) { const zone = event.target.closest("[data-demo-drop]"); zone.innerHTML = `<span>✓</span><strong>Safe preview ready</strong><small>Nothing is public yet</small>`; }
});

document.addEventListener('focusin', event => {
  if (document.querySelector('dialog[open]')) return;
  const drawer=document.querySelector('.detail-dialog');
  if (drawer && !drawer.contains(event.target)) drawer.querySelector('.detail-close')?.focus({preventScroll:true});
});

document.addEventListener("keydown", event => {
  if (event.defaultPrevented || document.querySelector('dialog[open]')) return;
  const dialog = document.querySelector(".detail-dialog");
  if (!dialog) return;
  if (event.key === "Escape") { event.preventDefault(); closeProductDetail(); return; }
  if (event.key !== "Tab") return;
  const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(element => element.getClientRects().length && !element.closest('[inert],[hidden]'));
  if (!focusable.length) { event.preventDefault(); dialog.focus(); return; }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
});

document.addEventListener("input", event => {
  if (event.target.matches("[data-app-link-entry]")) {
    updateHomepageEntry(event.target.closest('[data-discovery-entry]'));
  }
  if (event.target.matches("[data-creator-field]")) state.creator[event.target.dataset.creatorField] = event.target.value;
});

document.addEventListener("change", event => {

});

document.addEventListener("change", event => {
  if (event.target.matches("[data-category-select]")) { state.category = event.target.value; renderMenuChange('[data-category-select]'); }
  if (event.target.matches("[data-sort-select]")) { state.sort = event.target.value; renderMenuChange('[data-sort-select]'); }
  if (event.target.matches("[data-creator-type-select]")) { state.creatorType = event.target.value; renderMenuChange('[data-creator-type-select]'); }
  if (event.target.matches("[data-verified-select]")) { state.verifiedOnly = event.target.checked; renderMenuChange('[data-verified-select]'); }
  if (event.target.matches("[data-price-select]")) { state.price = event.target.value; renderMenuChange('[data-price-select]'); }
});

menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
});

// Replace the built-in prototype catalog with the authoritative server catalog (published listings).
// A newly approved listing therefore appears here without any rebuild or redeploy.
function hydrateCatalog(list) {
  if (!Array.isArray(list)) return;
  projects.length = 0;
  list.forEach((p, index) => {
    const category = normalizeCategory(p.category) || 'Utilities';
    projects.push({
      slug: p.slug, name: p.name, category, color: categoryDefinition(category).color || 'teal',
      summary: p.summary, purpose: p.purpose || '', audience: p.audience || '', stage: p.stage || 'New',
      price: p.price || 'Free', url: p.url, outcome: p.outcome || (p.presentation && p.presentation.headline) || '',
      video: p.video || '', note: p.note || '', preview: String(p.slug || '').startsWith('codexnest') ? '/assets/previews/codexnest.png' : p.preview, benefits: p.benefits || [],
      creatorSlug: (p.creator && p.creator.slug) || 'creator-' + p.slug, accessNote: p.accessNote || '',
      reviewCount: p.reviewCount || 0, communityReviewCount: p.communityReviewCount || 0, firstImpressionCount: p.firstImpressionCount || 0, saveCount: projectSaveCount(p), recentOrder: p.recentOrder != null ? p.recentOrder : (list.length - index),
    });
    productBenefits[p.slug] = p.benefits || [];
    const pr = p.presentation || {};
    const headline = p.slug === 'stackscout' ? 'Choose less. Ship sooner.' : pr.headline || p.summary || p.name;
    projectPresentation[p.slug] = [pr.eyebrow || category, '', headline, pr.help || '', pr.firstTry || ''];
    if (p.creator && (p.creator.slug || p.creator.name)) {
      const slug = p.creator.slug || 'creator-' + p.slug;
      const data = { slug, type: p.creator.type === 'company' ? 'company' : 'independent', avatar: p.creator.avatar || '', name: p.creator.name, initials: p.creator.initials || String(p.creator.name || 'C').slice(0, 2).toUpperCase(), label: p.creator.label || 'TryMyBuild creator', bio: p.creator.bio || '', verified: !!p.creator.verified, founderException: p.creator.founderException === true };
      const existing = creators.find(c => c.slug === slug);
      if (existing) Object.assign(existing, data); else creators.push(data);
    }
  });
}

// On the server, drop the built-in listings before first paint so nothing stale/unpublished shows.
if (window.CW_SERVER) projects.length = 0;
// Resolve information pages before the first paint so they never flash the URL hero.
const initialInfoPage = new URLSearchParams(location.search).get('page');
if (['about', 'contact'].includes(initialInfoPage)) state.route = initialInfoPage;
if (new URLSearchParams(location.search).has('welcome')) state.route = 'account';
render();
function loadCatalog() {
  catalogState = 'loading';
  if (['discover', 'community'].includes(state.route) && !document.querySelector('.detail-dialog')) render();
  return fetch('/api/catalog').then(r => r.ok ? r.json() : Promise.reject(new Error('unavailable'))).then(data => {
    if (!data || data.connected === false || !Array.isArray(data.projects)) throw new Error('unavailable');
    hydrateCatalog(data.projects);
    catalogState = 'ready';
    if (['discover', 'community', 'profile'].includes(state.route) && !document.querySelector('.detail-dialog')) render();
    openLinkedProject();revealLinkedCatalogProject();window.dispatchEvent(new Event('cw-catalog-ready'));
  }).catch(() => {
    catalogState = 'error';
    if (['discover', 'community'].includes(state.route) && !document.querySelector('.detail-dialog')) render();
  });
}
document.addEventListener('click', event => { if (event.target.closest('[data-catalog-retry]')) loadCatalog(); });
if (window.CW_SERVER) {
  loadCatalog();
  fetch('/api/me').then(response => { if (!response.ok) throw new Error('Unavailable'); return response.json(); }).then(session => {
    state.session = session;
    if (session.authenticated && session.databaseReady) fetch('/api/saved').then(r => r.json()).then(data => { if (Array.isArray(data.saved)) { state.saved = new Set(data.saved); if (state.route === 'discover' && !document.querySelector('.detail-dialog')) render(); } }).catch(() => {});
    if (session.authenticated) {
      const continueToDashboard=new URLSearchParams(location.search).get('after')==='dashboard';
      void syncListingProject().then(project=>{if(continueToDashboard&&project?.slug)location.replace('/dashboard/overview?started='+encodeURIComponent(project.slug));});
      if(listingUrl(listingDraft.url)&&!listingImage()) void ensureListingScreenshot(true);
    }
    render();openLinkedProject();revealLinkedCatalogProject();void window.CWJoin?.restore(session);void loadDailyComments();
  }).catch(() => {
    state.session = { authenticated: false, authReady: false };
    render();
  });
  fetch('/api/experiences').then(r => r.json()).then(data => {
    if (Array.isArray(data.posts)) { state.communityPosts = data.posts; if (['discover', 'community'].includes(state.route) && !document.querySelector('.detail-dialog')) render(); }
  }).catch(() => {});
  void loadDailyComments();
}

function selectDiscussionCategory(category) {
  const normalized=category==='All'?'All':normalizeCategory(category)||'All';
  state.category=normalized;state.dailyComments=[];state.discussionError='';state.discussionExpanded=false;
  const url=new URL(location.href);if(normalized==='All')url.searchParams.delete('category');else url.searchParams.set('category',normalized);
  url.hash='';history.replaceState({},'',url);render(true);void loadDailyComments();
}
document.addEventListener('click',event=>{
  if(event.target.closest('[data-more-conversations]')){state.discussionExpanded=!state.discussionExpanded;render(true);}
  if(event.target.closest('[data-retry-discussion]'))void loadDailyComments();
});
async function loadDailyComments(){
  const category=state.category,request=++discussionRequest;if(category==='All')return;
  const now=new Date(),day=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  try{
    const response=await fetch('/api/daily-comments?day='+day+'&category='+encodeURIComponent(category)),data=await response.json();
    if(request!==discussionRequest||category!==state.category)return;
    if(!response.ok||!Array.isArray(data.comments))throw Error('Unavailable');
    state.dailyComments=data.comments;state.discussionCategory=category;state.discussionError='';
  }catch{if(request!==discussionRequest||category!==state.category)return;state.discussionError='Conversations could not load. Your draft is still here.';}
  if(['discover','community'].includes(state.route)&&!document.querySelector('.detail-dialog')){
    // Refresh the section while preserving an active draft and its caret.
    const section=document.querySelector('.category-community');
    if(section){const field=section.querySelector('textarea'),focused=document.activeElement===field,start=field?.selectionStart,end=field?.selectionEnd;
      const template=document.createElement('template');template.innerHTML=communityRail();const replacement=template.content.firstElementChild;
      if(field)replacement.querySelector('textarea').value=field.value;
      section.replaceWith(replacement);
      if(focused){const input=replacement.querySelector('textarea');input.focus({preventScroll:true});input.setSelectionRange(start,end);}
    }
    else render();
  }
}


// Canonical recipient page; sharing always opens a preview first.
function productShareUrl(slug) { return new URL('/projects/'+encodeURIComponent(slug),location.origin).href; }
// Load an existing owned project into the builder (used by "Continue editing" from My apps),
// or refresh the current draft's server status. Never attaches to an account on its own.
function loadOwnedProjectIntoDraft(p) {
  listingDraft.pricing = p.pricing || CWPricing.kind(p.price || 'Free');
  listingDraft.serverId = p.id; listingDraft.serverSlug = p.slug; listingDraft.serverStatus = p.status; listingDraft.imported = 'yes';
  listingDraft.video = p.video || ''; listingDraft.sharingPreference = p.sharingPreference || 'not_sure'; listingDraft.accountOwner = state.session?.user?.id || '';
  listingDraft.title = p.title || ''; listingDraft.url = p.url || ''; listingDraft.category = p.category || 'Technology';
  listingDraft.stage = p.stage || 'Ready for a first try'; listingDraft.does = p.headline || ''; listingDraft.helps = p.help || ''; listingDraft.firstTry = p.firstTry || '';
  if (p.preview) { listingFailedImage='';listingDraft.image = p.preview; listingDraft.imageData = ''; listingDraft.imageMode=p.previewSource==='captured'?'automatic':p.previewSource==='studio'?'studio':'upload';listingDraft.imageSourceUrl = p.previewSourceUrl || (p.previewSource==='captured'?listingUrl(p.url):'');listingDraft.imageCapturedAt=p.previewCapturedAt||'';setListingImageHistory(p.previewHistory);listingDraft.imageUploadedFor = p.slug; }
  listingCategoryOtherOpen = !primaryCategoryNames.includes(normalizeCategory(listingDraft.category));
  saveListingDraft();
}
async function syncListingProject() {
  const params = new URLSearchParams(location.search);
  const wantSlug = params.get('listing') === 'settings' ? params.get('project') : '';
  if (listingDraft.accountOwner && listingDraft.accountOwner !== state.session?.user?.id) return;
  if (!listingDraft.serverId && !wantSlug) {
    if (state.route === 'share' && listingSettings && listingDraft.title.trim() && listingDraft.url.trim()) {
      try { const project=await saveServerListing(); render(); return project; }
      catch (error) { const el = document.querySelector('[data-listing-status]'); if (el) el.textContent = error.message; }
    }
    return null;
  }
  try {
    const data = await (await fetch('/api/projects')).json();
    if (!Array.isArray(data.projects)) return;
    const proj = wantSlug ? data.projects.find(p => p.slug === wantSlug) : data.projects.find(p => p.id === listingDraft.serverId);
    if (!proj) { if (wantSlug || listingDraft.serverId) { resetListingDraft(); if (state.route === 'share') render(); } return; }
    if (wantSlug) loadOwnedProjectIntoDraft(proj);
    else { listingDraft.serverStatus = proj.status; listingDraft.serverSlug = proj.slug; saveListingDraft(); }
    if (state.route === 'share' && listingSettings) render();
    return proj;
  } catch { return null; }
}

// Open a shared listing (?project=slug) as a detail drawer, but never over the listing builder.
function openLinkedProject() {
  const params = new URLSearchParams(location.search);
  if (params.get('listing') === 'settings' || document.querySelector('.detail-dialog')) return;
  const slug = params.get('project');
  if (!slug) return;
  const linkedProject = projects.find(item => item.slug === slug);
  if (linkedProject) openProductDetail(linkedProject);
}
openLinkedProject();

// A creator returning from publication lands on the public catalog card itself.
function revealLinkedCatalogProject() {
  const params = new URLSearchParams(location.search), slug = params.get('catalog');
  if (!slug || params.get('listing') === 'settings') return;
  const project = projects.find(item => item.slug === slug);
  const card = project && [...document.querySelectorAll('[data-catalog-project]')].find(item => item.dataset.catalogProject === project.slug);
  if (!card) return;
  card.classList.add('catalog-arrival');
  requestAnimationFrame(() => {
    card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
    card.focus({ preventScroll: true });
  });
}
revealLinkedCatalogProject();

function videoField() {
  return `<label class="listing-field listing-video-field">Optional demo video<span class="listing-field-help" id="video-help">Show visitors how your app works before they try it.</span><textarea data-listing-field="video" placeholder="Paste a YouTube, Vimeo, or Loom link" maxlength="5000" aria-describedby="video-help">${esc(listingDraft.video)}</textarea></label><div data-listing-video-preview>${videoPlayer(listingDraft.video)}</div>`;
}
function videoPlayer(value) {
  return CWProjectView.video(value);
}
function similarSection(product) {
  const suggestions = CWMedia.similarProjects(product, projects, state.saved, state.interests);
  return `<section class="similar-projects"><h3>Explore similar apps</h3>${suggestions.length ? `<div class="similar-grid">${suggestions.map(p => `<button type="button" class="similar-card" data-similar-project="${esc(p.slug)}"><img src="${esc(p.preview)}" alt="Preview of ${esc(p.name)}" loading="lazy"><span class="similar-card-copy"><span class="similar-card-heading"><strong>${esc(p.name)}</strong><span aria-hidden="true">↗</span></span><span class="similar-card-summary">${esc(p.summary || p.purpose)}</span><span class="similar-card-meta">${esc(p.category)} · ${esc(p.price)}</span></span></button>`).join('')}</div>` : '<p>More related apps are on the way.</p>'}</section>`;
}
document.addEventListener('click', event => {
  const similar = event.target.closest('[data-similar-project]');
  if (similar) { const p = projects.find(p => p.slug === similar.dataset.similarProject); if (p) openProductDetail(p); }
  const play = event.target.closest('[data-load-video]');
  if (play) { const url = CWMedia.videoUrl(play.dataset.loadVideo); if (url) play.parentElement.innerHTML = `<iframe src="${esc(url)}" title="Project video" loading="lazy" sandbox="allow-scripts allow-same-origin allow-presentation" allow="fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; }
  if (event.target.closest('[data-listing-reset]') && confirm('Start over with an empty draft? Projects already saved to your account will remain in My apps.')) {
    invalidateListingCapture(); resetListingDraft(); listingSettings = false; listingStep = 0; state.route = 'share';
    history.replaceState({}, '', '/?listing=settings'); render();
  }
});

document.addEventListener('input',event=>{
 const field=event.target.closest('[data-listing-field]');if(!field)return;
 if(field.dataset.listingField==='video'){
  const valid=!field.value.trim()||!!CWMedia.videoUrl(field.value),status=document.querySelector('[data-video-status]');
  field.setCustomValidity(valid?'':'Paste a valid YouTube, Vimeo, or Loom link or iframe embed code.');
  if(status)status.textContent=!field.value.trim()?'':valid?'Video recognized. The preview is ready.':'This video could not be recognized. Check the link or embed code.';
  return;
 }
 if(!['does','helps','firstTry'].includes(field.dataset.listingField))return;
 const counter=document.querySelector('[data-word-counter="'+field.dataset.listingField+'"]');const count=CWListingRules.count(field.value);
 const valid=CWListingRules.valid(field.value,field.dataset.listingField);
 if(counter){counter.textContent=count+' words · '+field.value.length+' / '+CWListingRules.limit(field.dataset.listingField)+' characters';counter.classList.toggle('invalid',!valid);}
 field.setCustomValidity(valid?'':'Add a short answer within the character limit.');
});

function trackCategoryInterest(category){
 if(!category||category==='All'||state.personalization===false)return;
 storedCategoryClicks[category]=(Number(storedCategoryClicks[category])||0)+1;
 try{localStorage.setItem('trymybuild-category-clicks-v1',JSON.stringify(storedCategoryClicks));}catch{}
 state.interests=new Set([...(state.session?.preferences?.selected_interests||[]),...Object.entries(storedCategoryClicks).sort((a,b)=>b[1]-a[1]).map(([name])=>name)]);
 if(window.CW_SERVER&&state.session?.authenticated)fetch('/api/category-interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({category})}).catch(()=>{});
}

document.addEventListener('change',event=>{
 if(!event.target.matches('[data-guest-personalization]')||state.session?.authenticated)return;
 state.personalization=event.target.checked;
 try{localStorage.setItem('trymybuild-guest-personalization',state.personalization?'on':'off');}catch{}
 state.interests=new Set(state.personalization?Object.keys(storedCategoryClicks):[]);
});
document.addEventListener('click',event=>{
 if(!event.target.closest('[data-guest-reset]')||state.session?.authenticated)return;
 for(const key of Object.keys(storedCategoryClicks))delete storedCategoryClicks[key];
 try{localStorage.removeItem('trymybuild-category-clicks-v1');}catch{}
 state.interests.clear();
 document.querySelector('[data-guest-status]').textContent='Category history cleared from this browser.';
});

window.CWOpenProject = slug => { const project = projects.find(p => p.slug === slug); if (project) openProductDetail(project); return !!project; };

function guidedReturnComposer(product) {
 const group=(name,options)=>`<div class="return-guided-options">${Object.entries(options).map(([value,label])=>`<label class="return-guided-option"><input type="radio" name="${name}" value="${value}" data-label="${esc(label)}" required><span>${esc(label)}</span><b aria-hidden="true">✓</b></label>`).join('')}</div>`;
 return `<form action="/api/feedback" method="post" data-guided-feedback data-step="1"><input type="hidden" name="slug" value="${esc(product.slug)}"><input type="hidden" name="price" value="unsure"><input type="hidden" name="helpful" value="unclear"><input type="hidden" name="visibility" value="private"><nav class="return-guided-progress" aria-label="Feedback progress"><span data-return-progress="1" class="is-current"><b>1</b>Your experience</span><span data-return-progress="2"><b>2</b>The moment</span><span data-return-progress="3"><b>3</b>Send it</span></nav><section data-return-step="1"><h3 tabindex="-1">What was your experience?</h3><p>Choose the option that fits best.</p>${group('attempt',{completed:'I completed it',stuck:'I got stuck',blocked:'I couldn’t start',not_tried:'I’m still exploring'})}<div class="return-step-actions"><button type="button" class="primary-button" data-return-next>Next: add the moment →</button></div></section><section data-return-step="2" hidden><h3 tabindex="-1">What happened?</h3><p>Help the maker focus on what to improve first.</p>${group('focus',{ease:'Navigation',bugs:'Something broke',results:'Unexpected result',explanation:'Missing explanation',development:'New idea'})}<label class="return-moment-field"><span>Give them the moment</span><textarea data-community-field name="message" required rows="4" maxlength="1000" placeholder="What happened, what did you expect, and what would make it better?"></textarea></label><div class="feedback-field-footer"><a href="/community-guidelines">Feedback guidelines</a><span>One specific moment is enough.</span></div><div class="return-step-actions"><button type="button" class="text-button" data-return-back>← Back</button><button type="button" class="primary-button" data-return-next>Next: review and send →</button></div></section><section data-return-step="3" hidden><h3 tabindex="-1">Send it privately</h3><p>Your note starts a conversation with the maker.</p><div class="return-feedback-summary"><span aria-hidden="true">◎</span><strong data-return-summary>Your experience</strong></div><div class="return-private-choice"><span aria-hidden="true">▣</span><div><strong>Creator only</strong><small>Only you and the maker can see this. They can reply in Messages.</small></div><span aria-hidden="true">✓</span></div><div class="return-step-actions"><button type="button" class="text-button" data-return-back>← Back</button><button type="submit" class="primary-button return-feedback-send">Send feedback →</button></div></section><p data-return-step-status role="status"></p><p data-guided-status role="status"></p></form>`;
}


window.addEventListener('cw-saved-changed',async()=>{try{const data=await fetch('/api/saved').then(r=>r.json());if(!Array.isArray(data.saved))return;state.saved=new Set(data.saved);document.querySelectorAll('[data-save]').forEach(b=>{const saved=state.saved.has(b.dataset.save);b.textContent=saved?'♥ Saved':'♡ Save';b.classList.toggle('is-saved',saved);});}catch{}});

window.CWBrowseContext = () => ({category:state.category,query:state.query,price:state.price,sort:state.sort,creatorType:state.creatorType,verifiedOnly:state.verifiedOnly});
window.CWRestoreBrowse = browse => { Object.assign(state,browse); render(true); };

window.CWSetDetailScroll=(y,contentY)=>{detailScrollY=y;const scroll=document.querySelector('.detail-scroll');if(scroll)scroll.scrollTop=contentY;};

function openFounderAbout(trigger) {
  if (document.querySelector('.founder-about-dialog')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'founder-about-dialog';
  dialog.setAttribute('aria-label', 'About Christian Tumalan and TryMyBuild');
  const template = document.createElement('template');
  template.innerHTML = aboutPage();
  const story = template.content.querySelector('.founder-info');
  dialog.innerHTML = '<button type="button" class="founder-dialog-close" aria-label="Close founder introduction">×</button>';
  dialog.append(story);
  const dismiss = () => { dialog.close(); dialog.remove(); if (trigger?.isConnected) trigger.focus({preventScroll:true}); };
  dialog.querySelector('.founder-dialog-close').onclick = dismiss;
  dialog.addEventListener('cancel', event => {event.preventDefault(); dismiss();});
  dialog.addEventListener('click', event => {
    if(event.target === dialog) {
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dismiss();
    }
    if(event.target.closest('[data-route]')) dismiss();
  });
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector('.founder-dialog-close').focus();
}
document.addEventListener('click', event => {
  const trigger=event.target.closest('[data-founder-about]');
  if(trigger) openFounderAbout(trigger);
});

document.addEventListener('click', event => {
  const close=event.target.closest('.founder-popout-close');
  if(close) close.closest('.founder-popout').hidden=true;
});

// Prepare the illustrative conversation once per rendered card.
let welcomeAnimationFinished;
let underlineTracePlayed = false;
function showWelcomeAnimation(replay = false) {
  if (replay) welcomeAnimationFinished = null;
  if (welcomeAnimationFinished) return welcomeAnimationFinished;
  welcomeAnimationFinished = new Promise(resolve => {
    let seen = false;
    try { seen = localStorage.getItem('tmb-welcome-seen') === 'true'; } catch {}
    if ((!replay && seen) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { resolve(); return; }
    const intro = document.createElement('dialog');
    intro.className = 'welcome-animation-dialog';
    intro.setAttribute('aria-label', 'Welcome to TryMyBuild');
    intro.innerHTML = '<p class="welcome-animation-title" tabindex="-1">Welcome to <span class="brand-name">TryMy<span class="brand-name-works">Build</span></span></p><img src="/assets/illustrations/feedback-loop.svg" width="600" height="112" alt="Invite, learn, improve"><a href="#" class="text-button" data-skip-welcome>Don’t show this again</a>';
    const previousFocus = document.activeElement;
    let timer;
    const finish = () => {
      clearTimeout(timer);
      if (!intro.isConnected) return;
      intro.close(); intro.remove();
      if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
      focusHomepageEntry();
      resolve();
    };
    const dismiss = () => { rememberDisplayDismissal('tmb-welcome-seen'); finish(); };
    intro.querySelector('[data-skip-welcome]').onclick = event => { event.preventDefault(); dismiss(); };
    intro.addEventListener('cancel', event => {event.preventDefault(); dismiss();});
    const image = intro.querySelector('img');
    image.addEventListener('load', () => { clearTimeout(timer); timer = setTimeout(finish, 5500); }, {once:true});
    image.addEventListener('error', finish, {once:true});
    document.body.append(intro);
    intro.showModal();
    intro.querySelector('.welcome-animation-title').focus({preventScroll:true});
    timer = setTimeout(finish, 8000);
  });
  return welcomeAnimationFinished;
}
function prepareConversationAnimations() {
  if (document.querySelector('.discovery-hero-action:not(.listing-entry-header)')) showWelcomeAnimation();
  const underline = document.querySelector('.feedback-hand-underline:not([data-trace-ready])');
  if (underline && !underlineTracePlayed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    underline.dataset.traceReady = 'true';
    showWelcomeAnimation().then(() => {
      if (!underline.isConnected) return;
      underlineTracePlayed = true;
      requestAnimationFrame(() => underline.classList.add('is-tracing'));
    });
  }
  const banner = document.querySelector('.founder-banner:not([data-entrance-ready])');
  if (banner) {
    banner.dataset.entranceReady = 'true';
    banner.classList.add('founder-entrance-waiting');
    showWelcomeAnimation().then(() => {
      setTimeout(() => {
        if (banner.isConnected) banner.classList.add('founder-entrance-visible');
      }, 2000);
    });
  }
  document.querySelectorAll('.discovery-hero-action .sample-conversation:not([data-animation-ready])').forEach(card => {
    card.dataset.animationReady = 'true';
    let runId = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const messages = [...card.querySelectorAll('.sample-message')];
    messages.forEach(message => {
      const paragraph = message.querySelector('.sample-bubble p');
      paragraph.dataset.sampleText = paragraph.textContent;
      paragraph.setAttribute('aria-label', paragraph.textContent);
    });
    const trigger = document.createElement('button');
    trigger.type = 'button'; trigger.className = 'conversation-sample-trigger text-button';
    trigger.textContent = 'See sample'; trigger.setAttribute('aria-controls', card.id); trigger.setAttribute('aria-expanded', 'false');
    const introduction = card.parentElement.querySelector('.discovery-intro-ending') || card.parentElement.querySelector('.discovery-instrument-copy');
    if (introduction) introduction.append(' ', trigger);
    else card.before(trigger);
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'conversation-demo-close';
    close.setAttribute('aria-label', 'Close feedback example'); close.textContent = '×';
    close.onclick = () => {
      runId += 1;
      card.hidden = true;
      card.classList.remove('conversation-staged','conversation-frame-visible','conversation-playing','task-visible');
      messages.forEach(message => {
        message.classList.remove('message-visible');
        const paragraph = message.querySelector('.sample-bubble p');
        paragraph.classList.remove('message-typing');
        paragraph.textContent = paragraph.dataset.sampleText;
        paragraph.style.minHeight = '';
      });
      trigger.hidden = false;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus({preventScroll:true});
    };
    card.append(close);
    const typeMessage = async (message, currentRun) => {
      const paragraph = message.querySelector('.sample-bubble p');
      const text = paragraph.dataset.sampleText;
      paragraph.style.minHeight = paragraph.getBoundingClientRect().height + 'px';
      paragraph.textContent = '';
      message.classList.add('message-visible');
      paragraph.classList.add('message-typing');
      for (const letter of text) {
        if (!card.isConnected || currentRun !== runId) return;
        paragraph.textContent += letter;
        await pause(24);
      }
      paragraph.classList.remove('message-typing');
    };
    trigger.onclick = async () => {
      const currentRun = ++runId;
      trigger.hidden = true;
      trigger.setAttribute('aria-expanded', 'true');
      const loading = document.createElement('div');
      loading.className = 'conversation-loading';
      loading.setAttribute('role', 'status');
      loading.innerHTML = 'Loading sample conversation<span class="conversation-loading-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>';
      card.before(loading);
      await pause(2000);
      if (!card.isConnected || currentRun !== runId) { loading.remove(); return; }
      loading.remove();
      if (!reducedMotion) card.classList.add('conversation-staged');
      card.hidden = false;
      if (reducedMotion) return;
      await new Promise(resolve => requestAnimationFrame(() => { card.classList.add('conversation-frame-visible'); resolve(); }));
      await pause(300);
      if (!card.isConnected || currentRun !== runId) return;
      card.classList.add('conversation-playing');
      await pause(650);
      if (!card.isConnected || currentRun !== runId) return;
      card.classList.add('task-visible');
      await pause(700);
      for (const message of messages) {
        if (!card.isConnected || currentRun !== runId) return;
        await typeMessage(message, currentRun);
        await pause(600);
      }
    };
  });
}
new MutationObserver(prepareConversationAnimations).observe(document.getElementById('app'), {childList:true,subtree:true});
prepareConversationAnimations();


document.addEventListener('click', event => {
 const close=event.target.closest('[data-close-founder-quote]');
 if(close) { rememberDisplayDismissal(close.dataset.closeFounderQuote || 'tmb-founder-dismissed'); close.closest('.founder-banner').hidden=true; }
});
