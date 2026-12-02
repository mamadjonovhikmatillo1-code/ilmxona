const INSTRUCTORS = [
  {
    id: "inst-1",
    name: "Azizbek Karimov",
    role: "Frontend Arxitektor",
    experience: "8 yil tajriba",
    students: 3420,
    courseId: "frontend-arch",
    image: "./images/instructor_1_1796226925911.jpg",
  },
  {
    id: "inst-2",
    name: "Malika Rustamova",
    role: "Mahsulot Dizayneri",
    experience: "7 yil tajriba",
    students: 2890,
    courseId: "uiux-systems",
    image: "./images/instructor_2_1796226925928.jpg",
  },
  {
    id: "inst-3",
    name: "Sardorbek Alimov",
    role: "AI Tadqiqotchi",
    experience: "9 yil tajriba",
    students: 2150,
    courseId: "ai-engineering",
    image: "./images/instructor_3_1796226925704.jpg",
  },
  {
    id: "inst-4",
    name: "Jasur Tursunov",
    role: "Backend & Tizim Muhandisi",
    experience: "10 yil tajriba",
    students: 1940,
    courseId: "backend-scale",
    image: "./images/instructor_4.svg",
  },
];

const COURSES = [
  {
    id: "frontend-arch",
    title: "Frontend Arxitektura",
    category: "Dasturlash",
    level: "O'rta daraja",
    instructorId: "inst-1",
    instructorName: "Azizbek Karimov",
    duration: "14 soat",
    rating: "4.9",
    students: 1420,
    image: "./images/course_frontend_1796226925184.jpg",
    lessons: [
      {
        id: "fe-1",
        number: "01",
        title: "DOM va Brauzer Render Sikli",
        duration: "18:00",
        type: "Video dars",
        summary:
          "Brauzer sahifani qanday chizishi, reflow va repaint jarayonlarini boshqarish hamda 60fps animatsiya asoslari.",
        notes:
          "transform: translate3d(0,0,0) | requestAnimationFrame | IntersectionObserver",
      },
      {
        id: "fe-2",
        number: "02",
        title: "Modulli State Boshqaruvi",
        duration: "24:00",
        type: "Amaliy mashq",
        summary:
          "Katta ilovalarda ma'lumot oqimini soddalashtirish, bir tomonlama holat yangilanishi va localStorage sinxronizatsiyasi.",
        notes:
          "const store = new Proxy(state, handler) | Immutable state updates",
      },
      {
        id: "fe-3",
        number: "03",
        title: "Kinetik Interfeys va SVG Grafika",
        duration: "21:00",
        type: "Video dars",
        summary:
          "SVG stroke-dashoffset animatsiyalari, kubik-bezye egri chiziqlari va foydalanuvchi kursor reaksiyalari.",
        notes: "cubic-bezier(0.16, 1, 0.3, 1) | clip-path: inset()",
      },
      {
        id: "fe-4",
        number: "04",
        title: "Yakuniy Loyiha Tekshiruvi",
        duration: "26:00",
        type: "Test",
        summary:
          "Tezlik auditi, Lighthouse ko'rsatkichlari va real ishlab chiqarishga chiqarish tayyorgarligi.",
        notes: "Core Web Vitals | WCAG AA kontrast | Bundle optimizatsiyasi",
      },
    ],
  },
  {
    id: "uiux-systems",
    title: "Dizayn Tizimlari va UI/UX",
    category: "Dizayn",
    level: "Boshlang'ich",
    instructorId: "inst-2",
    instructorName: "Malika Rustamova",
    duration: "12 soat",
    rating: "4.9",
    students: 1180,
    image: "./images/course_uiux_1796226924749.jpg",
    lessons: [
      {
        id: "ux-1",
        number: "01",
        title: "Tipografika Ierarxiyasi va Ritm",
        duration: "16:00",
        type: "Video dars",
        summary:
          "Sarlavha va matn juftliklarini tanlash, satr balandligi va tabulyar raqamlar intizomi.",
        notes: "clamp(2rem, 4vw, 3.8rem) | font-variant-numeric: tabular-nums",
      },
      {
        id: "ux-2",
        number: "02",
        title: "60-30-10 Rang Tizimi",
        duration: "20:00",
        type: "Amaliy mashq",
        summary:
          "Neytral fon, strukturaviy yuzalar va diqqat markazidagi aksent ranglarni muvozanatlash.",
        notes: "Kontrast >= 4.5:1 | Dark & Light token juftliklari",
      },
      {
        id: "ux-3",
        number: "03",
        title: "Figma Tokenlaridan Kodga",
        duration: "25:00",
        type: "Video dars",
        summary:
          "CSS o'zgaruvchilar tizimini yaratish va komponentlar kutubxonasini standartlashtirish.",
        notes: "--surface | --border | --accent semantic variables",
      },
      {
        id: "ux-4",
        number: "04",
        title: "Foydalanuvchi Sinovi",
        duration: "19:00",
        type: "Test",
        summary:
          "Prototipni real foydalanuvchilar bilan sinash va natijalar asosida tuzatishlar kiritish.",
        notes: "Task success rate | Friction audit",
      },
    ],
  },
  {
    id: "ai-engineering",
    title: "Sun'iy Intellekt Muhandisligi",
    category: "Sun'iy intellekt",
    level: "Yuqori",
    instructorId: "inst-3",
    instructorName: "Sardorbek Alimov",
    duration: "18 soat",
    rating: "5.0",
    students: 960,
    image: "./images/course_ai_1796226924842.jpg",
    lessons: [
      {
        id: "ai-1",
        number: "01",
        title: "LLM Modellari va Kontekst Oynasi",
        duration: "22:00",
        type: "Video dars",
        summary:
          "Zamonaviy til modellarining ishlash tamoyili, tokenizatsiya va tizimli ko'rsatmalar.",
        notes: "System instructions | Structured JSON output",
      },
      {
        id: "ai-2",
        number: "02",
        title: "Vektor Qidiruv va RAG Arxitekturasi",
        duration: "29:00",
        type: "Amaliy mashq",
        summary:
          "Hujjatlarni bo'laklash, embedding vektorlari va aniq javob qaytaruvchi qidiruv tizimi.",
        notes: "Cosine similarity | Chunk overlap | Retrieval grounding",
      },
      {
        id: "ai-3",
        number: "03",
        title: "Agentlar va Funksiya Chaqiruvi",
        duration: "27:00",
        type: "Video dars",
        summary:
          "Tashqi API va ma'lumotlar bazasi bilan ishlaydigan aqlli yordamchi agentlarni qurish.",
        notes: "Tool calling loop | Deterministic validation",
      },
      {
        id: "ai-4",
        number: "04",
        title: "Baholash va Xavfsizlik",
        duration: "20:00",
        type: "Test",
        summary:
          "Prompt inyeksiyasidan himoya va model sifatini avtomatik o'lchash mezonlari.",
        notes: "Eval harness | Guardrails",
      },
    ],
  },
  {
    id: "mobile-flutter",
    title: "Mobil Ilovalar Studiyasi",
    category: "Dasturlash",
    level: "O'rta daraja",
    instructorId: "inst-1",
    instructorName: "Azizbek Karimov",
    duration: "15 soat",
    rating: "4.8",
    students: 890,
    image: "./images/course_mobile.svg",
    lessons: [
      {
        id: "mob-1",
        number: "01",
        title: "Kross-Platforma Asoslari",
        duration: "17:00",
        type: "Video dars",
        summary:
          "iOS va Android uchun yagona kod bazasida silliq interfeys va imo-ishoralar.",
        notes: "GestureDetector | SafeArea | Responsive breakpoints",
      },
      {
        id: "mob-2",
        number: "02",
        title: "Oflayn Keshlash va Sinxronizatsiya",
        duration: "23:00",
        type: "Amaliy mashq",
        summary:
          "Internet uzilganda ham uzluksiz ishlaydigan mahalliy saqlash mexanizmlari.",
        notes: "Optimistic UI | Local SQLite cache",
      },
      {
        id: "mob-3",
        number: "03",
        title: "Mikro-Animatsiyalar",
        duration: "20:00",
        type: "Video dars",
        summary:
          "Fizik prujinali o'tishlar va sahifalararo silliq qahramon animatsiyalari.",
        notes: "Spring physics | Shared element transitions",
      },
      {
        id: "mob-4",
        number: "04",
        title: "Do'konlarga Joylash",
        duration: "16:00",
        type: "Test",
        summary:
          "Ilovani imzolash, hajmini kichraytirish va App Store / Play Market talablari.",
        notes: "Release bundle | Crash reporting",
      },
    ],
  },
  {
    id: "backend-scale",
    title: "Yuqori Yuklamali Backend",
    category: "Dasturlash",
    level: "Yuqori",
    instructorId: "inst-4",
    instructorName: "Jasur Tursunov",
    duration: "16 soat",
    rating: "4.9",
    students: 760,
    image: "./images/course_backend.svg",
    lessons: [
      {
        id: "be-1",
        number: "01",
        title: "API Gateway va Kesh Strategiyasi",
        duration: "24:00",
        type: "Video dars",
        summary:
          "Minglab so'rovlarni bir vaqtda qayta ishlash, Redis kesh va rate-limiting.",
        notes: "Token bucket | Cache-aside pattern",
      },
      {
        id: "be-2",
        number: "02",
        title: "PostgreSQL Indekslar va Tezlik",
        duration: "26:00",
        type: "Amaliy mashq",
        summary:
          "Murakkab SQL so'rovlarini tahlil qilish va B-Tree indekslar bilan tezlashtirish.",
        notes: "EXPLAIN ANALYZE | Composite index",
      },
      {
        id: "be-3",
        number: "03",
        title: "Navbatlar va Asinxron Ishlar",
        duration: "22:00",
        type: "Video dars",
        summary:
          "Og'ir vazifalarni fon ishchilariga ajratish va qayta urinish mexanizmi.",
        notes: "Idempotency key | Dead-letter queue",
      },
      {
        id: "be-4",
        number: "04",
        title: "Monitoring va Xavfsizlik",
        duration: "18:00",
        type: "Test",
        summary: "Loglar, metrikalar va JWT sessiyalarni xavfsiz boshqarish.",
        notes: "Structured logging | Rotation keys",
      },
    ],
  },
  {
    id: "product-growth",
    title: "Mahsulot Boshqaruvi va Startap",
    category: "Biznes",
    level: "Boshlang'ich",
    instructorId: "inst-2",
    instructorName: "Malika Rustamova",
    duration: "10 soat",
    rating: "4.8",
    students: 1050,
    image: "./images/course_product.svg",
    lessons: [
      {
        id: "pr-1",
        number: "01",
        title: "Muammo va Yechim Mosligi",
        duration: "15:00",
        type: "Video dars",
        summary:
          "Mijoz intervyulari orqali haqiqiy ehtiyojni aniqlash va MVP rejalash.",
        notes: "Jobs To Be Done | Customer discovery",
      },
      {
        id: "pr-2",
        number: "02",
        title: "Mahsulot Metrikalari",
        duration: "19:00",
        type: "Amaliy mashq",
        summary:
          "Retention, Activation va LTV ko'rsatkichlarini to'g'ri hisoblash.",
        notes: "Cohort retention | North Star metric",
      },
      {
        id: "pr-3",
        number: "03",
        title: "Jamoa va Sprint Ritmi",
        duration: "17:00",
        type: "Video dars",
        summary:
          "Dizayner va dasturchilar bilan aniq texnik vazifa asosida ishlash.",
        notes: "RFC docs | Weekly shipping cadence",
      },
      {
        id: "pr-4",
        number: "04",
        title: "Bozorga Chiqish Rejasi",
        duration: "14:00",
        type: "Test",
        summary: "Ilk 1000 nafar foydalanuvchini jalb qilish strategiyasi.",
        notes: "Launch funnel | Feedback loop",
      },
    ],
  },
];

const WEEKLY_STUDY = [
  { day: "Du", hours: 1.2 },
  { day: "Se", hours: 1.8 },
  { day: "Ch", hours: 0.9 },
  { day: "Pa", hours: 2.1 },
  { day: "Ju", hours: 1.5 },
  { day: "Sh", hours: 1.1 },
  { day: "Ya", hours: 0.8 },
];

const state = {
  theme: loadStorage("ilmxona_theme", "dark"),
  category: "Barchasi",
  searchQuery: "",
  activeCourseId: loadStorage("ilmxona_active_course", "frontend-arch"),
  activeLessonId: loadStorage("ilmxona_active_lesson", "fe-3"),
  enrolledIds: loadJson("ilmxona_enrolled", ["frontend-arch", "uiux-systems"]),
  completedLessonIds: loadJson("ilmxona_completed", [
    "fe-1",
    "fe-2",
    "ux-1",
    "ux-2",
  ]),
};

function loadStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem("ilmxona_theme", state.theme);
    localStorage.setItem("ilmxona_active_course", state.activeCourseId);
    localStorage.setItem("ilmxona_active_lesson", state.activeLessonId);
    localStorage.setItem("ilmxona_enrolled", JSON.stringify(state.enrolledIds));
    localStorage.setItem(
      "ilmxona_completed",
      JSON.stringify(state.completedLessonIds),
    );
  } catch {
    return;
  }
}

function getCourse(id) {
  return COURSES.find((c) => c.id === id) || COURSES[0];
}

function getCourseStats(course) {
  const total = course.lessons.length;
  const completed = course.lessons.filter((l) =>
    state.completedLessonIds.includes(l.id),
  ).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

function getOverallStats() {
  let completed = 0;
  let total = 0;
  let certs = 0;
  COURSES.forEach((c) => {
    const s = getCourseStats(c);
    completed += s.completed;
    total += s.total;
    if (s.total > 0 && s.completed === s.total) certs += 1;
  });
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const xp = completed * 180 + 350;
  let level = "Boshlang'ich";
  if (percent >= 75) level = "Usta";
  else if (percent >= 40) level = "Amaliyotchi";
  else if (percent >= 15) level = "Izlanuvchi";
  return { completed, total, percent, xp, level, certs };
}

function applyTheme(theme) {
  state.theme = theme;
  const html = document.documentElement;
  const sun = document.getElementById("icon-sun");
  const moon = document.getElementById("icon-moon");
  if (theme === "light") {
    html.classList.remove("dark");
    html.classList.add("light");
    sun.classList.add("hidden");
    moon.classList.remove("hidden");
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
    sun.classList.remove("hidden");
    moon.classList.add("hidden");
  }
  saveState();
}

function renderHero() {
  const course = getCourse(state.activeCourseId);
  const courseStats = getCourseStats(course);
  const overall = getOverallStats();

  document.getElementById("hero-xp-value").textContent =
    `${overall.xp.toLocaleString("uz-UZ").replace(/,/g, " ")} XP`;
  document.getElementById("hero-lessons-count").textContent =
    `${overall.completed} / ${overall.total}`;
  document.getElementById("hero-course-img").src = course.image;
  document.getElementById("hero-course-img").alt = course.title;
  document.getElementById("hero-course-cat").textContent = course.category;
  document.getElementById("hero-course-level").textContent = course.level;
  document.getElementById("hero-course-instructor").textContent =
    `Ustoz: ${course.instructorName}`;
  document.getElementById("hero-course-title").textContent = course.title;
  document.getElementById("hero-course-percent").textContent =
    `${courseStats.percent}%`;
  document.getElementById("hero-course-fill").style.width =
    `${courseStats.percent}%`;
}

function renderCourses() {
  const grid = document.getElementById("courses-grid");
  const clean = state.searchQuery.trim().toLowerCase();
  const list = COURSES.filter((c) => {
    const catOk =
      state.category === "Barchasi" || c.category === state.category;
    if (!catOk) return false;
    if (!clean) return true;
    return (
      c.title.toLowerCase().includes(clean) ||
      c.category.toLowerCase().includes(clean) ||
      c.instructorName.toLowerCase().includes(clean)
    );
  });

  if (list.length === 0) {
    grid.innerHTML = `<div class="courses-empty">Tanlangan qidiruv bo'yicha kurs topilmadi.</div>`;
    return;
  }

  grid.innerHTML = "";
  list.forEach((course) => {
    const stats = getCourseStats(course);
    const enrolled = state.enrolledIds.includes(course.id);
    const isSelected = course.id === state.activeCourseId;

    const card = document.createElement("article");
    card.className = `course-card tilt-surface${isSelected ? " selected-course" : ""}`;
    card.innerHTML = `
      <div class="spotlight-glare"></div>
      <div class="course-thumb-wrap">
        <img src="${course.image}" alt="${course.title}" referrerpolicy="no-referrer" />
        <button type="button" class="course-enroll-btn${enrolled ? " enrolled" : ""}" data-enroll="${course.id}" aria-label="${course.title} kursiga yozilish">
          ${enrolled ? "✓" : "+"}
        </button>
      </div>
      <div class="course-card-body">
        <div class="course-meta-line">
          <span>${course.category}</span>
          <span aria-hidden="true">·</span>
          <span>${course.duration}</span>
          <span aria-hidden="true">·</span>
          <span>★ ${course.rating}</span>
        </div>
        <h3 class="course-card-title">${course.title}</h3>
        <div class="course-card-instructor">${course.instructorName}</div>
        <div class="course-card-progress">
          <div class="course-progress-row">
            <span>${stats.completed} / ${stats.total} dars</span>
            <strong>${stats.percent}%</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.percent}%"></div>
          </div>
          <button type="button" class="course-open-btn" data-open-course="${course.id}">
            <span>Darslarni ochish</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    `;

    card.querySelector("[data-enroll]").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleEnroll(course.id);
    });

    card.querySelector("[data-open-course]").addEventListener("click", () => {
      openCourseInStudio(course.id, true);
    });

    attachTilt(card);
    grid.appendChild(card);
  });
}

function renderLessonsStudio() {
  const course = getCourse(state.activeCourseId);
  let activeLesson = course.lessons.find((l) => l.id === state.activeLessonId);
  if (!activeLesson) {
    activeLesson = course.lessons[0];
    state.activeLessonId = activeLesson.id;
  }

  const stats = getCourseStats(course);
  document.getElementById("studio-active-course-name").textContent =
    course.title;
  document.getElementById("studio-active-progress").textContent =
    `${stats.completed} / ${stats.total} dars`;
  document.getElementById("curriculum-duration").textContent = course.duration;

  const listEl = document.getElementById("lessons-list");
  listEl.innerHTML = "";
  course.lessons.forEach((lesson) => {
    const done = state.completedLessonIds.includes(lesson.id);
    const active = lesson.id === activeLesson.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lesson-row${active ? " active" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.innerHTML = `
      <div class="lesson-row-left">
        <span class="lesson-num">${lesson.number}</span>
        <div>
          <div class="lesson-row-title">${lesson.title}</div>
          <div class="lesson-row-meta">${lesson.type} · ${lesson.duration}</div>
        </div>
      </div>
      <span class="lesson-status-check${done ? " done" : ""}" aria-hidden="true">${done ? "✓" : ""}</span>
    `;
    btn.addEventListener("click", () => {
      state.activeLessonId = lesson.id;
      saveState();
      renderLessonsStudio();
    });
    listEl.appendChild(btn);
  });

  const isDone = state.completedLessonIds.includes(activeLesson.id);
  document.getElementById("player-lesson-type").textContent = activeLesson.type;
  document.getElementById("player-lesson-duration").textContent =
    activeLesson.duration;
  document.getElementById("player-lesson-number").textContent =
    `${activeLesson.number}-dars`;
  document.getElementById("player-lesson-title").textContent =
    activeLesson.title;
  document.getElementById("player-lesson-summary").textContent =
    activeLesson.summary;
  document.getElementById("player-lesson-notes").textContent =
    activeLesson.notes;

  const completeBtn = document.getElementById("lesson-complete-btn");
  const completeLabel = document.getElementById("lesson-complete-label");
  completeBtn.classList.toggle("completed", isDone);
  completeLabel.textContent = isDone ? "Yakunlangan ✓" : "Darsni yakunlash";
}

function renderInstructors() {
  const grid = document.getElementById("instructors-grid");
  grid.innerHTML = "";
  INSTRUCTORS.forEach((inst) => {
    const card = document.createElement("article");
    card.className = "instructor-card tilt-surface";
    card.innerHTML = `
      <div class="spotlight-glare"></div>
      <img class="instructor-avatar" src="${inst.image}" alt="${inst.name}" referrerpolicy="no-referrer" />
      <div>
        <h3 class="instructor-name">${inst.name}</h3>
        <div class="instructor-role">${inst.role}</div>
      </div>
      <div class="instructor-stats">
        <span>${inst.experience}</span>
        <span aria-hidden="true">·</span>
        <span>${inst.students.toLocaleString("uz-UZ").replace(/,/g, " ")} o'quvchi</span>
      </div>
      <button type="button" class="instructor-cta" data-inst-course="${inst.courseId}">
        Kursini ochish →
      </button>
    `;
    card.querySelector("[data-inst-course]").addEventListener("click", () => {
      openCourseInStudio(inst.courseId, true);
    });
    attachTilt(card);
    grid.appendChild(card);
  });
}

function renderProgressDashboard() {
  const overall = getOverallStats();
  const circumference = 2 * Math.PI * 74;
  const offset = circumference - (overall.percent / 100) * circumference;

  document.getElementById("progress-level-name").textContent = overall.level;
  document.getElementById("mastery-percent-text").textContent =
    `${overall.percent}%`;
  document.getElementById("mastery-ring-circle").style.strokeDasharray = String(
    circumference.toFixed(1),
  );
  document.getElementById("mastery-ring-circle").style.strokeDashoffset =
    String(offset.toFixed(1));
  document.getElementById("stat-lessons-done").textContent =
    `${overall.completed} / ${overall.total}`;
  document.getElementById("stat-xp-total").textContent =
    `${overall.xp.toLocaleString("uz-UZ").replace(/,/g, " ")} XP`;
  document.getElementById("stat-enrolled-count").textContent =
    `${state.enrolledIds.length} ta`;
  document.getElementById("stat-cert-count").textContent =
    `${overall.certs} ta`;

  const barsEl = document.getElementById("weekly-bars-chart");
  const maxHours = Math.max(...WEEKLY_STUDY.map((w) => w.hours));
  barsEl.innerHTML = WEEKLY_STUDY.map((item) => {
    const heightPct = Math.round((item.hours / maxHours) * 72);
    return `
      <div class="week-bar-col">
        <span class="week-bar-val">${item.hours}s</span>
        <div class="week-bar-fill" style="height: ${heightPct}%"></div>
        <span class="week-bar-day">${item.day}</span>
      </div>
    `;
  }).join("");

  const listEl = document.getElementById("course-progress-list");
  listEl.innerHTML = "";
  COURSES.slice(0, 4).forEach((c) => {
    const s = getCourseStats(c);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "course-prog-row";
    btn.innerHTML = `
      <div class="course-prog-top">
        <span>${c.title}</span>
        <span>${s.percent}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${s.percent}%"></div>
      </div>
    `;
    btn.addEventListener("click", () => {
      openCourseInStudio(c.id, true);
    });
    listEl.appendChild(btn);
  });
}

function renderDrawer() {
  document.getElementById("enrolled-badge").textContent = String(
    state.enrolledIds.length,
  );
  document.getElementById("drawer-sub").textContent =
    `${state.enrolledIds.length} ta faol kurs`;

  const body = document.getElementById("drawer-body");
  const enrolledCourses = state.enrolledIds
    .map((id) => COURSES.find((c) => c.id === id))
    .filter(Boolean);

  if (enrolledCourses.length === 0) {
    body.innerHTML = `
      <div class="courses-empty">
        Hozircha ro'yxatdan o'tgan kurs yo'q. Kurs kartasidagi + tugmasini bosing.
      </div>
    `;
    return;
  }

  body.innerHTML = "";
  enrolledCourses.forEach((c) => {
    const stats = getCourseStats(c);
    const card = document.createElement("div");
    card.className = "drawer-course-card";
    card.innerHTML = `
      <div class="drawer-course-top">
        <img src="${c.image}" alt="${c.title}" referrerpolicy="no-referrer" />
        <div>
          <h4>${c.title}</h4>
          <span>${stats.completed} / ${stats.total} dars · ${stats.percent}%</span>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${stats.percent}%"></div>
      </div>
      <div class="drawer-actions">
        <button type="button" class="drawer-resume-btn">Davom ettirish</button>
        <button type="button" class="drawer-remove-btn">Chiqarish</button>
      </div>
    `;
    card.querySelector(".drawer-resume-btn").addEventListener("click", () => {
      closeDrawer();
      openCourseInStudio(c.id, true);
    });
    card.querySelector(".drawer-remove-btn").addEventListener("click", () => {
      toggleEnroll(c.id);
    });
    body.appendChild(card);
  });
}

function toggleEnroll(courseId) {
  if (state.enrolledIds.includes(courseId)) {
    state.enrolledIds = state.enrolledIds.filter((id) => id !== courseId);
  } else {
    state.enrolledIds = [...state.enrolledIds, courseId];
  }
  saveState();
  renderCourses();
  renderProgressDashboard();
  renderDrawer();
}

function openCourseInStudio(courseId, scrollToStudio = false) {
  state.activeCourseId = courseId;
  const course = getCourse(courseId);
  const nextIncomplete = course.lessons.find(
    (l) => !state.completedLessonIds.includes(l.id),
  );
  state.activeLessonId = (nextIncomplete || course.lessons[0]).id;
  saveState();
  renderAll();
  if (scrollToStudio) {
    document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
  }
}

function toggleLessonComplete() {
  const course = getCourse(state.activeCourseId);
  const lesson =
    course.lessons.find((l) => l.id === state.activeLessonId) ||
    course.lessons[0];
  if (state.completedLessonIds.includes(lesson.id)) {
    state.completedLessonIds = state.completedLessonIds.filter(
      (id) => id !== lesson.id,
    );
  } else {
    state.completedLessonIds = [...state.completedLessonIds, lesson.id];
  }
  saveState();
  renderAll();
}

function stepLesson(delta) {
  const course = getCourse(state.activeCourseId);
  const idx = course.lessons.findIndex((l) => l.id === state.activeLessonId);
  const nextIdx = (idx + delta + course.lessons.length) % course.lessons.length;
  state.activeLessonId = course.lessons[nextIdx].id;
  saveState();
  renderLessonsStudio();
}

function openDrawer() {
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("enrolled-drawer");
  backdrop.classList.remove("hidden");
  requestAnimationFrame(() => {
    drawer.classList.add("open");
  });
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("enrolled-drawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    backdrop.classList.add("hidden");
  }, 260);
}

function attachTilt(el) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 10;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
  });
}

function setupMagneticButtons() {
  if (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

function setupConstellationCanvas() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("constellation-canvas");
  const aura = document.getElementById("cursor-aura");
  const ctx = canvas.getContext("2d");
  const nodes = [];
  const nodeCount = 34;
  let mouseX = -999;
  let mouseY = -999;
  let auraX = -100;
  let auraY = -100;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1.4,
      amber: i % 3 === 0,
    });
  }

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (aura) {
      aura.classList.add("visible");
      const overInteractive =
        e.target &&
        e.target.closest &&
        e.target.closest("a, button, input, .course-card, .instructor-card");
      aura.classList.toggle("expanded", Boolean(overInteractive));
    }
  });

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (aura && mouseX > 0) {
      auraX += (mouseX - auraX) * 0.22;
      auraY += (mouseY - auraY) * 0.22;
      const half = aura.classList.contains("expanded") ? 25 : 17;
      aura.style.transform = `translate3d(${(auraX - half).toFixed(1)}px, ${(auraY - half).toFixed(1)}px, 0)`;
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      const mdx = mouseX - a.x;
      const mdy = mouseY - a.y;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < 170) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - mDist / 170) * 0.38})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.stroke();
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 135) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.amber
        ? "rgba(245, 158, 11, 0.55)"
        : "rgba(96, 165, 250, 0.45)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function setupScrollReveals() {
  const reveals = document.querySelectorAll(".kinetic-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.14 },
  );
  reveals.forEach((el) => observer.observe(el));

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["courses", "lessons", "instructors", "progress"].map((id) =>
    document.getElementById(id),
  );
  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("data-section") === entry.target.id,
            );
          });
        }
      });
    },
    { threshold: 0.35 },
  );
  sections.forEach((sec) => {
    if (sec) navObs.observe(sec);
  });
}

function renderAll() {
  renderHero();
  renderCourses();
  renderLessonsStudio();
  renderInstructors();
  renderProgressDashboard();
  renderDrawer();
}

function init() {
  applyTheme(state.theme);
  attachTilt(document.getElementById("hero-featured-card"));
  renderAll();
  setupMagneticButtons();
  setupConstellationCanvas();
  setupScrollReveals();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document.getElementById("hero-cycle-btn").addEventListener("click", () => {
    const idx = COURSES.findIndex((c) => c.id === state.activeCourseId);
    const next = COURSES[(idx + 1) % COURSES.length];
    openCourseInStudio(next.id, false);
  });

  document
    .getElementById("course-search-input")
    .addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCourses();
    });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.category = tab.getAttribute("data-category");
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderCourses();
    });
  });

  document
    .getElementById("lesson-complete-btn")
    .addEventListener("click", toggleLessonComplete);
  document
    .getElementById("lesson-prev-btn")
    .addEventListener("click", () => stepLesson(-1));
  document
    .getElementById("lesson-next-btn")
    .addEventListener("click", () => stepLesson(1));

  document
    .getElementById("drawer-open-btn")
    .addEventListener("click", openDrawer);
  document
    .getElementById("drawer-close-btn")
    .addEventListener("click", closeDrawer);
  document
    .getElementById("drawer-backdrop")
    .addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
