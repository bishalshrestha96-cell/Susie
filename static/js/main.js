(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const cfg = window.STORY_CONFIG || {herName:"Susie", senderName:"Someone who thinks you're pretty wonderful"};

  const scenes = {
    welcome: $("#sceneWelcome"),
    proposal: $("#sceneProposal"),
    question: $("#sceneQuestion"),
    no: $("#sceneNo"),
    yes: $("#sceneYes")
  };
  const progress = {welcome:8, proposal:35, question:65, no:100, yes:100};
  let currentScene = "welcome";
  let chosenSky = "day";
  let petalsTimer = null;
  let proposalTimer = null;
  let hasStarted = false;

  // Build a scalable cartoon from the reusable SVG template.
  function mountBoy(targetId, extraClass = "") {
    const target = document.getElementById(targetId);
    const template = $("#boyTemplate");
    if (!target || !template) return;
    target.classList.add("character-wrap");
    if (extraClass) target.classList.add(extraClass);
    target.appendChild(template.content.cloneNode(true));
  }
  mountBoy("proposalCharacter");
  mountBoy("sleepCharacter");
  mountBoy("yesCharacter");

  // Decorative sky, garden and particle layers.
  function buildStars() {
    const container = $("#stars");
    for (let i = 0; i < 115; i++) {
      const star = document.createElement("i");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 68}%`;
      star.style.setProperty("--duration", `${2 + Math.random() * 4}s`);
      star.style.setProperty("--delay", `${Math.random() * -5}s`);
      star.style.opacity = `${.25 + Math.random() * .7}`;
      star.style.width = star.style.height = `${1 + Math.random() * 2.3}px`;
      container.appendChild(star);
    }
  }
  function buildFireflies() {
    const container = $("#fireflies");
    for (let i = 0; i < 24; i++) {
      const f = document.createElement("i");
      f.className = "firefly";
      f.style.left = `${8 + Math.random() * 84}%`;
      f.style.top = `${35 + Math.random() * 55}%`;
      f.style.setProperty("--d", `${3 + Math.random() * 7}s`);
      f.style.setProperty("--x", `${-35 + Math.random() * 70}px`);
      f.style.setProperty("--y", `${-35 + Math.random() * 70}px`);
      f.style.animationDelay = `${Math.random() * -7}s`;
      container.appendChild(f);
    }
  }
  function buildGarden() {
    const patches = [$(".patch-left"), $(".patch-right")];
    const palette = ["#f2a7bd", "#f7c9a0", "#e9a6d0", "#f6e0a0", "#c9b0e9"];
    patches.forEach((patch, p) => {
      for (let i = 0; i < 13; i++) {
        const g = document.createElement("span");
        g.className = "garden-flower";
        g.style.setProperty("--size", `${15 + Math.random() * 24}px`);
        g.style.setProperty("--left", `${Math.random() * 95}%`);
        g.style.setProperty("--bottom", `${Math.random() * 22}%`);
        g.style.setProperty("--tilt", `${-8 + Math.random() * 16}deg`);
        g.style.setProperty("--sway", `${2.5 + Math.random() * 3}s`);
        const color = palette[Math.floor(Math.random() * palette.length)];
        g.style.setProperty("--petal", color);
        g.style.animationDelay = `${Math.random() * -3}s`;
        g.innerHTML = `<i class="stem"></i><i class="leaf"></i><span class="head">${Array.from({length:6},()=>'<i class="petal"></i>').join("")}<i class="centre"></i></span>`;
        patch.appendChild(g);
      }
    });
  }
  function buildGrass() {
    [$(".patch-left"), $(".patch-right")].forEach(patch => {
      for (let i = 0; i < 30; i++) {
        const blade = document.createElement("i");
        blade.className = "grass-blade";
        blade.style.left = `${Math.random() * 100}%`;
        blade.style.setProperty("--h", `${12 + Math.random() * 38}px`);
        blade.style.setProperty("--r", `${-32 + Math.random() * 64}deg`);
        patch.appendChild(blade);
      }
    });
  }
  function buildPetals() {
    const layer = $("#petals");
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("i");
      p.className = "falling-petal";
      p.style.setProperty("--x", `${Math.random() * 100}%`);
      p.style.setProperty("--fall", `${9 + Math.random() * 13}s`);
      p.style.setProperty("--delay", `${Math.random() * -20}s`);
      p.style.transform = `scale(${.5 + Math.random() * .8})`;
      layer.appendChild(p);
    }
  }
  function buildSparkles() {
    const target = $("#proposalSparkles");
    for (let i = 0; i < 20; i++) {
      const s = document.createElement("i");
      s.className = "proposal-sparkle";
      s.textContent = i % 3 === 0 ? "✦" : "✧";
      s.style.left = `${20 + Math.random() * 60}%`;
      s.style.top = `${12 + Math.random() * 72}%`;
      s.style.animationDelay = `${Math.random() * -2}s`;
      target.appendChild(s);
    }
  }
  function buildBedroomStars() {
    const target = $("#bedStars");
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("i");
      s.className = "window-star";
      s.textContent = "✦";
      s.style.left = `${Math.random() * 95}%`;
      s.style.top = `${Math.random() * 95}%`;
      s.style.animationDelay = `${Math.random() * 3}s`;
      target.appendChild(s);
    }
  }
  buildStars(); buildFireflies(); buildGarden(); buildGrass();
  buildPetals(); buildSparkles(); buildBedroomStars();

  function setTheme(theme, animate = true) {
    chosenSky = theme;
    document.body.classList.toggle("night", theme === "night");
    $("#dayChoice").classList.toggle("selected", theme === "day");
    $("#nightChoice").classList.toggle("selected", theme === "night");
    $("#dayChoice").setAttribute("aria-pressed", String(theme === "day"));
    $("#nightChoice").setAttribute("aria-pressed", String(theme === "night"));
    $(".sky-switch").classList.toggle("is-night", theme === "night");
    $("meta[name='theme-color']")?.setAttribute("content", theme === "night" ? "#171b38" : "#f8dce7");
    if (animate && theme === "night") {
      window.setTimeout(() => {
        if (chosenSky === "night" && Math.random() > .25) {
          $(".shooting-star").classList.remove("fly");
          void $(".shooting-star").offsetWidth;
          $(".shooting-star").classList.add("fly");
        }
      }, 800);
    }
  }
  $("#dayChoice").addEventListener("click", () => setTheme("day"));
  $("#nightChoice").addEventListener("click", () => setTheme("night"));

  function updateProgress(sceneName) {
    $("#progressBar").style.width = `${progress[sceneName] || 8}%`;
    const labels = {welcome:"A little surprise",proposal:"A flower for you",question:"One little question",no:"Sweet dreams",yes:"Under the stars"};
    $("#progressLabel").textContent = labels[sceneName] || "A little surprise";
  }

  function showScene(name) {
    const previous = scenes[currentScene];
    const next = scenes[name];
    if (!next) return;
    if (proposalTimer) window.clearTimeout(proposalTimer);
    if (hasGsap && !reducedMotion) {
      gsap.killTweensOf(Object.values(scenes));
      if (previous && previous !== next) {
        gsap.to(previous, {autoAlpha:0, duration:.45, onComplete:() => previous.classList.remove("active")});
      }
      next.classList.add("active");
      gsap.fromTo(next, {autoAlpha:0, y:12}, {autoAlpha:1, y:0, duration:.9, ease:"power2.out", delay:.08});
    } else {
      if (previous) previous.classList.remove("active");
      next.classList.add("active");
    }
    currentScene = name;
    updateProgress(name);
    if (name === "proposal") startProposal();
    if (name === "question") startQuestion();
    if (name === "no") startNoEnding();
    if (name === "yes") startYesEnding();
  }

  function startProposal() {
    const boy = $("#proposalCharacter");
    const copy = $(".proposal-copy");
    boy.classList.remove("enter", "kneel");
    copy.classList.remove("reveal");
    void boy.offsetWidth;
    boy.classList.add("enter");
    proposalTimer = window.setTimeout(() => {
      // Keep the character at the end of his walk before changing to the kneeling pose.
      boy.style.left = getComputedStyle(boy).left;
      boy.classList.remove("enter");
      boy.classList.add("kneel");
      copy.classList.add("reveal");
      $("#proposalCaption").textContent = "He practised what to say… about seventeen times.";
    }, reducedMotion ? 50 : 3300);
    if (hasGsap && !reducedMotion) {
      gsap.fromTo(".spotlight", {scale:.7, opacity:0}, {scale:1, opacity:1, duration:1.8, ease:"power2.out"});
    }
  }
  function startQuestion() {
    $$(".garden-flower").forEach((flower, index) => {
      flower.animate([{transform:"scale(.2)",opacity:0},{transform:"scale(1)",opacity:1}], {duration:700 + index * 25, delay:index * 24, easing:"cubic-bezier(.2,.75,.25,1)", fill:"both"});
    });
    const title = $("#questionTitle");
    title.classList.remove("question-enter");
    void title.offsetWidth;
    title.classList.add("question-enter");
    if (hasGsap && !reducedMotion) {
      gsap.fromTo(".question-card", {y:30, scale:.96, opacity:0}, {y:0, scale:1, opacity:1, duration:1, ease:"power3.out"});
      gsap.fromTo(".bloom-ring span", {scale:0, opacity:0}, {scale:1, opacity:.7, stagger:.09, duration:.7, ease:"back.out(2)"});
    }
  }
  function startNoEnding() {
    const boy = $("#sleepCharacter");
    boy.classList.remove("sleep-sequence");
    void boy.offsetWidth;
    boy.classList.add("sleep-sequence");
    if (hasGsap && !reducedMotion) {
      gsap.fromTo(".sleepy-room-copy", {x:-25, opacity:0}, {x:0, opacity:1, duration:1.1, delay:.5, ease:"power2.out"});
      gsap.fromTo(".sleep-bed", {y:35, opacity:0}, {y:0, opacity:1, duration:1.1, delay:1.2, ease:"power2.out"});
      gsap.fromTo(".bedroom-window", {opacity:0, scale:.9}, {opacity:1, scale:1, duration:1.1, delay:.2, ease:"power2.out"});
    }
  }
  function startYesEnding() {
    setTheme("night", true);
    if (hasGsap && !reducedMotion) {
      gsap.fromTo(".yes-vignette:before", {scale:.6, opacity:0}, {scale:1, opacity:1, duration:1.7, ease:"power2.out"});
      gsap.fromTo(".yes-copy .eyebrow", {opacity:0, y:10}, {opacity:1, y:0, duration:.8, delay:.8});
      gsap.fromTo(".yes-copy h2", {opacity:0, y:25, letterSpacing:"-.01em"}, {opacity:1, y:0, duration:1.4, delay:1.1, ease:"power3.out"});
      gsap.fromTo(".yes-message", {opacity:0, y:16}, {opacity:1, y:0, duration:1, delay:1.9});
      gsap.fromTo(".yes-signature", {opacity:0}, {opacity:1, duration:1, delay:2.5});
    }
  }

  $("#beginButton").addEventListener("click", () => {
    hasStarted = true;
    if (hasGsap && !reducedMotion) {
      gsap.to(".welcome-card", {y:-18, scale:.97, opacity:0, duration:.45, ease:"power2.in"});
    }
    showScene("proposal");
  });
  $("#proposalContinue").addEventListener("click", () => showScene("question"));
  $("#yesButton").addEventListener("click", () => showScene("yes"));
  $("#noButton").addEventListener("click", () => showScene("no"));

  function replay() {
    if (proposalTimer) window.clearTimeout(proposalTimer);
    $("#proposalCharacter").classList.remove("enter", "kneel");
    $(".proposal-copy").classList.remove("reveal");
    setTheme(chosenSky === "night" ? "night" : "day", false);
    showScene("welcome");
  }
  $("#replayNo").addEventListener("click", replay);
  $("#replayYes").addEventListener("click", replay);

  // Make the garden feel gently alive, without running expensive effects on every frame.
  if (!reducedMotion) {
    window.setInterval(() => {
      if (currentScene === "yes" || (currentScene === "welcome" && chosenSky === "night")) {
        $(".shooting-star").classList.remove("fly");
        void $(".shooting-star").offsetWidth;
        $(".shooting-star").classList.add("fly");
      }
    }, 11000);
  }

  // Keyboard support for the key actions.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && currentScene !== "welcome") replay();
  });

  updateProgress("welcome");
  setTheme("day", false);
})();
