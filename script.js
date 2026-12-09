// ── i18n content ──────────────────────────────────────────────
const i18n = {
  en: {
    menu: { front: "Intro", right: "Work", back: "Education", left: "Skills", top: "Projects", bottom: "Contacts" },
    intro: {
      heading: "Hi, I'm Theophile, a <span>Software</span> Engineer",
      p1: "Software Engineer with 6+ years of experience building software and games.",
      p2: "I specialise in C#, C++, Unity and Java, from utility software and serious games to VR experiences and research prototypes. Available for full-time roles and freelance contracts."
    },
    education: {
      title: "Educa<span>tion</span>",
      entries: [
        { date: "2025 – Present", degree: "MSc in Computer Science",    location: "University of Bath, UK" },
        { date: "2020 – 2022",   degree: "Master in Game Design",       location: "ICAN, Paris, FR" },
        { date: "2015 – 2019",   degree: "BSc (Hons) Computer Science", location: "University of Warwick, UK" },
        { date: "2012 – 2015",   degree: "Baccalauréat Scientifique",   location: "Lycée Saint-Genès La Salle, Bordeaux, FR" }
      ]
    },
    work: {
      title: "Wo<span>rk</span>",
      entries: [
        { date: "2025 – Present", role: "Software Engineer",          location: "Freelance" },
        { date: "2021 – 2025",   role: "Software/Game Developer",    location: "Apperture, Bordeaux, FR" },
        { date: "2021",          role: "Game Developer",             location: "TRIBIEW, Paris, FR" },
        { date: "2021",          role: "Game Developer – Freelance", location: "CASDEN Banque Populaire" },
        { date: "2019 – 2020",   role: "Research Intern",            location: "INRIA, LaBRI, Bordeaux, FR" }
      ]
    },
    skills: {
      title: "Ski<span>lls</span>",
      categories: [
        { label: "Languages:", items: ["French", "English (C1, TOEIC 990/990)", "Spanish (B2)"], grid: false },
        { label: "Programming:", items: ["C#", "C++", "Python", "Java", "SQL", "Haskell"], grid: true },
        { label: "Tools & Frameworks:", items: ["Unity", "Unreal", "OpenCV", "OpenGL", "Git", "Docker", "AWS", "Linux"], grid: true }
      ]
    },
    projects: { title: "<span>Pro</span>jects", viewProject: "View project" },
    contacts: { title: "Con<span>tacts</span>", location: "Bordeaux, France" }
  },
  fr: {
    menu: { front: "Intro", right: "Expérience", back: "Formation", left: "Compétences", top: "Projets", bottom: "Contact" },
    intro: {
      heading: "Bonjour, je suis Théophile, <span>Ingénieur</span> Logiciel",
      p1: "Ingénieur Logiciel avec plus de 6 ans d'expérience dans le développement de logiciels et de jeux vidéo.",
      p2: "Je me spécialise en C#, C++, Unity et Java, du logiciel utilitaire aux jeux sérieux en passant par les expériences VR et les prototypes de recherche. Disponible pour des postes en CDI et des contrats freelance."
    },
    education: {
      title: "For<span>mation</span>",
      entries: [
        { date: "2025 – Présent", degree: "Master en Informatique",     location: "University of Bath, Royaume-Uni" },
        { date: "2020 – 2022",    degree: "Master en Game Design",       location: "ICAN, Paris, France" },
        { date: "2015 – 2019",    degree: "Licence en Informatique",     location: "University of Warwick, Royaume-Uni" },
        { date: "2012 – 2015",    degree: "Baccalauréat Scientifique",   location: "Lycée Saint-Genès La Salle, Bordeaux" }
      ]
    },
    work: {
      title: "Expé<span>rience</span>",
      entries: [
        { date: "2025 – Présent", role: "Ingénieur Logiciel",           location: "Freelance" },
        { date: "2021 – 2025",    role: "Développeur Logiciel/Jeux",    location: "Apperture, Bordeaux" },
        { date: "2021",           role: "Développeur Jeux",             location: "TRIBIEW, Paris" },
        { date: "2021",           role: "Développeur Jeux – Freelance", location: "CASDEN Banque Populaire" },
        { date: "2019 – 2020",    role: "Stagiaire Chercheur",          location: "INRIA, LaBRI, Bordeaux" }
      ]
    },
    skills: {
      title: "Compé<span>tences</span>",
      categories: [
        { label: "Langues :", items: ["Français", "Anglais (C1, TOEIC 990/990)", "Espagnol (B2)"], grid: false },
        { label: "Programmation :", items: ["C#", "C++", "Python", "Java", "SQL", "Haskell"], grid: true },
        { label: "Outils & Frameworks :", items: ["Unity", "Unreal", "OpenCV", "OpenGL", "Git", "Docker", "AWS", "Linux"], grid: true }
      ]
    },
    projects: { title: "<span>Pro</span>jets", viewProject: "Voir le projet" },
    contacts: { title: "Con<span>tact</span>", location: "Bordeaux, France" }
  }
};

// ── Tech badge definitions ─────────────────────────────────────
const techBadges = {
  "C#":         { label: "C%23",       color: "239120", logo: "csharp" },
  "C++":        { label: "C%2B%2B",    color: "f34b7d", logo: "cplusplus" },
  "Python":     { label: "Python",     color: "3572A5", logo: "python" },
  "Java":       { label: "Java",       color: "b07219", logo: "openjdk" },
  "JavaScript": { label: "JavaScript", color: "f7df1e", logo: "javascript", logoColor: "000" },
  "HTML":       { label: "HTML",       color: "e34c26", logo: "html5" },
  "CSS":        { label: "CSS",        color: "563d7c", logo: "css3" },
  "SQL":        { label: "SQL",        color: "e38c00", logo: "postgresql" },
  "Haskell":    { label: "Haskell",    color: "5e5086", logo: "haskell" },
  "Unity":      { label: "Unity",      color: "000000", logo: "unity" },
  "Unreal":     { label: "Unreal",     color: "0d1117", logo: "unrealengine" },
  "OpenCV":     { label: "OpenCV",     color: "5c3ee8", logo: "opencv" },
  "OpenGL":     { label: "OpenGL",     color: "5586a4", logo: "opengl" },
  "Git":        { label: "Git",        color: "f05032", logo: "git" },
  "Docker":     { label: "Docker",     color: "2496ed", logo: "docker" },
  "AWS":        { label: "AWS",        color: "232F3E", logo: "amazonwebservices" },
  "Linux":      { label: "Linux",      color: "1793d1", logo: "linux", logoColor: "fff" },
  "OpenXR":     { label: "OpenXR",     color: "6b5b95", logo: "openxr" },
};

const renderBadges = (techs) => {
  const container = document.getElementById("modalBadges");
  container.innerHTML = "";
  techs.forEach(tech => {
    const b = techBadges[tech];
    if (!b) return;
    const logoColor = b.logoColor || "fff";
    const src = `https://img.shields.io/badge/${b.label}-${b.color}?style=flat&logo=${b.logo}&logoColor=${logoColor}`;
    const img = document.createElement("img");
    img.src = src;
    img.alt = tech;
    img.style.height = "22px";
    img.style.width = "auto";
    img.style.display = "block";
    container.appendChild(img);
  });
};

// ── Project data ──────────────────────────────────────────────
const projects = [
  // 0 – Barrel
  {
    en: { title: "Barrel", description: "A dart tracking game system combining hardware and software to detect and score dart throws in real time.", subtitle: "Dart tracking game system" },
    fr: { title: "Barrel", description: "Un système de jeu de fléchettes combinant matériel et logiciel pour détecter et comptabiliser les lancers en temps réel.", subtitle: "Système de suivi de fléchettes" },
    stack: "Placeholder stack", badges: [], link: "https://theoboraud.github.io/#/", media: []
  },
  // 1 – Vortex Experience
  {
    en: { title: "Vortex Experience", description: "An immersive VR cooperation game designed for multiple players to work together in a shared virtual environment.", subtitle: "Immersive VR cooperation game" },
    fr: { title: "Vortex Experience", description: "Un jeu de coopération VR immersif conçu pour que plusieurs joueurs travaillent ensemble dans un environnement virtuel partagé.", subtitle: "Jeu de coopération VR immersif" },
    stack: "C#, Unity, OpenXR", badges: ["C#", "Unity", "OpenXR"], link: "https://theoboraud.github.io/#/",
    media: [
      { type: "youtube", src: "https://www.youtube.com/embed/xE58fEZpOwA", thumb: "https://img.youtube.com/vi/xE58fEZpOwA/hqdefault.jpg" },
      { type: "youtube", src: "https://www.youtube.com/embed/kirPMPiGrRw", thumb: "https://img.youtube.com/vi/kirPMPiGrRw/hqdefault.jpg" }
    ]
  },
  // 2 – Hemosims
  {
    en: { title: "Hemosims", description: "A virtual reality training simulation for medical professionals, designed to provide immersive, risk-free practice environments for complex procedures.", subtitle: "VR simulation for medical professionals" },
    fr: { title: "Hemosims", description: "Une simulation de formation en réalité virtuelle pour les professionnels de santé, conçue pour offrir des environnements d'entraînement immersifs et sans risque.", subtitle: "Simulation VR pour professionnels de santé" },
    stack: "C#, Unity, VR (Meta Quest)", badges: ["C#", "Unity"], link: "https://theoboraud.github.io/#/", media: []
  },
  // 3 – CrackArt
  {
    en: { title: "CrackArt", description: "A physics-based versus game built around creative destruction mechanics.", subtitle: "Physics-based versus game" },
    fr: { title: "CrackArt", description: "Un jeu de combat basé sur la physique, construit autour de mécaniques de destruction créative.", subtitle: "Jeu versus basé sur la physique" },
    stack: "C#, Unity", badges: ["C#", "Unity"], link: "https://theoboraud.github.io/#/", media: []
  },
  // 4 – Territoriaux
  {
    en: { title: "Territoriaux, agents très spéciaux", description: "A serious game developed for CASDEN Banque Populaire to educate users on financial products through interactive gameplay.", subtitle: "Financial education through gameplay" },
    fr: { title: "Territoriaux, agents très spéciaux", description: "Un serious game développé pour la CASDEN Banque Populaire afin d'éduquer les utilisateurs sur les produits financiers par le jeu.", subtitle: "Éducation financière par le jeu" },
    stack: "C#, Unity", badges: ["C#", "Unity"], link: "https://theoboraud.github.io/#/", media: []
  },
  // 5 – Working Memory Model
  {
    en: { title: "Working Memory Model", description: "A research prototype modelling working memory processes, developed during an internship at INRIA. Published on Zenodo.", subtitle: "Research prototype, published at INRIA" },
    fr: { title: "Modèle de Mémoire de Travail", description: "Un prototype de recherche modélisant les processus de mémoire de travail, développé lors d'un stage à l'INRIA. Publié sur Zenodo.", subtitle: "Prototype de recherche, publié à l'INRIA" },
    stack: "Python, C++", badges: ["Python", "C++"], link: "https://doi.org/10.5281/zenodo.4655870", media: []
  },
  // 6 – Tribiew
  {
    en: { title: "Tribiew", description: "A collaborative live streaming platform developed for TRIBIEW, enabling shared viewing and interactive streaming experiences.", subtitle: "Collaborative live streaming platform" },
    fr: { title: "Tribiew", description: "Une plateforme de streaming collaboratif développée pour TRIBIEW, permettant des expériences de visionnage partagé et de streaming interactif.", subtitle: "Plateforme de streaming collaboratif" },
    stack: "Placeholder stack", badges: [], link: "https://theoboraud.github.io/#/", media: []
  },
  // 7 – Edmond
  {
    en: { title: "Edmond", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n\nPellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.", subtitle: "Narrative walking simulator" },
    fr: { title: "Edmond", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n\nPellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.", subtitle: "Simulateur de marche narratif" },
    stack: "C#, Unity", badges: ["C#", "Unity"], link: "https://theoboraud.github.io/#/",
    thumbnail: "images/edmond.jpg",
    media: [
      { type: "youtube", src: "https://www.youtube.com/embed/6oFZJsjmdZs?start=138", thumb: "https://img.youtube.com/vi/6oFZJsjmdZs/hqdefault.jpg" },
      { type: "youtube", src: "https://www.youtube.com/embed/6oFZJsjmdZs?start=138", thumb: "https://img.youtube.com/vi/6oFZJsjmdZs/hqdefault.jpg" },
      { type: "image",   src: "", alt: "Placeholder image" }
    ]
  },
  // 8 – HistoChess
  {
    en: { title: "HistoChess", description: "A historic auto-battler prototype combining chess strategy with historical unit mechanics.", subtitle: "Historic auto-battler prototype" },
    fr: { title: "HistoChess", description: "Un prototype d'auto-battler historique combinant la stratégie des échecs avec des mécaniques d'unités historiques.", subtitle: "Prototype d'auto-battler historique" },
    stack: "Placeholder stack", badges: [], link: "https://theoboraud.github.io/#/", media: []
  }
];

// ── Language state ─────────────────────────────────────────────
let currentLang = "en";

// ── Apply language ─────────────────────────────────────────────
const applyLang = (lang) => {
  const t = i18n[lang];

  document.querySelectorAll(".btn[data-side]").forEach(btn => {
    btn.textContent = t.menu[btn.dataset.side];
  });

  document.querySelector(".intro-heading").innerHTML = t.intro.heading;
  const introParagraphs = document.querySelectorAll(".intro-text");
  introParagraphs[0].textContent = t.intro.p1;
  introParagraphs[1].textContent = t.intro.p2;

  const eduFace = document.querySelector(".cube-face-back");
  eduFace.querySelector(".intro-heading").innerHTML = t.education.title;
  const eduSections = eduFace.querySelectorAll(".work-edu-section");
  t.education.entries.forEach((entry, i) => {
    if (!eduSections[i]) return;
    eduSections[i].querySelectorAll(".work-edu-heading")[0].textContent = entry.date;
    eduSections[i].querySelectorAll(".work-edu-heading")[1].textContent = entry.degree;
    eduSections[i].querySelector(".work-edu-location").textContent = entry.location;
  });

  const workFace = document.querySelector(".cube-face-right");
  workFace.querySelector(".intro-heading").innerHTML = t.work.title;
  const workSections = workFace.querySelectorAll(".work-edu-section");
  t.work.entries.forEach((entry, i) => {
    if (!workSections[i]) return;
    workSections[i].querySelectorAll(".work-edu-heading")[0].textContent = entry.date;
    workSections[i].querySelectorAll(".work-edu-heading")[1].textContent = entry.role;
    workSections[i].querySelector(".work-edu-location").textContent = entry.location;
  });

  const skillsFace = document.querySelector(".cube-face-left");
  skillsFace.querySelector(".intro-heading").innerHTML = t.skills.title;
  const skillSections = skillsFace.querySelectorAll(".certificate-section");
  t.skills.categories.forEach((cat, i) => {
    if (!skillSections[i]) return;
    skillSections[i].querySelector(".certificate-date").textContent = cat.label;
    const container = cat.grid
      ? skillSections[i].querySelector(".certificate-grid")
      : skillSections[i];
    const items = container.querySelectorAll(".certificate-content");
    cat.items.forEach((item, j) => { if (items[j]) items[j].textContent = item; });
  });

  document.querySelector(".cube-face-top .intro-heading").innerHTML = t.projects.title;

  document.querySelectorAll(".project-card").forEach(card => {
    const p = projects[card.dataset.index];
    if (!p) return;
    card.querySelector(".project-card-title").textContent = p[lang].title;
    card.querySelector(".project-card-subtitle").textContent = p[lang].subtitle;
  });

  const contactFace = document.querySelector(".cube-face-bottom");
  contactFace.querySelector(".intro-heading").innerHTML = t.contacts.title;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  currentLang = lang;
};

// ── Populate card thumbnails ───────────────────────────────────
const populateCardThumbnails = () => {
  document.querySelectorAll(".project-card").forEach(card => {
    const p = projects[card.dataset.index];
    if (!p) return;
    const placeholder = card.querySelector(".project-img-placeholder");
    const media = p.media || [];

    if (p.thumbnail) {
      placeholder.style.backgroundImage = `url('${p.thumbnail}')`;
      placeholder.style.backgroundSize = "cover";
      placeholder.style.backgroundPosition = "center";
      placeholder.style.backgroundRepeat = "no-repeat";
      return;
    }

    const preview = media.find(m =>
      (m.type === "image" && m.src) || (m.type === "youtube" && m.thumb)
    );
    if (!preview) return;

    if (preview.type === "image") {
      placeholder.style.backgroundImage = `url('${preview.src}')`;
      placeholder.style.backgroundSize = "cover";
      placeholder.style.backgroundPosition = "center";
      placeholder.style.backgroundRepeat = "no-repeat";
    } else if (preview.type === "youtube") {
      placeholder.style.position = "relative";
      placeholder.innerHTML = `
        <img src="${preview.thumb}" style="width:100%;height:100%;object-fit:cover;display:block;">
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.3);">
          <i class="fab fa-youtube" style="color:var(--blue);font-size:2rem;"></i>
        </div>`;
    }
  });
};

// ── Lang toggle ────────────────────────────────────────────────
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

populateCardThumbnails();

// ── Cube navigation ────────────────────────────────────────────
const cube = document.getElementById("cube");

const clickOnSide = (side) => {
  const activeSide = cube.dataset.side;
  cube.classList.replace(`show-${activeSide}`, `show-${side}`);
  cube.setAttribute("data-side", side);
};

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const sideToTurn = e.target.dataset.side;
    if (sideToTurn) clickOnSide(sideToTurn);
  });
});

// ── Modal logic ────────────────────────────────────────────────
const modal          = document.getElementById("projectModal");
const modalClose     = document.getElementById("modalClose");
const modalTitle     = document.getElementById("modalTitle");
const modalDesc      = document.getElementById("modalDescription");
const modalStack     = document.getElementById("modalStack");
const modalLink      = document.getElementById("modalLink");
const carouselTrack  = document.getElementById("carouselTrack");
const carouselThumbs = document.getElementById("carouselThumbs");
const carouselPrev   = document.getElementById("carouselPrev");
const carouselNext   = document.getElementById("carouselNext");

let currentSlide = 0;
let totalSlides  = 0;

const goToSlide = (index) => {
  carouselTrack.querySelectorAll("iframe").forEach(f => { const s = f.src; f.src = ""; f.src = s; });
  currentSlide = index;
  carouselTrack.style.transform = `translateX(-${index * 100}%)`;
  carouselThumbs.querySelectorAll(".carousel-thumb").forEach((t, i) => {
    t.classList.toggle("active", i === index);
  });
  carouselPrev.disabled = index === 0;
  carouselNext.disabled = index === totalSlides - 1;
};

const buildCarousel = (project) => {
  carouselTrack.innerHTML = "";
  carouselThumbs.innerHTML = "";
  currentSlide = 0;
  const media = project.media || [];

  if (media.length === 0) {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    carouselTrack.appendChild(slide);
    const thumb = document.createElement("div");
    thumb.className = "carousel-thumb active";
    carouselThumbs.appendChild(thumb);
    totalSlides = 1;
    carouselPrev.disabled = true;
    carouselNext.disabled = true;
    return;
  }

  media.forEach((item, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    if (item.type === "youtube") {
      const iframe = document.createElement("iframe");
      iframe.src = item.src;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      slide.appendChild(iframe);
    } else if (item.type === "image" && item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || "";
      slide.appendChild(img);
    }
    carouselTrack.appendChild(slide);

    const thumb = document.createElement("div");
    thumb.className = "carousel-thumb" + (i === 0 ? " active" : "");
    thumb.addEventListener("click", () => goToSlide(i));
    if (item.type === "youtube") {
      if (item.thumb) {
        thumb.innerHTML = `
          <img src="${item.thumb}" style="width:100%;height:100%;object-fit:cover;display:block;">
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.3);">
            <i class="fab fa-youtube" style="color:var(--blue);font-size:1.4rem;"></i>
          </div>`;
        thumb.style.position = "relative";
      } else {
        thumb.innerHTML = `<div class="carousel-thumb-yt"><i class="fab fa-youtube"></i></div>`;
      }
    } else if (item.type === "image" && item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      thumb.appendChild(img);
    }
    carouselThumbs.appendChild(thumb);
  });

  totalSlides = media.length;
  carouselTrack.style.transform = "translateX(0)";
  carouselPrev.disabled = true;
  carouselNext.disabled = totalSlides === 1;
};

carouselPrev.addEventListener("click", () => { if (currentSlide > 0) goToSlide(currentSlide - 1); });
carouselNext.addEventListener("click", () => { if (currentSlide < totalSlides - 1) goToSlide(currentSlide + 1); });

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const p = projects[card.dataset.index];
    const lang = currentLang;
    modalTitle.textContent = p[lang].title;
    renderBadges(p.badges || []);
    modalDesc.innerHTML  = p[lang].description.split("\n\n").map(para => `<p>${para}</p>`).join("");
    modalStack.innerHTML = `<span class="modal-stack-label">Stack: </span>${p.stack}`;
    modalLink.href       = p.link;
    modalLink.innerHTML  = `${i18n[lang].projects.viewProject} <i class="fas fa-link"></i>`;
    buildCarousel(p);
    modal.classList.add("active");
  });
});

const closeModal = () => {
  modal.classList.remove("active");
  carouselTrack.querySelectorAll("iframe").forEach(f => { f.src = ""; });
};

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });