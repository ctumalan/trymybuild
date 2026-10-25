// Founder-authored notes for individual invitations. Kept in the server bundle,
// never in the public catalog or client assets. The invitation route checks its
// signed link and lifecycle before rendering these notes.
const reviews = {
  "b4063a70-55b1-4268-8002-cecf0d7c50a1": {
    "author": "Christian Tumalan",
    "date": "October 24, 2026",
    "scope": "Public website and MCP documentation quick look. I read the homepage, the MCP quickstart, the tool catalog and the published freshness schedule. I did not connect an MCP client, create an account, call the server, validate venue or event accuracy, inspect closed-venue handling, or test the account-gated search, saves or itinerary tools.",
    "headline": "Turn the one-line MCP setup into a two-minute smoke test.",
    "notes": [
      {
        "title": "What helps explain the product",
        "text": "The MCP page gives one remote URL, says the open discovery tools need no API key, and labels the search, saves and itinerary tools that require a free account. It also publishes the catalog refresh times and says unsupported markets return an honest zero. Those details make the boundary of the current service easier to understand. They are statements I read, not behavior I validated."
      },
      {
        "title": "One improvement I would try first",
        "text": "Directly below the config block, add one smallest-success example for an open tool such as get_happening_today: the input, a shortened expected response, and the expected response for a market that is not live. Then state that the account prompt appears only when a gated tool is called. That would let a tester separate installation friction from authentication, coverage and result-quality feedback before they report a problem."
      },
      {
        "title": "A useful first test",
        "text": "Ask a builder who has not used DayPlay to add the remote server, call one open tool for San Francisco, and try one unsupported market. Measure time to the first useful result and ask where they think any failure occurred. Stop before Google connection or gated tools unless authentication is the specific thing being tested."
      }
    ]
  },
  "30e93bf0-122a-47ee-972e-18e6e96de4e6": {
    "author": "Christian Tumalan",
    "date": "October 24, 2026",
    "scope": "Public website quick look. I read the homepage, Browse, the owner introduction and Support. I applied the Tools & Equipment category filter and followed List an item to its account gate. I did not create an account, list an item, contact an owner, book or pay for a rental, submit a deposit, upload identification, or test messaging, verification, payouts or disputes.",
    "headline": "Give a first visitor a clear next step when their rental search is empty.",
    "notes": [
      {
        "title": "What helps explain the idea",
        "text": "The homepage separates browsing rentals from renting out an item. The owner page then explains listing, approving requests, pickup and completion in four steps, and states that account verification is optional before listing. That gives owners a clearer introduction before the account gate. These are explanations I read, not rental or payment behavior I validated."
      },
      {
        "title": "One improvement I would try first",
        "text": "The public homepage and unfiltered Browse view showed one listing titled RentalPlace controlled LIVE payment acceptance. After I applied Tools & Equipment, the result was Nothing nearby yet. Try expanding your search. At that point I could change the search text or category, but there was no visible area or radius control to expand. I would keep internal payment-test listings out of ordinary discovery and make the empty result specific, with a clear reset or alternative category and an explanation of where the marketplace is starting. That would help someone distinguish an early marketplace from a search that did not work."
      },
      {
        "title": "A useful first test",
        "text": "Ask a visitor without an account to find a tool they would rent for a weekend. If no real item is available, see whether they can explain what area is covered and identify the next useful action without help. Separately ask an owner to read Start Renting Out Items and describe what happens before and after approval. Stop before any actual rental, deposit or payment unless that transaction has been deliberately arranged."
      }
    ]
  },
  "dc9d0ca3-def4-443b-b68a-87030835433f": {
    "author": "Christian Tumalan",
    "date": "October 24, 2026",
    "scope": "Revisé la página pública y abrí su enlace de prueba cerrada en Google Play. No me inscribí ni instalé la app. No subí comprobantes ni probé lectura de importes, sincronización o confirmación bancaria.",
    "headline": "Explicar cómo obtener acceso antes de enviar al tester a Google Play.",
    "notes": [
      {
        "title": "Una mejora que probaría primero",
        "text": "Al abrir Únete a la prueba, Google Play mostró App not available para la cuenta que estaba iniciada. El mensaje permite dos posibilidades, que la prueba no esté publicada o que esa cuenta no tenga acceso, así que no demuestra que la app esté caída. Junto al botón explicaría cómo solicitar una invitación, qué cuenta de Google debe usar el tester y qué hacer si aparece ese mensaje. Si el acceso depende de una lista de correos o de un grupo, conviene dejar ese paso explícito."
      },
      {
        "title": "Lo que ayuda a entender la propuesta",
        "text": "Los cuatro pasos separan la foto del comprobante, la cuenta del día, el cuadre y la comparación con el aviso del banco. La página también aclara que la app no decide si un pago es válido. Esa distinción ayuda a explicar el alcance sin confundir una imagen de comprobante con dinero recibido. Son afirmaciones de la página, no funciones que haya validado."
      },
      {
        "title": "Una primera prueba útil",
        "text": "Pide a alguien que todavía no esté autorizado que siga la página hasta conseguir acceso con su cuenta correcta. Observa si puede identificar a quién escribir y cuándo volver a abrir Google Play. Después, ya dentro de la prueba, usa comprobantes ficticios para evaluar el primer registro sin exponer datos reales."
      }
    ]
  },
  "5f1b9169-7f75-480b-99b0-c33e2ecece57": {
    "author": "Christian Tumalan",
    "date": "October 24, 2026",
    "scope": "Revisé el inicio público en inglés y la página About. Seguí Create my studio hasta la pantalla de acceso. No creé una cuenta, entré a una sala, habilité micrófono o cámara ni probé avatares, llamadas o grabación.",
    "headline": "Hacer que Create my studio acompañe a quien todavía no tiene cuenta.",
    "notes": [
      {
        "title": "Una mejora que probaría primero",
        "text": "Desde la página About pulsé Create my studio y llegué a Welcome back, con Log in seleccionado. Hay enlaces para crear una cuenta, pero quien quiere empezar debe reconocer que ese es el siguiente paso. Probaría dirigir ese botón a una creación de cuenta clara o a una elección entre crear cuenta e iniciar sesión, manteniendo el destino del estudio después del acceso. Así el texto de la acción y la pantalla siguiente cuentan el mismo recorrido."
      },
      {
        "title": "Lo que ayuda a entender la propuesta",
        "text": "El inicio explica que se trata de un estudio 3D en el navegador, que el avatar responde a la voz y que los invitados entran mediante un enlace. Los tres pasos también aclaran que los invitados inician sesión. Las escenas con límites de participantes dan ejemplos concretos de para qué usarlo. No he comprobado esas capacidades en una sala."
      },
      {
        "title": "Una primera prueba útil",
        "text": "Pide a una persona sin cuenta que pulse Create my studio y explique qué cree que debe hacer a continuación. Después comprueba si logra crear su primera sala y si entiende qué necesitará un invitado para entrar. Eso permite separar los problemas de acceso de las pruebas de audio y grabación."
      }
    ]
  },
  "ba230f0f-768b-422e-9369-64bcf5bb2ed5": {
    "author": "Christian Tumalan",
    "date": "October 24, 2026",
    "scope": "Leí el README, el inicio y la página de Emojify. Probé únicamente la muestra integrada Pizza night. La interfaz mostró WASM, Done y 17 ms, con el resultado 🍕❤️. No instalé el SDK, probé otros modelos, subí archivos ni audité las afirmaciones de privacidad o funcionamiento sin conexión.",
    "headline": "Aclarar que elegir una muestra también ejecuta la demo.",
    "notes": [
      {
        "title": "Una mejora que probaría primero",
        "text": "En Emojify, al seleccionar Pizza night, el texto se completó y la demo se ejecutó automáticamente. La etiqueta Try with y el botón Emojify separado pueden hacer pensar que primero se elige una muestra y después se ejecuta. Añadiría una indicación breve como Elegir una muestra la ejecuta, junto al tamaño que ya se muestra. Es una sugerencia de claridad para el primer uso, no un fallo del modelo."
      },
      {
        "title": "Lo que funcionó en esta prueba",
        "text": "La muestra I love pizza and my dog devolvió 🍕❤️ y el estado terminó en Done. La página deja visibles el tamaño aproximado, el backend y el enlace a los pesos del modelo. Esos datos ayudan a decidir qué probar y a entender el resultado. Los 17 ms son lo que informó la interfaz, no una medición independiente."
      },
      {
        "title": "Una primera prueba útil",
        "text": "Pide a alguien que todavía no conozca la demo que explique qué espera al pulsar una muestra y qué espera del botón Emojify. Observa si entiende cuándo se carga el modelo y qué cambia después de la primera carga. Separa esa prueba de usabilidad de una evaluación más amplia de precisión, rendimiento y privacidad."
      }
    ]
  },
  "e2b2ec87-6eb6-4f4a-8c19-dfe19a442c20": {
    "author": "Christian Tumalan",
    "date": "October 22, 2026",
    "scope": "Public website quick look. I read the homepage, About, pricing, public signup screen and creator-linked feedback form. I clicked Choose Core and reached the signup screen. I have not created an account, built an agent, tested voice or analytics, or reproduced the chat-reset issue reported by the founder.",
    "headline": "Make the pricing button and signup screen agree about free beta access.",
    "notes": [
      {
        "title": "What works well",
        "text": "The homepage distinguishes the AI agents and voice agents available now from Knowledge Base and Workflows that are locked during beta. The free plan gives a concrete allowance of three AI agents and three voice agents. That makes the current beta scope easier to understand."
      },
      {
        "title": "One improvement I would try first",
        "text": "I clicked Choose Core on the pricing card labeled Locked during beta and reached the generic Create your account screen. That screen did not explain whether I was joining the free beta or selecting Core. I would label the action Join free beta, or keep future plan choices unavailable, and repeat the three AI agents, three voice agents and no-card details beside signup. This would keep a visitor from interpreting account creation as choosing a paid plan."
      },
      {
        "title": "A useful first test",
        "text": "Ask a new tester to start from the pricing section and explain what they expect to receive and pay before creating an account. Then give them one simple first-agent task and see whether they can reach a first response without help. Treat the chat-reset problem mentioned in the Reddit post as a separate test; I have not reproduced it."
      }
    ]
  },
  'cd700b60-059c-4547-9fb4-d98467232b2f': {
    author: 'Christian Tumalan',
    date: 'October 20, 2026',
    scope: 'Primera revisión de las páginas públicas. Revisé el inicio, Unir PDF, PDF a Word, PDF a DOCX y las páginas de información y contacto. No he procesado archivos ni comprobado la calidad de las conversiones o el comportamiento de privacidad.',
    headline: 'Aclara la diferencia entre PDF a Word y PDF a DOCX antes de que el usuario tenga que elegir.',
    notes: [
      {title: 'Una mejora que probaría primero', text: 'En el inicio aparecen PDF a Word y PDF a DOCX como herramientas distintas, pero la pregunta frecuente de DOCX explica que ambas hacen la misma conversión y generan un archivo .docx. Unificaría las tarjetas o indicaría esa equivalencia directamente en ellas. Así alguien que solo quiere editar su PDF no tiene que abrir las dos páginas para decidir.'},
      {title: 'Lo que funciona bien', text: 'El inicio explica de inmediato que el servicio es gratuito, está en español y no requiere registro. Las categorías ayudan a recorrer las herramientas. La página Unir PDF presenta un botón claro para elegir archivos y explica cómo ordenarlos antes de descargar el resultado. La afirmación de que los documentos se procesan en el dispositivo está visible desde el inicio; la he leído, pero no la he verificado técnicamente.'},
      {title: 'Una prueba útil con un usuario nuevo', text: 'Pide a alguien que llegue al inicio y encuentre cómo convertir un PDF en un documento editable de Word. Observa si duda entre las dos tarjetas y si necesita consultar la ayuda. Después, con un archivo de prueba sin datos personales, comprueba si puede completar la tarea y abrir el resultado sin instrucciones adicionales.'},
    ],
  },
  'c11bc6b4-a1de-4d1d-a1fc-0e27c13fb7ac': {
    author: 'Christian Tumalan',
    date: 'October 18, 2026',
    scope: 'Public website quick look and our earlier Reddit exchange. I reviewed the updated homepage and the earlier trip-length issue we discussed. I haven’t tested the revised results flow or checkout.',
    headline: 'Make it unmistakable which plans cover the traveler’s full trip.',
    notes: [
      {title: 'What works well', text: 'The updated homepage makes the starting point clearer. Destination comes first, while trip length and data preference are presented as optional details. That keeps the first decision simple without hiding useful filters.'},
      {title: 'One improvement I would try first', text: 'When someone selects a 14-day trip, show plans that cover at least 14 days by default. If shorter plans still belong in the results, separate them under a clear “May not cover your full trip” label so they cannot be mistaken for complete-trip options.'},
      {title: 'A useful first test', text: 'Ask a first-time traveler to select a 14-day trip and choose a plan without help. Then ask which options cover the whole trip and why a 15-day plan may be recommended. Note whether the recommendation section and comparison results feel consistent.'},
    ],
  },
  '28e23e48-912d-49e5-b80a-7d1e4e9926c2': {
    author: 'Christian Tumalan',
    date: 'October 16, 2026',
    scope: 'Public website quick look. I reviewed the opening sign-in and create-account screens, plus the public help and recommendations pages. I haven’t created an account, tested the feed or verified the recommendation system.',
    headline: 'Show the discovery promise before asking a new creator to sign up.',
    notes: [
      {title: 'What I noticed', text: 'The public Content and recommendations page explains that discovery includes opportunities for new creators and posts with limited exposure. It also makes clear that follower count does not guarantee recommendation. That gives a visitor more useful context than the broad promise of a fair chance alone.'},
      {title: 'One improvement I would try first', text: 'Put a short version of the Discovery and diversity explanation next to Create account, with a link to a sample public post or clearly labeled demo feed. Right now a visitor sees Sign in first, while that useful reason to join is a few clicks away in Help and trust.'},
      {title: 'A useful first test', text: 'Ask a creator who hasn’t seen SARELY before to open the homepage and explain who it is for and what they expect discovery to do differently. Then ask whether the sample gives them enough context to decide about signing up. This would test the clarity of the introduction, not the fairness or performance of the recommendation system.'},
    ],
  },
  '87829b6d-f5bb-4a3d-afd1-c823a3d812f0': {
    author: 'Christian Tumalan',
    date: 'October 15, 2026',
    scope: 'Public website review. I explored firandfieldtools.com and its published terms; I haven’t tested the signed-in job tools.',
    headline: 'Let contractors try a sample job before they create an account.',
    notes: [
      {title: 'What works well', text: 'The two-week lookahead paired with daily site notes gives Fir & Field a clear focus for small contractors. The example schedule helps explain the idea immediately. Showing the price, no-card trial, and download access after cancellation together makes the decision easier to understand.'},
      {title: 'One improvement I would try first', text: 'Add a “Try a sample job” option or a short walkthrough showing one task moving from the day list to the timeline, then into a daily note. Right now, I can understand the promise, but I need an account to explore the actual workflow. A sample would let a new visitor judge whether it fits their day before signing up.'},
      {title: 'A small trust detail', text: 'Your Contact page and Terms page list two different email addresses. Make them consistent, or explain which one handles support.'},
      {title: 'A useful first test', text: 'Ask a contractor to plan one real job’s next two weeks, add a daily note, and prepare the next handoff to a GC or owner. Watch where they hesitate. That would test the practical workflow rather than just whether the landing page sounds appealing.'},
    ],
  },
  '426ff309-33bd-4188-9f05-9a8be9ef59f5': {
    author: 'Christian Tumalan',
    date: 'October 16, 2026',
    scope: 'A quick look based on your changelog and our earlier visual feedback. I haven’t run through the updated lesson or tested a signed-in account.',
    headline: 'Check the first tutorial step with a new learner.',
    notes: [
      {title: 'What I noticed', text: 'Your changelog describes shorter tutorial cards and a folding checklist. Those are the areas we discussed in the earlier feedback. I haven’t run through the update, so I can’t say how the new flow feels in use.'},
      {title: 'One improvement I would try first', text: 'Ask a new learner to follow just the first tutorial step without hints, then tell you where they hesitated. That gives you a focused way to check whether the new guidance is helping.'},
      {title: 'A useful first test', text: 'Watch whether the learner can find the instruction, see the relevant controls, and explain what to do next. Note where you need to help. This would test the clarity of the lesson, not validate electrical safety or technical accuracy.'},
    ],
  },
  'efbe74b2-e9de-4de7-9aa6-4f8703678d02': {
    author: 'Christian Tumalan',
    date: 'October 16, 2026',
    scope: 'A quick look at the public pages only. I haven’t played through a session or tested a signed-in account.',
    headline: 'Show what makes a word roll interesting before the first roll.',
    notes: [
      {title: 'What I noticed', text: 'The About page explains how badges add up to EP and affect rarity. A new visitor could benefit from seeing a concrete example alongside the roll button, before opening the longer explanation.'},
      {title: 'One improvement I would try first', text: 'Show a sample word with its badges and EP breakdown beside the roll button. That would help a new player understand what makes a roll interesting before opening the longer explanation.'},
      {title: 'A useful first test', text: 'Ask a first-time visitor to look at the sample and explain what its badges and EP mean. Note which parts are clear and which need an explanation before asking them to try a roll.'},
    ],
  },
};
// Reviews are authored from public product observations, never recipient contact records.
// Keep contact details out of both the full-page review and the saved-app view.
export function reviewText(value) {
 return String(value??'')
  .replace(/(?:mailto:)?[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+/gi,'[email address omitted]')
  .replace(/\+?\d[\d ().-]{7,}\d/g,match=>{
   const digits=match.replace(/\D/g,'');
   return digits.length>=9&&digits.length<=15?'[phone number omitted]':match;
  });
}
const safeReview=review=>review?{
 author:reviewText(review.author),date:reviewText(review.date),scope:reviewText(review.scope),headline:reviewText(review.headline),
 notes:(review.notes||[]).map(note=>({title:reviewText(note.title),text:reviewText(note.text)}))
}:null;
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const invitationFeedback = id => safeReview(reviews[id]);
export function feedbackPanel(input) {
 const review=safeReview(input);
 if (!review) return '';
 const primary=review.notes.find(note=>note.title==='One improvement I would try first')||review.notes[0];
 const remaining=review.notes.filter(note=>note!==primary);
 const date=new Date(review.date),dateAttribute=Number.isNaN(date.getTime())?'':` datetime="${date.toISOString().slice(0,10)}"`;
 const dateLabel=Number.isNaN(date.getTime())?review.date:date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
 const picture=review.author==='Christian Tumalan'?'<img src="/assets/avatars/chris-nava-founder.jpg" alt="">':escape(review.author.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join(''));
 const noteMarkup=note=>`<section><h3>${escape(note.title)}</h3><p>${escape(note.text)}</p></section>`;
 const reviewer=review.author==='Christian Tumalan'?`<a class="invitation-reviewer-profile" href="/people/christian-tumalan"><span class="person-avatar byline-avatar" aria-hidden="true">${picture}</span><span><strong id="invitation-review">${escape(review.author)}</strong><small>Founder of TryMyBuild</small></span></a>`:`<span class="invitation-reviewer-profile"><span class="person-avatar byline-avatar" aria-hidden="true">${picture}</span><span><strong id="invitation-review">${escape(review.author)}</strong><small>App reviewer</small></span></span>`;
 return `<section class="invitation-founder-feedback invitation-native-feedback" id="founder-feedback" aria-labelledby="invitation-review-heading"><h3 id="invitation-review-heading">Christian’s review of your app</h3><article class="public-review-card"><header>${reviewer}<time${dateAttribute}>${escape(dateLabel)}</time></header><p class="invitation-feedback-scope">${escape(review.scope)}</p><p class="invitation-feedback-lead">${escape(review.headline)}</p>${primary?`<p class="invitation-feedback-primary">${escape(primary.text)}</p>`:''}<details class="invitation-feedback-more"><summary>Read the full review</summary>${remaining.map(noteMarkup).join('')}</details></article></section>`;
}
export const renderInvitationFeedback = id => feedbackPanel(invitationFeedback(id));
