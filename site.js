// The two voices of the page. Change the words here.
const VOICES = {
  human: {
    intro: "I study computer engineering in Barcelona. It's way more fun than it sounds, and this page is my proof.",
    about: "I bring companies to our student career fair, argue for fun in a debate club, build things at a startup, and I'm part of START and START Women."
  },
  nerd: {
    intro: 'Computer engineering student at UPC-FIB, Barcelona. JavaScript, Python, C and C++, plus AI models and APIs.',
    about: 'Partners lead at FIB Visiona, whose 2026 career fair brought together 35+ companies and 500+ students, and at DebatUPC. Developer at two.zero. Member of START and START Women.'
  }
};

const ART = {
  rocket: '<circle cx="18" cy="18" r="3" fill="#0B1B4D"/><circle cx="102" cy="30" r="4" fill="#0B1B4D"/><circle cx="26" cy="60" r="2" fill="#0B1B4D"/><g class="fly" stroke="#0B1B4D" stroke-width="3"><path d="M60 8C74 20 76 40 72 56H48C44 40 46 20 60 8Z" fill="#F4F6FF"/><circle cx="60" cy="33" r="6" fill="#8CC8FF"/><path d="M48 44L36 60H49ZM72 44L84 60H71Z" fill="#FF7A66"/><path d="M53 60H67L60 78Z" fill="#FF7A66" stroke="none"/></g>',
  plane: '<path d="M10 70Q50 66 78 34" fill="none" stroke="#0B1B4D" stroke-width="3" stroke-dasharray="3 7"/><g class="glide" stroke="#0B1B4D" stroke-width="3" stroke-linejoin="round"><path d="M106 10L58 32L76 40L82 60Z" fill="#F4F6FF"/><path d="M106 10L76 40"/></g>',
  hexagons: '<g class="pop" stroke="#0B1B4D" stroke-width="3" fill="#F4F6FF"><path d="M38 6L56 16V36L38 46L20 36V16Z" fill="#0B1B4D"/><path d="M74 6L92 16V36L74 46L56 36V16Z"/><path d="M56 36L74 46V66L56 76L38 66V46Z" fill="#FF7A66"/><path d="M92 36L110 46V66L92 76L74 66V46Z"/></g>',
  trophy: '<g class="pop"><g stroke="#0B1B4D" stroke-width="3" fill="#F4F6FF"><path d="M40 20H26C26 36 34 42 44 42M80 20H94C94 36 86 42 76 42" fill="none"/><path d="M56 50H64V66H56ZM44 64H76V76H44Z"/><path d="M40 10H80V32C80 46 72 52 60 52S40 46 40 32Z" fill="#FFD23F"/></g><text x="60" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#0B1B4D">2</text></g>',
  platforms: '<g stroke="#0B1B4D" stroke-width="3"><path d="M8 62H50V76H8ZM70 44H112V58H70Z" fill="#5CE0B8"/><path d="M22 62V76M36 62V76M84 44V58M98 44V58"/></g><g class="hop" stroke="#0B1B4D" stroke-width="3"><rect x="20" y="40" width="20" height="20" rx="4" fill="#F4F6FF"/><path d="M27 47V51M34 47V51"/></g><g stroke="#0B1B4D" stroke-width="3" fill="#FFD23F"><circle cx="60" cy="18" r="8"/><circle cx="91" cy="26" r="8"/></g>'
};

const $ = (id) => document.getElementById(id);
let voice = 'human';
let current = PROJECTS[0];

function addButton(url, label, main) {
  if (!url) return;
  const a = document.createElement('a');
  a.href = url;
  a.textContent = label;
  a.className = main ? 'button main' : 'button';
  $('actions').append(a);
}

function draw() {
  $('intro').textContent = VOICES[voice].intro;
  $('about').textContent = VOICES[voice].about;
  $('human').setAttribute('aria-pressed', voice === 'human');
  $('nerd').setAttribute('aria-pressed', voice === 'nerd');
  $('path').textContent = '~/projects/' + current.id;
  $('name').textContent = current.name;
  $('text').textContent = current[voice];
  $('actions').textContent = '';
  addButton(current.tryIt, 'Try it', true);
  addButton(current.code, 'See the code', !current.tryIt);
  document.querySelectorAll('.tile').forEach((t) => t.setAttribute('aria-pressed', t.dataset.id === current.id));
}

function choose(project, tile) {
  current = project;
  draw();
  tile.classList.remove('play');
  tile.getBoundingClientRect();
  tile.classList.add('play');
}

PROJECTS.forEach((p) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.dataset.id = p.id;
  tile.style.background = p.color;
  tile.innerHTML = '<svg viewBox="0 0 120 84" aria-hidden="true">' + (ART[p.art] || '') + '</svg><b></b><span class="mono"></span>';
  tile.querySelector('b').textContent = p.name;
  tile.querySelector('span').textContent = p.type;
  tile.addEventListener('click', () => {
    choose(p, tile);
    try { history.replaceState(null, '', '#' + p.id); } catch (e) {}
  });
  $('tiles').append(tile);
});

$('human').addEventListener('click', () => { voice = 'human'; draw(); });
$('nerd').addEventListener('click', () => { voice = 'nerd'; draw(); });

// A link ending in #nearly opens that project straight away.
function openFromLink() {
  const p = PROJECTS.find((x) => '#' + x.id === location.hash);
  if (!p) return;
  choose(p, document.querySelector('.tile[data-id="' + p.id + '"]'));
  $('projects').scrollIntoView();
}
addEventListener('hashchange', openFromLink);
draw();
openFromLink();

// "Say hi" opens a form. FormSubmit sends each message to Lin's inbox.
const MAIL = 'linshanyang8@gmail.com';
const form = $('contact');

$('say-hi').addEventListener('click', () => {
  form.hidden = !form.hidden;
  $('say-hi').setAttribute('aria-expanded', !form.hidden);
  $('sent').textContent = '';
  if (!form.hidden) $('from').focus();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  $('send').disabled = true;
  $('send').textContent = 'Sending...';
  $('sent').textContent = '';
  try {
    const answer = await fetch('https://formsubmit.co/ajax/' + MAIL, {
      method: 'POST',
      signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: 'New message from your website' })
    });
    const result = await answer.json();
    if (!answer.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    form.hidden = true;
    $('say-hi').setAttribute('aria-expanded', false);
    $('sent').textContent = 'Thank you! Your message is on its way to me.';
  } catch (error) {
    $('sent').textContent = error.name === 'TimeoutError'
      ? "This is taking too long, so I can't be sure your message was sent. Please write to me at " + MAIL + '.'
      : "Your message wasn't sent. Please try again, or write to me at " + MAIL + '.';
  }
  $('send').disabled = false;
  $('send').textContent = 'Send';
});
