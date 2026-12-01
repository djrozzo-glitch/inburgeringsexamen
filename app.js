(() => {
  "use strict";

  const { levels, mock, topics } = window.DutchRouteContent;
  const guide = window.DutchRouteGuide;
  const worlds = {
    classic: {
      genre: "Classic",
      name: "Dutch Route",
      preview: "Everyday Dutch in a sunny canal city.",
      art: "canal.jpg",
      icon: "map",
      color: "#123a32",
      hero: ["Your route to", "the Dutch exam."],
      intro: "Practise Dutch and learn how life in the Netherlands works, one level at a time.",
      start: "Start learning",
      map: "Learning route",
      phases: {},
      chapters: {},
      mock: { title: "Mock exam", brief: "Work through all five skills in one round. Answers and model responses appear after you finish." },
      review: { title: "Review", brief: "Revisit missed or skipped tasks and clear them with a correct answer." },
      archive: "Exam guide",
      results: "Practice results",
      award: "Cleared",
      earned: "You earned this level badge.",
      totals: "Levels cleared"
    },
    night: {
      genre: "Vampires & dark magic",
      name: "The Night Court",
      preview: "Ten seals to earn in a city that wakes after dark.",
      art: "night-canal.jpg",
      icon: "moon",
      color: "#100d16",
      hero: ["The Night", "Court"],
      intro: "Practise Dutch and learn about life in the Netherlands as you earn ten seals in a city of vampires and dark magic.",
      start: "Enter the Night Court",
      map: "Chapter map",
      levelLabel: "CHAPTER",
      awardIcon: "seal",
      streakIcon: "candle",
      mockIcon: "eclipse",
      reviewIcon: "candle",
      phases: {
        "Start here": "The City Gates",
        "Everyday life": "The Lantern District",
        "Exam practice": "The Inner Court"
      },
      chapters: {
        "read-1": ["The Gatekeeper’s Notices", "The city gates open after sunset. Read the notices collected by the gatekeeper to find out where to go and when to arrive."],
        "listen-1": ["Whispers from the Belfry", "A vampire keeps watch in the bell tower. Listen to the messages she has collected and pick out the details you need."],
        "write-1": ["The Scribe’s Desk", "Every request to the court crosses the scribe’s desk. Practise writing the messages and forms that people can act on."],
        "speak-1": ["The Hall of Echoes", "The hall judges words by what they mean. Answer aloud in Dutch so the person you are speaking to can understand what you need."],
        "knm-1": ["The Lantern Quarter", "A newcomer needs more than a lantern to find their way. Learn who to turn to at home, at school and when someone falls ill."],
        "knm-2": ["The Guild of Keys", "The guild keeps a key for every public office. Find the right institution for questions about work, taxes and life in the city."],
        "read-2": ["The Ciphers of the Canal", "The archivist leaves deadlines and changes in the fine print. Read closely before you decide which instruction to follow."],
        "listen-2": ["The Midnight Dispatch", "Just before midnight, the court receives a fresh round of spoken messages. Listen for what has changed and what you should do next."],
        express: ["The Chamber of Seals", "There are two ways to the inner chamber. Write the message the scribe needs and speak clearly when the guard asks a question."],
        "knm-3": ["The Charter of Daylight", "The court keeps a copy of the country’s history and laws. Explore Dutch geography, rights and democracy before the final trial."]
      },
      mock: {
        title: "The Blood Moon Trial",
        brief: "When the moon turns red, the Night Court opens its doors for a mock exam across all five skills."
      },
      review: {
        title: "The Grimoire of Mistakes",
        brief: "The court’s grimoire keeps the tasks you missed or skipped. Answer them correctly to clear their entries."
      },
      archive: "The Daylight Archive",
      results: "Court ledger",
      award: "Seal earned",
      earned: "The Night Court has granted your seal.",
      totals: "Seals earned"
    },
    cyber: {
      genre: "Sci-fi cyberpunk",
      name: "Neon Protocol",
      preview: "The night shift in a near-future Amsterdam.",
      art: "neon-canal.jpg",
      icon: "chip",
      color: "#0c1723",
      hero: ["Neon", "Protocol"],
      intro: "Join an Amsterdam courier crew. Practise Dutch to navigate a city of electric canals, drones and public terminals.",
      start: "Take the first shift",
      map: "Mission map",
      levelLabel: "MISSION",
      phases: { "Start here": "The First Shift", "Everyday life": "The Canal Network", "Exam practice": "The Night Dispatch" },
      chapters: {
        "read-1": ["The Transit Terminal", "Your first delivery comes with an address and a deadline. Use the notices on the terminal to work out what to do."],
        "listen-1": ["Signals on the Canal", "Messages reach your bike through a tiny speaker. Listen for changes to times, platforms and meeting points."],
        "write-1": ["Messages to Dispatch", "The crew needs clear messages to get things done. Write short requests and complete digital forms in Dutch."],
        "speak-1": ["The Open Channel", "You can reach the driver and the help desk by voice. Say what happened and ask for what you need in Dutch."],
        "knm-1": ["Neighbourhood Grid", "The network goes down. Find the right people and services to keep everyday life moving."],
        "knm-2": ["The Civic Interface", "The courier crew has work and tax questions. Identify the Dutch services that can help."],
        "read-2": ["Fine Print in the Signal", "Information is arriving faster now. Read each notice for changes, exceptions and deadlines."],
        "listen-2": ["Night Shift Updates", "Announcers are rerouting traffic and changing schedules. Listen for the latest instruction."],
        express: ["Dispatch Relay", "Your last delivery needs both a written message and a spoken handover. Make each one clear enough to act on."],
        "knm-3": ["The City Charter", "The district is debating a new transit line. Explore the history, geography and democratic rules that shape the decision."]
      },
      mock: { title: "The Midnight Run", brief: "Take a five-skill mock exam as the crew’s final delivery shift." },
      review: { title: "The Signal Log", brief: "Replay missed or skipped tasks. A correct answer clears each entry from the log." },
      archive: "The Civic Database",
      results: "Dispatch debrief",
      award: "Mission cleared",
      earned: "Dispatch has marked this mission complete.",
      totals: "Missions cleared"
    },
    drama: {
      genre: "Relationship melodrama",
      name: "Between Us",
      preview: "Two neighbours and a conversation they keep putting off.",
      art: "between-canal.jpg",
      icon: "heart",
      color: "#fbf1ed",
      hero: ["Between", "Us"],
      intro: "Follow Mara and Jules as they navigate new neighbours, mixed signals and second chances. Practise the Dutch that helps people understand each other.",
      start: "Meet Mara and Jules",
      map: "Episode guide",
      levelLabel: "EPISODE",
      phases: { "Start here": "A Chance Encounter", "Everyday life": "Getting to Know You", "Exam practice": "The Second Chance" },
      chapters: {
        "read-1": ["The Note on the Door", "Mara has just moved in. Jules leaves a note with a few local tips. Practise reading the little details that save a wasted trip."],
        "listen-1": ["Voicemail After Coffee", "The two try to meet for coffee, but plans keep changing. Listen for where and when people expect to meet."],
        "write-1": ["A Message Left Unsent", "Mara has plenty to say and only a few lines to say it. Write short Dutch messages that explain what you need."],
        "speak-1": ["Say It Out Loud", "Jules decides to ask directly after an awkward misunderstanding. Practise asking questions and telling someone what’s going on."],
        "knm-1": ["Life Across the Landing", "As Mara settles in, she and Jules learn who to talk to about housing, schools, health and neighbours."],
        "knm-2": ["Work Gets in the Way", "Different shifts make meeting harder. Explore the Dutch services people turn to for work, income and local paperwork."],
        "read-2": ["Plans on Paper", "A note, a timetable and a revised invitation tell different parts of the story. Read for the detail that changes the plan."],
        "listen-2": ["Change of Plans", "Separately, Mara and Jules receive new information. Listen for the difference between the first plan and what actually happens."],
        express: ["The Conversation", "It takes a clear message to set up a meeting and clear words to explain how things went. Practise both."],
        "knm-3": ["A Place to Call Home", "The two look beyond their street at the country they live in. Explore its geography, history, rights and democracy."]
      },
      mock: { title: "The Season Finale", brief: "Finish the story with a mock exam that puts all five skills to work." },
      review: { title: "The Second Draft", brief: "Take another look at missed and skipped tasks. A correct answer takes each one off your list." },
      archive: "The Advice Column",
      results: "Episode recap",
      award: "Episode cleared",
      earned: "You cleared this episode.",
      totals: "Episodes cleared"
    }
  };
  const root = document.querySelector("#main");
  const shell = document.querySelector(".shell");
  const picker = document.querySelector("#world-picker");
  const worldSwitch = document.querySelector("#world-switch");
  const worldKey = "dutch-route-world-v1";
  let worldId = picker ? null : "night";
  try {
    const savedWorld = localStorage.getItem(worldKey);
    if (Object.hasOwn(worlds, savedWorld)) worldId = savedWorld;
  } catch {
    // The setting can still be selected for this visit.
  }
  let story;
  const title = document.querySelector("#page-name");
  const xpBadge = document.querySelector("#top-xp");
  const nav = [...document.querySelectorAll("[data-nav]")];
  const all = new Map([...levels.flatMap(level => level.tasks), ...mock].map(q => [q.id, q]));
  const levelMap = new Map(levels.map((level, index) => [level.id, { ...level, number: index + 1 }]));
  const storageKey = "dutch-route-v1";
  const passMark = 75;
  const mockMinutes = 25;
  const skills = {
    reading: ["Reading", "Lezen", "book"],
    listening: ["Listening", "Luisteren", "headphones"],
    writing: ["Writing", "Schrijven", "pen"],
    speaking: ["Speaking", "Spreken", "mic"],
    knm: ["Dutch society", "KNM", "landmark"],
    mixed: ["Writing & speaking", "Schrijven & Spreken", "message"]
  };
  const paths = {
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3m-11-6h4v4h-4z"/>',
    heart: '<path d="M12 20 4.8 13.2a4.8 4.8 0 0 1 6.6-7l.6.6.6-.6a4.8 4.8 0 0 1 6.6 7L12 20z"/>',
    moon: '<path d="M17.8 15.5A7.5 7.5 0 0 1 8.5 6.2a8 8 0 1 0 9.3 9.3ZM17.5 3v7m-3.5-3.5h7"/>',
    eclipse: '<circle cx="12" cy="12" r="7"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5m9.4-12a5.5 5.5 0 0 0-4.9 8.6"/>',
    seal: '<path d="M12 2.5 15 5l3.9.4.4 3.9 2.2 2.7-2.2 2.7-.4 3.9-3.9.4-3 2.5L9 19l-3.9-.4-.4-3.9L2.5 12l2.2-2.7.4-3.9L9 5zM8.5 12l2.3 2.3 4.7-4.7"/>',
    candle: '<path d="M12 2c1 2.4 3 3.7 3 5.6a3 3 0 0 1-6 0C9 5.7 11 4.4 12 2ZM8 13h8v8H8zM5 21h14m-7-8v4"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6zM9 3v15m6-12v15"/>',
    flag: '<path d="M5 21V4m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
    bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
    book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
    bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8z"/>',
    headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5z"/>',
    pen: '<path d="m14 6 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20z"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/>',
    message: '<path d="M21 11a8 8 0 0 1-8 8H9l-5 2 1.4-4.1A8 8 0 1 1 21 11zM8 10h8m-8 4h5"/>',
    landmark: '<path d="m3 9 9-6 9 6H3zm2 2v7m5-7v7m4-7v7m5-7v7M3 21h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18z"/>'
  };
  const icon = (name, className = "") => `<svg class="icon ${className}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  let storageAvailable = true;
  let state = { progress: {}, misses: {}, days: [], drafts: {}, mockBest: null, last: null };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && typeof stored === "object") state = { ...state, ...stored };
  } catch {
    storageAvailable = false;
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
  }

  const count = (value, word) => `${value} ${word}${value === 1 ? "" : "s"}`;
  const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const xp = () => Object.values(state.progress).reduce((total, row) => total + row.points * 10, 0);
  const score = (correct, total) => total ? Math.round(100 * correct / total) : 0;
  const missedIds = () => Object.keys(state.misses).filter(id => all.has(id));
  const emptyValue = values => !values || (Array.isArray(values) ? values.some(value => !value?.trim()) : !values.trim());
  const cleanText = value => Array.isArray(value) ? value.join("\n") : value;
  const currentIds = () => run?.ids.filter(id => all.has(id)) ?? [];
  const taskNow = () => all.get(currentIds()[run?.index]);
  let run = null;
  let draftKey = null;
  let recorder = null;
  let microphone = null;
  let recordingUrl = null;
  let requestNumber = 0;
  let recordingTimeout = null;
  let routeFilter = "all";
  let timerId = null;

  function streak() {
    const days = new Set(state.days);
    const day = new Date();
    if (!days.has(dateKey(day))) day.setDate(day.getDate() - 1);
    let length = 0;
    while (days.has(dateKey(day))) {
      length += 1;
      day.setDate(day.getDate() - 1);
    }
    return length;
  }

  function newRun(kind, tasks, timed = false) {
    return {
      kind, ids: tasks.map(task => task.id), index: 0,
      answers: {}, marks: {}, checks: {}, skipped: {}, stage: "task",
      salt: Math.floor(Math.random() * 2147483647),
      deadline: timed ? Date.now() + mockMinutes * 60_000 : null
    };
  }

  function optionOrder(task) {
    const order = task.options.map((_, index) => index);
    let seed = [...task.id].reduce((hash, letter) => Math.imul(hash, 31) + letter.charCodeAt(0), run.salt);
    for (let index = order.length - 1; index > 0; index--) {
      seed = Math.imul(seed, 1664525) + 1013904223;
      const other = (seed >>> 0) % (index + 1);
      [order[index], order[other]] = [order[other], order[index]];
    }
    return order;
  }

  function action(label, id, options = {}) {
    const { style = "primary", symbol, disabled = false } = options;
    return `<button type="button" class="button ${style}" data-action="${id}" ${disabled ? "disabled" : ""}>${symbol ? icon(symbol) : ""}${label}</button>`;
  }

  function link(label, hash, style = "secondary", symbol = "") {
    return `<a class="button ${style}" href="#${hash}">${symbol ? icon(symbol) : ""}${label}</a>`;
  }

  function levelScene(level) {
    const [title, brief] = story.chapters[level.id] ?? [level.name, ""];
    return { title, brief };
  }

  function applyWorld() {
    story = {
      levelLabel: "LEVEL", awardIcon: "check", streakIcon: "bolt",
      mockIcon: "flag", reviewIcon: "bookmark", ...worlds[worldId]
    };
    document.documentElement.dataset.world = worldId;
    const classicStyle = document.querySelector("#classic-style");
    const storyStyle = document.querySelector("#story-style");
    if (classicStyle && storyStyle) {
      classicStyle.media = worldId === "classic" ? "all" : "not all";
      storyStyle.media = worldId === "classic" ? "not all" : "all";
    }
    const meta = document.querySelector("#theme-color");
    const favicon = document.querySelector("#site-icon");
    if (meta) meta.content = story.color;
    if (favicon) favicon.href = "./assets/" + (worldId === "night" ? "night-court-icon.png" : "route-icon.png");
    document.querySelector(".brand-icon").innerHTML = icon(story.icon);
    const brand = document.querySelector("#world-brand");
    const mapLabel = document.querySelector("#world-map-label");
    if (brand) brand.textContent = worldId === "classic" ? "INBURGERING A2" : story.name.toUpperCase();
    if (mapLabel) mapLabel.textContent = story.map;
    document.querySelector('[data-nav="mock"] .nav-icon').innerHTML = icon(story.mockIcon);
    document.querySelector('[data-nav="review"] .nav-icon').innerHTML = icon(story.reviewIcon);
  }

  function openWorldPicker() {
    if (recorder?.state === "recording") finishRecording();
    shell.hidden = true;
    picker.hidden = false;
    picker.innerHTML = `
      <div class="picker-wrap">
        <header class="picker-heading">
          <div class="picker-brand">${icon("map")} Dutch Route</div>
          <p>INBURGERING A2 · KNM</p>
          <h1 tabindex="-1">Choose your setting</h1>
          <p>Practise for the Dutch integration exam in a world you’d like to explore. Your progress follows you between settings.</p>
        </header>
        <div class="world-grid">
          ${Object.entries(worlds).map(([id, option]) => `<button type="button" class="world-card" data-choice="${id}">
            <span class="world-image"><img src="./assets/${option.art}" alt="" width="360" height="240"></span>
            <span class="world-card-content">
              <span class="world-genre">${icon(option.icon)} ${escape(option.genre)}</span>
              <span class="world-name">${escape(option.name)}</span>
              <span class="world-description">${escape(option.preview)}</span>
              <span class="world-cta">${id === worldId ? "Continue here" : "Play this setting"}</span>
            </span>
          </button>`).join("")}
        </div>
        ${worldId ? '<button class="picker-back" type="button" id="world-back">Back to game</button>' : ""}
      </div>`;
    document.title = "Choose your setting | Dutch Route";
    window.scrollTo(0, 0);
    picker.querySelector("h1").focus({ preventScroll: true });
  }

  function closeWorldPicker(id = worldId) {
    if (!Object.hasOwn(worlds, id)) return;
    const changed = worldId !== id;
    if (changed) {
      worldId = id;
      try {
        localStorage.setItem(worldKey, id);
      } catch {
        // Keep the new setting in memory when storage is unavailable.
      }
    }
    picker.hidden = true;
    picker.replaceChildren();
    shell.hidden = false;
    if (changed) applyWorld();
    render(true, true);
    if (!changed) worldSwitch?.focus();
  }

  function setPage(name, active, view = active) {
    title.textContent = name;
    root.dataset.view = view;
    xpBadge.innerHTML = `${icon("bolt")} <strong>${xp()}</strong> XP`;
    nav.forEach(item => {
      if (item.dataset.nav === active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    if (!picker || picker.hidden) {
      document.title = `${name} | Dutch Route${worldId === "classic" ? "" : ` · ${story.name}`}`;
    }
  }

  function heading(kicker, name, description) {
    return `<header class="view-heading">
      <p class="eyebrow">${kicker}</p>
      <h1 tabindex="-1">${name}</h1>
      <p>${description}</p>
    </header>`;
  }

  function dashboard() {
    const completed = levels.filter(level => (state.progress[level.id]?.best ?? 0) >= passMark).length;
    const next = levels.find(level => state.drafts[`level:${level.id}`]) ||
      levels.find(level => (state.progress[level.id]?.best ?? 0) < passMark);
    const nextName = next ? escape(levelScene(next).title) : "Mock exam";
    const nextHash = next ? `level/${next.id}` : "mock";
    const nextLabel = !next ? "Take the mock exam" : state.progress[next.id] || state.drafts[`level:${next.id}`] ? "Continue learning" : story.start;
    setPage(story.map, "route");
    root.innerHTML = `
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-picture" aria-hidden="true"></div>
        <div class="hero-content">
          <p class="hero-label"><span class="flag-nl" aria-hidden="true"></span>DUTCH CIVIC INTEGRATION · A2</p>
          <h1 tabindex="-1" id="hero-title">${escape(story.hero[0])}<br><em>${escape(story.hero[1])}</em></h1>
          <p>${escape(story.intro)}</p>
          <div class="hero-actions">${link(nextLabel, nextHash, "hero-button", "play")}
          <a class="hero-guide" href="#guide">Explore the exam guide</a></div>
        </div>
      </section>
      <div class="stats" aria-label="Your progress">
        <div class="stat"><span class="stat-icon mint">${icon(story.awardIcon)}</span><div><span>${story.totals}</span><strong>${completed}<span> / ${levels.length}</span></strong></div></div>
        <div class="stat"><span class="stat-icon peach">${icon(story.streakIcon)}</span><div><span>Study streak</span><strong>${count(streak(), "day")}</strong></div></div>
        <div class="stat"><span class="stat-icon lilac">${icon(story.mockIcon)}</span><div><span>Mock exam best</span><strong>${state.mockBest === null ? "—" : `${state.mockBest}%`}</strong></div></div>
      </div>
      <section class="route-section" aria-labelledby="route-title">
        <div class="section-head"><h2 id="route-title">${story.map}</h2>
          <p>${next ? `Next up <strong>${nextName}</strong>` : "All levels cleared"}</p></div>
        <div class="filters" aria-label="Filter levels">
          ${[["all", "All levels"], ...Object.entries(skills).filter(([key]) => key !== "mixed").map(([key, skill]) => [key, skill[0]])].map(([key, label]) => `<button type="button" data-action="filter" data-filter="${key}" aria-pressed="${key === routeFilter}">${label}</button>`).join("")}
        </div>
        <div id="level-list">${levelCards(next?.id)}</div>
      </section>
      <section class="checkpoint">
        <span class="stat-icon peach">${icon(story.mockIcon)}</span>
        <div><h2>${story.mock.title}</h2><p>Take the 20-task mock exam across all five skills.</p></div>
        ${link("Explore the mock exam", "mock", "secondary")}
      </section>
      ${storageAvailable ? "" : '<p class="muted storage-note" role="status">Browser storage is unavailable. Your progress lasts until you close or reload this page.</p>'}`;
  }

  function levelCards(nextId) {
    const filtered = levels.filter(level => routeFilter === "all" || level.tasks.some(task => task.type === routeFilter));
    return [...new Set(filtered.map(level => level.phase))].map(phase => `
      <section class="phase" aria-label="${escape(story.phases[phase] ?? phase)}">
        <h3>${escape(story.phases[phase] ?? phase)}</h3>
        <div class="level-grid">${filtered.filter(level => level.phase === phase).map(level => {
          const info = levelMap.get(level.id);
          const chapter = levelScene(level);
          const history = state.progress[level.id];
          const draft = state.drafts[`level:${level.id}`];
          const cleared = (history?.best ?? 0) >= passMark;
          const status = draft ? "In progress" : cleared ? story.award : level.id === nextId ? "Up next" : "";
          const cta = draft ? "Resume level" : history ? "Play again" : "Start level";
          return `<article class="level-card ${level.id === nextId ? "recommended" : ""}">
            <div class="card-top"><span class="skill-icon ${level.skill}">${icon(skills[level.skill][2])}</span>
              ${status ? `<span class="card-status ${cleared && !draft ? "cleared" : ""}">${cleared && !draft ? icon(story.awardIcon) : ""}${status}</span>` : ""}</div>
            <p class="level-number">${story.levelLabel} ${String(info.number).padStart(2, "0")} <span>·</span> ${skills[level.skill][0]}</p>
            <h4>${escape(chapter.title)}</h4>
            <p class="card-description">${escape(level.description)}</p>
            <div class="card-bottom"><span>${history ? `Best ${history.best}%` : count(level.tasks.length, "task")}</span>
              <a class="card-action" href="#level/${level.id}" aria-label="${cta}: ${escape(chapter.title)}">${cta}</a></div>
          </article>`;
        }).join("")}</div>
      </section>`).join("");
  }

  function mockLanding() {
    setPage("Mock exam", "mock");
    const draft = state.drafts.mock;
    root.innerHTML = `${heading("A2 MOCK EXAM", story.mock.title, story.mock.brief)}
      <section class="sheet mock-sheet trial-sheet">
        <div class="card-top"><span class="skill-icon mock">${icon(story.mockIcon)}</span>${state.mockBest === null ? "" : `<span class="card-status cleared">Best ${state.mockBest}%</span>`}</div>
        <h2>A 20-task rehearsal</h2>
        <p>Four tasks each for reading, listening, writing, speaking and KNM. Mark your own writing and speaking against checklists at the end.</p>
        <div class="mock-skills">${Object.entries(skills).filter(([key]) => key !== "mixed").map(([key, skill]) => `<span class="mock-skill ${key}">${icon(skill[2])}${skill[0]}</span>`).join("")}</div>
        <div class="button-row">${draft
          ? `${link("Resume mock", draft.stage === "score" ? "mock/score" : "mock/play", "primary", "play")}${action("Start a new mock", "restart-mock", { style: "quiet" })}`
          : `${action(`Start ${mockMinutes}-minute mock`, "start-mock", { symbol: "clock" })}${action("Practise without a timer", "start-untimed", { style: "secondary" })}`}</div>
        <p class="muted">This shorter practice round uses a game score. DUO provides full-length sample exams in the exam guide.</p>
      </section>`;
  }

  function reviewLanding() {
    setPage("Review", "review");
    const ids = missedIds();
    const draft = state.drafts.review;
    root.innerHTML = `${heading("REVIEW MISSED TASKS", story.review.title, story.review.brief)}
      <section class="sheet mock-sheet grimoire-sheet">
        <span class="skill-icon reading">${icon(story.reviewIcon)}</span>
        <h2>${ids.length ? `${count(ids.length, "task")} to review` : "You’re all caught up"}</h2>
        <p>${ids.length ? "Try these again for a fresh score. You’ll see explanations and vocabulary as you go." : "Tasks appear here after you finish a level or mock exam if you missed or skipped them."}</p>
        ${ids.length ? `<div class="mock-skills">${Object.entries(skills).map(([key, skill]) => {
          const total = ids.filter(id => all.get(id).type === key).length;
          return total ? `<span class="mock-skill ${key}">${icon(skill[2])}${skill[0]} · ${total}</span>` : "";
        }).join("")}</div>` : ""}
        <div class="button-row">${draft || ids.length ? link(draft ? "Resume review" : "Start review", "review/play", "primary", "play") : link("Go to the learning route", "route", "primary")}</div>
      </section>`;
  }

  function sources(keys) {
    return `<ul class="source-links">${keys.map(key => {
      const [label, url] = guide.links[key];
      return `<li><a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a></li>`;
    }).join("")}</ul>`;
  }

  function examGuide() {
    setPage("Exam guide", "guide");
    root.innerHTML = `${heading("A2 NATURALISATION EXAM GUIDE", story.archive, `A2, KNM and the practical steps from your first booking to the diploma. Sources checked ${guide.reviewed}.`)}
      <div class="guide-layout">
        <section class="sheet guide-section">
          <h2>What the A2 exams look like</h2>
          <div class="exam-list">${guide.exams.map(([label, dutch, time, details]) => `<article>
            <div><h3>${escape(label)}</h3><p lang="nl">${escape(dutch)}</p></div>
            <div><span class="duration">${icon("clock")}${time}</span><p>${escape(details)}</p></div>
          </article>`).join("")}</div>
          ${sources(["language", "knowledge", "practice"])}
        </section>
        <section class="sheet guide-section topic-sheet">
          <h2>The eight KNM themes</h2>
          <p>DUO updated the KNM exam in July 2025. Use the revised syllabus and current DUO practice exams.</p>
          <ul class="topics">${topics.map(topic => `<li>${icon("check")}${escape(topic)}</li>`).join("")}</ul>
          ${sources(["syllabus", "changes"])}
        </section>
      </div>
      <section class="sheet guide-section">
        <h2>Naturalisation and exam logistics</h2>
        <div class="accordions">${guide.sections.map(section => `<details>
          <summary>${escape(section.title)}</summary>
          ${section.paragraphs.map(p => `<p>${escape(p)}</p>`).join("")}
          ${sources(section.sources)}
        </details>`).join("")}</div>
      </section>
      <section class="sheet guide-section">
        <h2>How to practise each skill</h2>
        <div class="study-grid">${guide.study.map(([label, detail]) => `<article><h3>${label}</h3><p>${escape(detail)}</p></article>`).join("")}</div>
        <div class="button-row"><a class="button primary" href="${guide.links.practice[1]}" target="_blank" rel="noopener noreferrer">${icon("book")}Open DUO practice exams</a></div>
      </section>`;
  }

  function setDraft(key, next) {
    draftKey = key;
    run = next;
    state.drafts[key] = next;
    save();
  }

  function runPage() {
    const task = taskNow();
    const ids = currentIds();
    const isMock = run.kind === "mock";
    const isFeedback = run.stage === "feedback";
    const level = run.kind === "level" ? levelMap.get(draftKey.split(":")[1]) : null;
    const skill = skills[task.type];
    const scene = level ? levelScene(level) : isMock ? story.mock : story.review;
    const badge = level ? `${story.levelLabel} ${String(level.number).padStart(2, "0")}` : run.kind === "review" ? "REVIEW" : "MOCK EXAM";
    const exit = isMock ? "mock" : run.kind === "review" ? "review" : "route";
    const value = run.answers[task.id];
    setPage(scene.title, exit, "session");
    root.innerHTML = `
      <div class="session">
        <div class="session-header">
          <div><a class="exit-control" href="#${exit}">${icon("close")} Save & exit</a></div>
          <div class="session-count">Task ${run.index + 1} of ${ids.length}</div>
          <div class="session-right">${run.deadline ? `<span class="timer">${icon("clock")}<span id="clock" role="timer" aria-label="Time remaining"></span></span>` : ""}</div>
        </div>
        <progress class="session-progress" value="${run.index + 1}" max="${ids.length}" aria-label="Task progress"></progress>
        <article class="sheet exercise">
          <div class="exercise-meta">
            <span class="skill-icon ${task.type}">${icon(skill[2])}</span>
            <div><p class="eyebrow">${badge} · ${skill[0].toUpperCase()}</p>
            <span lang="nl">${skill[1]}</span></div>
          </div>
          <h1 tabindex="-1">${escape(scene.title)}</h1>
          ${level && scene.brief && run.index === 0 && !isFeedback ? `<p class="chapter-brief">${escape(scene.brief)}</p>` : ""}
          <p class="exercise-instruction">${{
            reading: "Read the text and choose one answer.",
            listening: "Listen to the clip and choose one answer.",
            knm: "Choose the best response to the situation.",
            writing: task.fields ? "Fill in the form in Dutch." : "Write your answer in Dutch.",
            speaking: "Say your answer aloud in Dutch. You can record it for playback."
          }[task.type]}</p>
          ${task.topic ? `<span class="topic-chip">${escape(task.topic)}</span>` : ""}
          ${task.type === "reading" ? `<blockquote class="passage" lang="nl">${escape(task.passage)}</blockquote>` : ""}
          ${task.type === "listening" ? listeningPlayer(task, isMock, isFeedback) : ""}
          <h2 class="task-prompt" id="task-prompt" tabindex="-1" lang="nl">${escape(task.prompt)}</h2>
          ${task.options ? choices(task, value, isFeedback) : answerBox(task, value, isFeedback)}
          ${isFeedback ? questionFeedback(task) : !isMock && task.type !== "listening" ? `<details class="helper"><summary>Show vocabulary hint</summary><p>${escape(task.vocabulary)}</p></details>` : ""}
          <div class="task-actions">
            ${isMock && run.index > 0 ? action("Previous", "prev-task", { style: "quiet" }) : ""}
            ${isFeedback
              ? (task.options || run.skipped[task.id] ? action(run.index + 1 === ids.length ? "See results" : "Next task", "next-task")
                : action(run.index + 1 === ids.length ? "Save self-check & see results" : "Save self-check", "save-checks"))
              : `${action("Skip task", "skip-task", { style: "quiet" })}
                ${action(isMock ? (run.index + 1 === ids.length ? "Submit mock" : "Next task")
                  : task.options ? "Check answer" : task.type === "speaking" ? "I answered aloud" : "See model answer",
                "check-task", { disabled: task.options ? !Number.isInteger(value) : task.type === "writing" && emptyValue(value) })}`}
          </div>
        </article>
      </div>`;
    startTimer();
  }

  function listeningPlayer(task, isMock, isFeedback) {
    return `<div class="player">
      <audio id="clip" preload="none" src="./assets/audio/${task.id}.mp3"></audio>
      <span class="player-icon">${icon("headphones")}</span>
      <div class="player-copy"><strong>Dutch audio clip</strong><span id="audio-status" role="status">Ready to play</span></div>
      <div class="player-actions">${action("Play audio", "play-audio", { style: "soft", symbol: "play" })}${isMock ? "" : action("Play slowly", "play-slow", { style: "quiet" })}</div>
    </div>${!isMock && !isFeedback ? `<details class="helper"><summary>Show transcript</summary><p lang="nl">${escape(task.passage)}</p></details>` : ""}`;
  }

  function choices(task, value, isFeedback) {
    return `<fieldset class="choices" aria-labelledby="task-prompt" lang="nl" ${isFeedback ? "disabled" : ""}>
      ${optionOrder(task).map((option, index) => {
        const marker = isFeedback && option === task.answer ? icon("check") : isFeedback && option === value ? icon("close") : "";
        const css = isFeedback && option === task.answer ? "correct" : isFeedback && option === value ? "incorrect" : "";
        return `<label class="option ${css}">
          <input type="radio" name="answer" value="${option}" ${option === value ? "checked" : ""}>
          <span class="option-letter" aria-hidden="true">${"ABC"[index]}</span><span>${escape(task.options[option])}</span>${marker}
        </label>`;
      }).join("")}
    </fieldset>`;
  }

  function answerBox(task, value, isFeedback) {
    if (task.type === "speaking") {
      return `<div class="speaking-box">
        ${isFeedback ? "" : `<p>Use your microphone or answer aloud without recording.</p>
        <div class="button-row">${action("Record answer", "record", { style: "soft", symbol: "mic" })}
        ${action("Stop recording", "stop-record", { style: "quiet", symbol: "stop", disabled: true })}</div>`}
        <div id="record-status" class="muted" role="status"></div>
        <audio id="recorded" controls preload="metadata" aria-label="Play your recorded answer" hidden></audio>
        ${isFeedback ? "" : "<p class=\"muted\">Playback is available on this task. Audio stays on this device.</p>"}
      </div>`;
    }
    if (isFeedback) {
      return value && !run.skipped[task.id] ? `<p class="response-label">Your answer</p><pre class="passage answer-text" lang="nl">${escape(cleanText(value))}</pre>` : "";
    }
    if (task.fields) {
      return `<div class="form-fields">${task.fields.map((field, index) => `<label lang="nl">${escape(field)}
        <input type="text" autocomplete="off" maxlength="240" data-field="${index}" value="${escape(value?.[index] ?? "")}">
      </label>`).join("")}</div>`;
    }
    return `<label class="response-label" for="written">Your answer</label>
      <textarea id="written" lang="nl" rows="5" maxlength="1600" spellcheck="false" placeholder="Schrijf hier uw antwoord.">${escape(value)}</textarea>`;
  }

  function rubric(task) {
    return `<fieldset class="rubric"><legend>Mark each point you covered</legend>
      ${task.checks.map((check, index) => `<label><input type="checkbox" data-rubric="${task.id}" value="${index}" ${run.checks[task.id]?.includes(index) ? "checked" : ""}> <span>${escape(check)}</span></label>`).join("")}
    </fieldset>`;
  }

  function questionFeedback(task) {
    if (task.options) {
      const ok = run.answers[task.id] === task.answer;
      return `<div class="feedback ${ok ? "positive" : "correction"}" tabindex="-1" id="feedback">
        <strong>${ok ? "Correct!" : run.skipped[task.id] ? "Answer revealed" : "Here’s what to notice"}</strong>
        <p>${escape(task.explanation)}</p><p class="vocabulary">${escape(task.vocabulary)}</p>
        ${task.type === "listening" ? `<details class="helper"><summary>Read the transcript</summary><p lang="nl">${escape(task.passage)}</p></details>` : ""}
      </div>`;
    }
    return `<div class="feedback open-feedback" tabindex="-1" id="feedback">
      <strong>Model answer</strong><p class="model" lang="nl">${escape(task.model)}</p>
      <p class="vocabulary">${escape(task.vocabulary)}</p>
      ${run.skipped[task.id] ? "" : `<p>Compare the meaning with your answer. Other clear Dutch wording can work.</p>${rubric(task)}`}
    </div>`;
  }

  function scoreMockPage() {
    setPage("Mark your mock exam", "mock", "marking");
    const openTasks = currentIds().map(id => all.get(id)).filter(task => !task.options && !run.skipped[task.id] && (task.type === "speaking" ? run.answers[task.id] : !emptyValue(run.answers[task.id])));
    if (!openTasks.length) {
      finishRun();
      return;
    }
    root.innerHTML = `${heading(story.mock.title.toUpperCase(), "Mark your mock exam", "Compare your writing and speaking with the model answers. Tick the points you covered to include those tasks in your score.")}
      <div class="marking-grid">
        ${openTasks.map(task => `<article class="sheet marking-card">
          <p class="eyebrow">${skills[task.type][0].toUpperCase()}</p>
          <h2 lang="nl">${escape(task.prompt)}</h2>
          ${task.type === "writing" ? `<p class="response-label">Your answer</p><pre class="passage answer-text" lang="nl">${escape(cleanText(run.answers[task.id]))}</pre>` : "<p>Recall what you said for this task.</p>"}
          <p class="response-label">Model answer</p><pre class="passage answer-text" lang="nl">${escape(task.model)}</pre>
          ${rubric(task)}
        </article>`).join("")}
      </div>
      <div class="button-row score-actions">${action("See mock results", "finish-mock", { symbol: "check" })}${link("Save & exit", "mock", "quiet")}</div>`;
  }

  function resultPage() {
    const result = state.last;
    if (!result) { dashboard(); return; }
    const level = result.kind === "level" ? levelMap.get(result.levelId) : null;
    const cleared = result.percent >= passMark;
    const nextLevel = level ? levels[level.number] : null;
    const resultSkills = Object.entries(result.skills);
    const active = result.kind === "level" ? "route" : result.kind;
    const label = level ? levelScene(level).title : story[result.kind]?.title ?? "Practice";
    setPage("Results", active, "result");
    root.innerHTML = `${heading(story.results.toUpperCase(), level ? cleared ? "Level cleared!" : "Keep practising" : result.kind === "mock" ? "Mock exam results" : "Review complete", `${escape(label)} · ${result.correct} of ${result.total} tasks met the practice criteria.`)}
      <section class="sheet result-sheet">
        <div class="result-top">
          <div class="score-disc ${level && cleared ? "stamped" : ""}">${level && cleared ? icon(story.awardIcon) : ""}<strong>${result.percent}%</strong><span>Practice score</span></div>
          <div>
            <h2>${result.kind === "level" ? cleared ? story.earned : `Score ${passMark}% to clear this level.` : result.kind === "mock" ? "Your score by exam skill" : `${count(missedIds().length, "task")} left to review`}</h2>
            <p>${result.kind === "mock" ? "Writing and speaking scores come from your self-check. See the official samples before booking." :
              result.kind === "review" ? "Correct responses are removed from your review list." :
              result.xp ? `You earned ${result.xp} XP by improving your level best.` : "XP is awarded when you improve your best score on a level."}</p>
          </div>
        </div>
        ${resultSkills.length > 1 ? `<ul class="score-skills">${resultSkills.map(([kind, record]) => `<li><span>${icon(skills[kind][2])}${skills[kind][0]}</span><progress value="${record.correct}" max="${record.total}" aria-label="${skills[kind][0]} score"></progress><strong>${record.correct}/${record.total}</strong></li>`).join("")}</ul>` : ""}
        <div class="button-row">
          ${nextLevel && cleared ? link("Play next level", `level/${nextLevel.id}`, "primary", "play")
            : level ? link(cleared ? "Back to the learning route" : "Retry this level", cleared ? "route" : `level/${level.id}`, "primary")
            : link(missedIds().length ? "Review missed tasks" : "Back to the learning route", missedIds().length ? "review" : "route", "primary")}
          ${level && missedIds().length ? link("Review missed tasks", "review") : ""}
          ${result.kind === "mock" ? link("Open exam guide", "guide") : ""}
        </div>
      </section>
      <section class="sheet guide-section">
        <h2>Task-by-task feedback</h2>
        <div class="accordions">${result.items.map((item, index) => {
          const { id, ok, answer, skipped } = item;
          const task = all.get(id);
          if (!task) return "";
          const response = task.options ? task.options[answer] : task.type === "writing" ? cleanText(answer) : "";
          return `<details><summary><span class="result-mark ${ok ? "right" : "wrong"}">${icon(ok ? "check" : "circle")}</span>
            <span>${index + 1}. ${skills[task.type][0]}<span class="summary-status"> · ${ok ? "Met criteria" : skipped ? "Skipped" : "Review"}</span></span></summary>
            ${task.type === "reading" || task.type === "listening" ? `<blockquote class="passage" lang="nl">${escape(task.passage)}</blockquote>` : ""}
            <p lang="nl">${escape(task.prompt)}</p>
            ${response ? `<p>Your answer <span lang="nl">${escape(response)}</span></p>` : ""}
            <p class="response-label">${task.options ? "Correct answer" : "Model answer"}</p>
            <pre class="passage answer-text" lang="nl">${escape(task.options ? task.options[task.answer] : task.model)}</pre>
            ${task.options ? `<p>${escape(task.explanation)}</p>` : ""}<p class="vocabulary">${escape(task.vocabulary)}</p>
          </details>`;
        }).join("")}</div>
      </section>`;
  }

  function showHash(hash) {
    const newHash = `#${hash}`;
    if (location.hash === newHash) render(true);
    else location.hash = newHash;
  }

  function render(navigate = false, keepRecording = false) {
    if (!worldId) {
      openWorldPicker();
      return;
    }
    clearInterval(timerId);
    if (!keepRecording) releaseRecording();
    run = null;
    draftKey = null;
    const [page, subpage] = location.hash.slice(1).split("/");
    if (page === "level" && levelMap.has(subpage)) {
      const level = levelMap.get(subpage);
      const key = `level:${level.id}`;
      setDraft(key, state.drafts[key] ?? newRun("level", level.tasks));
      runPage();
    } else if (page === "mock" && subpage && state.drafts.mock) {
      setDraft("mock", state.drafts.mock);
      if (run.stage === "score") scoreMockPage();
      else runPage();
    } else if (page === "review" && subpage && (state.drafts.review || missedIds().length)) {
      setDraft("review", state.drafts.review ?? newRun("review", missedIds().map(id => all.get(id))));
      runPage();
    } else {
      const views = { mock: mockLanding, review: reviewLanding, guide: examGuide, result: resultPage };
      (Object.hasOwn(views, page) ? views[page] : dashboard)();
    }
    if (keepRecording) attachRecording();
    if (navigate && (!picker || picker.hidden)) {
      window.scrollTo(0, 0);
      root.querySelector("h1")?.focus({ preventScroll: true });
    }
  }

  function taskTransition() {
    releaseRecording();
    save();
    runPage();
    window.scrollTo(0, 0);
    root.querySelector("#task-prompt")?.focus({ preventScroll: true });
  }

  function stepTask() {
    if (run.index + 1 >= currentIds().length) {
      if (run.kind === "mock") submitMock();
      else finishRun();
      return;
    }
    run.index += 1;
    run.stage = "task";
    taskTransition();
  }

  function checkTask(skipped = false) {
    const task = taskNow();
    if (!task) return;
    if (skipped) {
      delete run.answers[task.id];
      run.skipped[task.id] = true;
    } else {
      delete run.skipped[task.id];
      if (task.type === "speaking") run.answers[task.id] = true;
    }
    if (run.kind === "mock") {
      stepTask();
      return;
    }
    if (task.options || skipped) run.marks[task.id] = !skipped && run.answers[task.id] === task.answer;
    if (recorder?.state === "recording") finishRecording();
    run.stage = "feedback";
    save();
    runPage();
    attachRecording();
    root.querySelector("#feedback")?.focus();
  }

  function meetsChecks(task) {
    return (run.checks[task.id]?.length ?? 0) === task.checks.length;
  }

  function submitMock() {
    for (const id of currentIds()) {
      const task = all.get(id);
      const value = run.answers[id];
      const blank = task.options ? !Number.isInteger(value) : task.type === "speaking" ? !value : emptyValue(value);
      if (blank) run.skipped[id] = true;
      if (task.options) run.marks[id] = value === task.answer;
    }
    run.stage = "score";
    clearInterval(timerId);
    save();
    showHash("mock/score");
  }

  function finishRun() {
    const ids = currentIds();
    const resultSkills = {};
    const items = ids.map(id => {
      const task = all.get(id);
      const ok = run.marks[id] === true;
      const skipped = Boolean(run.skipped[id]);
      resultSkills[task.type] ??= { correct: 0, total: 0 };
      resultSkills[task.type].total += 1;
      if (ok) {
        resultSkills[task.type].correct += 1;
        delete state.misses[id];
      } else {
        state.misses[id] = (state.misses[id] ?? 0) + 1;
      }
      return { id, ok, skipped, answer: run.answers[id] };
    });
    const correct = items.filter(item => item.ok).length;
    const percent = score(correct, items.length);
    const levelId = run.kind === "level" ? draftKey.split(":")[1] : null;
    let earned = 0;
    if (levelId) {
      const previous = state.progress[levelId];
      const bestPoints = Math.max(previous?.points ?? 0, correct);
      earned = (bestPoints - (previous?.points ?? 0)) * 10;
      state.progress[levelId] = { best: Math.max(previous?.best ?? 0, percent), points: bestPoints };
    }
    if (run.kind === "mock") state.mockBest = Math.max(state.mockBest ?? 0, percent);
    if (items.some(item => !item.skipped)) state.days = [...new Set([...state.days, dateKey(new Date())])];
    state.last = { levelId, kind: run.kind, correct, percent, total: items.length, skills: resultSkills, items, xp: earned };
    delete state.drafts[draftKey];
    clearInterval(timerId);
    save();
    showHash("result");
  }

  function startTimer() {
    clearInterval(timerId);
    const clock = root.querySelector("#clock");
    if (!clock) return;
    const update = () => {
      const seconds = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
      clock.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
      clock.parentElement.classList.toggle("urgent", seconds < 120);
      if (!seconds) submitMock();
    };
    timerId = setInterval(update, 500);
    update();
  }

  async function playClip(slow) {
    const clip = root.querySelector("#clip");
    const status = root.querySelector("#audio-status");
    if (!clip || !status) return;
    try {
      clip.currentTime = 0;
      clip.playbackRate = slow ? 0.76 : 1;
      clip.onended = () => { status.textContent = "Ready to replay"; };
      await clip.play();
      status.textContent = slow ? "Playing slowly" : "Playing";
    } catch {
      status.textContent = "Audio could not play. Try again.";
    }
  }

  function setRecordStatus(message) {
    const status = root.querySelector("#record-status");
    if (status) status.textContent = message;
  }

  function recordButtons(recording, pending = false) {
    const start = root.querySelector('[data-action="record"]');
    const stop = root.querySelector('[data-action="stop-record"]');
    if (start) start.disabled = recording || pending;
    if (stop) stop.disabled = !recording;
  }

  function attachRecording() {
    const player = root.querySelector("#recorded");
    if (!player || !recordingUrl) return;
    player.src = recordingUrl;
    player.hidden = false;
  }

  async function startRecording() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setRecordStatus("Microphone recording is unavailable. Say your answer aloud and continue.");
      return;
    }
    const request = ++requestNumber;
    const id = taskNow()?.id;
    recordButtons(false, true);
    setRecordStatus("Waiting for microphone access…");
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (request !== requestNumber || taskNow()?.id !== id || run.stage !== "task" || (picker && !picker.hidden)) {
        stream.getTracks().forEach(track => track.stop());
        if (request === requestNumber) {
          recordButtons(false);
          setRecordStatus("");
        }
        return;
      }
      microphone = stream;
      const segments = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event => { if (event.data.size) segments.push(event.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        if (request !== requestNumber || taskNow()?.id !== id) return;
        microphone = null;
        recorder = null;
        recordButtons(false);
        if (segments.length) {
          if (recordingUrl) URL.revokeObjectURL(recordingUrl);
          recordingUrl = URL.createObjectURL(new Blob(segments, { type: segments[0].type }));
          attachRecording();
          setRecordStatus("Recording ready to play.");
        }
      };
      recorder.onerror = () => {
        releaseRecording();
        recordButtons(false);
        setRecordStatus("Recording stopped. You can answer aloud and continue.");
      };
      recorder.start();
      recordingTimeout = setTimeout(finishRecording, 90_000);
      recordButtons(true);
      setRecordStatus("Recording…");
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      if (request === requestNumber) {
        microphone = null;
        recorder = null;
        recordButtons(false);
        setRecordStatus("Microphone access is unavailable. Say your answer aloud and continue.");
      }
    }
  }

  function finishRecording() {
    clearTimeout(recordingTimeout);
    if (recorder?.state === "recording") recorder.stop();
    recordButtons(false);
  }

  function releaseRecording() {
    requestNumber += 1;
    finishRecording();
    microphone?.getTracks().forEach(track => track.stop());
    microphone = null;
    recorder = null;
    if (recordingUrl) URL.revokeObjectURL(recordingUrl);
    recordingUrl = null;
  }

  function startMock(timed) {
    setDraft("mock", newRun("mock", mock, timed));
    showHash("mock/play");
  }

  root.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const task = taskNow();
    switch (button.dataset.action) {
      case "filter": {
        routeFilter = button.dataset.filter;
        const selected = levels.find(level => state.drafts[`level:${level.id}`]) ||
          levels.find(level => (state.progress[level.id]?.best ?? 0) < passMark);
        root.querySelector("#level-list").innerHTML = levelCards(selected?.id);
        root.querySelectorAll("[data-filter]").forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
        break;
      }
      case "start-mock":
        startMock(true);
        break;
      case "start-untimed":
        startMock(false);
        break;
      case "restart-mock":
        if (window.confirm("Replace the unfinished mock exam?")) {
          delete state.drafts.mock;
          save();
          render(true);
        }
        break;
      case "check-task":
        checkTask();
        break;
      case "skip-task":
        checkTask(true);
        break;
      case "next-task":
        stepTask();
        break;
      case "prev-task":
        run.index -= 1;
        taskTransition();
        break;
      case "save-checks":
        run.marks[task.id] = meetsChecks(task);
        stepTask();
        break;
      case "finish-mock":
        for (const id of currentIds()) {
          const question = all.get(id);
          if (!question.options) run.marks[id] = !run.skipped[id] && meetsChecks(question);
        }
        finishRun();
        break;
      case "play-audio":
      case "play-slow":
        playClip(button.dataset.action === "play-slow");
        break;
      case "record":
        startRecording();
        break;
      case "stop-record":
        finishRecording();
        break;
      default:
        break;
    }
  });

  root.addEventListener("input", event => {
    const task = taskNow();
    if (!task) return;
    const target = event.target;
    if (target.dataset.rubric) {
      const id = target.dataset.rubric;
      run.checks[id] = [...root.querySelectorAll(`[data-rubric="${id}"]:checked`)].map(input => Number(input.value));
      save();
      return;
    }
    if (target.name === "answer") run.answers[task.id] = Number(target.value);
    else if (target.id === "written") run.answers[task.id] = target.value;
    else if (target.dataset.field !== undefined) {
      run.answers[task.id] = [...root.querySelectorAll("[data-field]")].map(input => input.value);
    } else return;
    delete run.skipped[task.id];
    const check = root.querySelector('[data-action="check-task"]');
    if (check) check.disabled = task.type === "writing" && emptyValue(run.answers[task.id]);
    save();
  });

  document.querySelector(".skip-link").addEventListener("click", event => {
    event.preventDefault();
    (picker && !picker.hidden ? picker : root).focus();
  });
  document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  worldSwitch?.addEventListener("click", openWorldPicker);
  picker?.addEventListener("click", event => {
    const selection = event.target.closest("[data-choice]");
    if (selection) closeWorldPicker(selection.dataset.choice);
    else if (event.target.closest("#world-back")) closeWorldPicker();
  });
  picker?.addEventListener("keydown", event => {
    if (event.key === "Escape" && worldId) closeWorldPicker();
  });
  if (worldId) {
    applyWorld();
    shell.hidden = false;
  }
  window.addEventListener("hashchange", () => render(true));
  window.addEventListener("pagehide", releaseRecording);
  render();
})();
