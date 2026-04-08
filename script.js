/* ═══════════════════════════════════════════════
   SHRADDHA CHAUDHARI — PORTFOLIO SCRIPT
   Features: Cursor, Scroll, Theme, Language,
             Typing, Animations, Form, Easter Egg
   ═══════════════════════════════════════════════ */

/* ── Translations ── */
const translations = {
  en: {
    nav_about:       "About",
    nav_skills:      "Skills",
    nav_edu:         "Education",
    nav_ach:         "Achievements",
    nav_contact:     "Contact",
    hero_greeting:   "Hello, I am",
    hero_role_prefix:"Aspiring",
    hero_tagline:    "Building tomorrow's web, one line at a time.",
    cta_explore:     "Explore My Work",
    cta_contact:     "Get in Touch",
    badge_student:   "Student of the Year",
    badge_dev:       "Web Developer",
    badge_diploma:   "Diploma CST",
    scroll_hint:     "Scroll",
    about_tag:       "Who I Am",
    about_title:     "About Me",
    about_bio:       "I am a motivated and enthusiastic student currently pursuing my Diploma in Computer Technology. I have a strong interest in developing websites and learning programming languages. I enjoy exploring new technologies and building creative digital solutions. My goal is to gain practical experience and grow as a developer.",
    stat_ssc:        "SSC Score",
    stat_skills:     "Core Skills",
    stat_awards:     "Awards",
    card_passion:    "Passion",
    card_passion_text:"Nature conservation & creative web design",
    card_goal:       "Goal",
    card_goal_text:  "Gain practical experience & grow as a developer",
    card_learning:   "Learning",
    card_learning_text:"Exploring new technologies and programming languages",
    card_college:    "College",
    card_college_text:"Sanjivani K.B.P. Polytechnic",
    skills_tag:      "What I Know",
    skills_title:    "Skills",
    skill_lead:      "Leadership",
    skill_comm:      "Communication",
    skill_multi:     "Multi-tasking",
    skills_center:   "My Core\nStrengths",
    edu_tag:         "My Journey",
    edu_title:       "Education",
    edu_current:     "Current",
    edu_diploma:     "Diploma in Computer Technology",
    edu_diploma_status:"Pursuing",
    edu_ssc:         "SSC (10th Standard)",
    ach_tag:         "Recognition",
    ach_title:       "Achievements",
    ach_1:           "Student of the Year",
    ach_1_desc:      "Recognized for outstanding academic and extracurricular performance",
    ach_2:           "Academic Scholarship",
    ach_2_desc:      "Awarded merit-based scholarship for exceptional academic results",
    ach_3:           "90.80% in SSC",
    ach_3_desc:      "Scored outstanding marks in SSC Board Examination 2024–25",
    exp_tag:         "Work",
    exp_title:       "Experience",
    exp_role:        "Fresher",
    exp_desc:        "Enthusiastic fresher eager to begin professional journey and apply academic knowledge in real-world projects and collaborative environments.",
    tag_web:         "Web Dev",
    tag_learn:       "Self-Learning",
    act_tag:         "Involvement",
    act_title:       "Activities",
    act_1:           "Developer Student Club",
    act_1_desc:      "Active member contributing to tech community events",
    act_2:           "Coding Competitions",
    act_2_desc:      "Passionate about competitive programming and hackathons",
    act_3:           "Tech Exploration",
    act_3_desc:      "Continuously exploring emerging technologies and frameworks",
    hob_tag:         "Beyond Code",
    hob_title:       "Hobbies",
    hob_1:           "Nature Conservation",
    hob_1_desc:      "Passionate about environmental sustainability",
    hob_2:           "Learning Tech",
    hob_2_desc:      "Staying updated with the latest in technology",
    hob_3:           "Designing Websites",
    hob_3_desc:      "Creating beautiful and functional web experiences",
    con_tag:         "Say Hello",
    con_title:       "Contact Me",
    con_email_label: "Email",
    con_phone_label: "Phone",
    con_loc_label:   "Location",
    con_loc:         "Maharashtra, India",
    form_name:       "Your Name",
    form_email:      "Your Email",
    form_msg:        "Message",
    form_send:       "Send Message",
    form_success:    "Message sent! I'll reply soon.",
    footer_copy:     "© 2025 All rights reserved. Crafted with ❤️ & HTML",
    err_name:        "Please enter your name.",
    err_email:       "Please enter a valid email.",
    err_msg:         "Please write a message.",
  },
  mr: {
    nav_about:       "माझ्याबद्दल",
    nav_skills:      "कौशल्ये",
    nav_edu:         "शिक्षण",
    nav_ach:         "यश",
    nav_contact:     "संपर्क",
    hero_greeting:   "नमस्कार, मी आहे",
    hero_role_prefix:"इच्छुक",
    hero_tagline:    "एक ओळीत उद्याचे वेब बनवत आहे.",
    cta_explore:     "माझे काम पहा",
    cta_contact:     "संपर्क करा",
    badge_student:   "वर्षातील विद्यार्थी",
    badge_dev:       "वेब डेव्हलपर",
    badge_diploma:   "डिप्लोमा CST",
    scroll_hint:     "स्क्रोल",
    about_tag:       "मी कोण आहे",
    about_title:     "माझ्याबद्दल",
    about_bio:       "मी सध्या संगणक तंत्रज्ञान डिप्लोमा करत असलेला एक उत्साही आणि प्रेरित विद्यार्थी आहे. मला वेबसाइट विकसित करण्यात आणि प्रोग्रामिंग भाषा शिकण्यात खूप रस आहे. नवीन तंत्रज्ञान शोधणे आणि सर्जनशील डिजिटल उपाय तयार करणे मला आवडते.",
    stat_ssc:        "SSC गुण",
    stat_skills:     "मुख्य कौशल्ये",
    stat_awards:     "पुरस्कार",
    card_passion:    "आवड",
    card_passion_text:"निसर्ग संरक्षण आणि सर्जनशील वेब डिझाइन",
    card_goal:       "लक्ष्य",
    card_goal_text:  "व्यावहारिक अनुभव मिळवणे आणि डेव्हलपर म्हणून वाढणे",
    card_learning:   "शिकणे",
    card_learning_text:"नवीन तंत्रज्ञान आणि प्रोग्रामिंग भाषा एक्सप्लोर करणे",
    card_college:    "महाविद्यालय",
    card_college_text:"संजीवनी के.बी.पी. पॉलिटेक्निक",
    skills_tag:      "मला काय माहीत आहे",
    skills_title:    "कौशल्ये",
    skill_lead:      "नेतृत्व",
    skill_comm:      "संवाद",
    skill_multi:     "मल्टी-टास्किंग",
    skills_center:   "माझी\nमुख्य शक्ती",
    edu_tag:         "माझा प्रवास",
    edu_title:       "शिक्षण",
    edu_current:     "सध्याचे",
    edu_diploma:     "संगणक तंत्रज्ञान डिप्लोमा",
    edu_diploma_status:"अभ्यासरत",
    edu_ssc:         "SSC (दहावी)",
    ach_tag:         "मान्यता",
    ach_title:       "यश",
    ach_1:           "वर्षातील विद्यार्थी",
    ach_1_desc:      "उत्कृष्ट शैक्षणिक आणि अभ्यासेतर कामगिरीसाठी मान्यता",
    ach_2:           "शैक्षणिक शिष्यवृत्ती",
    ach_2_desc:      "उत्कृष्ट शैक्षणिक निकालासाठी गुणवत्ता-आधारित शिष्यवृत्ती",
    ach_3:           "SSC मध्ये 90.80%",
    ach_3_desc:      "SSC बोर्ड परीक्षेत उत्कृष्ट गुण 2024–25",
    exp_tag:         "काम",
    exp_title:       "अनुभव",
    exp_role:        "नवीन उमेदवार",
    exp_desc:        "व्यावसायिक प्रवास सुरू करण्यासाठी आणि शैक्षणिक ज्ञान वास्तविक प्रकल्पांमध्ये लागू करण्यासाठी उत्सुक नवीन उमेदवार.",
    tag_web:         "वेब डेव्ह",
    tag_learn:       "स्व-शिक्षण",
    act_tag:         "सहभाग",
    act_title:       "उपक्रम",
    act_1:           "डेव्हलपर स्टुडंट क्लब",
    act_1_desc:      "तंत्रज्ञान समुदाय कार्यक्रमांमध्ये सक्रिय सदस्य",
    act_2:           "कोडिंग स्पर्धा",
    act_2_desc:      "स्पर्धात्मक प्रोग्रामिंग आणि हॅकेथॉनमध्ये उत्सुक",
    act_3:           "तंत्रज्ञान संशोधन",
    act_3_desc:      "उदयोन्मुख तंत्रज्ञान आणि फ्रेमवर्क सतत एक्सप्लोर करणे",
    hob_tag:         "कोडच्या पलीकडे",
    hob_title:       "छंद",
    hob_1:           "निसर्ग संरक्षण",
    hob_1_desc:      "पर्यावरणीय टिकाऊपणाची आवड",
    hob_2:           "तंत्रज्ञान शिकणे",
    hob_2_desc:      "तंत्रज्ञानातील नवीनतम माहिती ठेवणे",
    hob_3:           "वेबसाइट डिझाइन",
    hob_3_desc:      "सुंदर आणि कार्यशील वेब अनुभव तयार करणे",
    con_tag:         "नमस्कार म्हणा",
    con_title:       "माझ्याशी संपर्क करा",
    con_email_label: "ईमेल",
    con_phone_label: "फोन",
    con_loc_label:   "स्थान",
    con_loc:         "महाराष्ट्र, भारत",
    form_name:       "तुमचे नाव",
    form_email:      "तुमचा ईमेल",
    form_msg:        "संदेश",
    form_send:       "संदेश पाठवा",
    form_success:    "संदेश पाठवला! मी लवकरच उत्तर देईन.",
    footer_copy:     "© 2025 सर्व हक्क राखीव. ❤️ आणि HTML सोबत बनवले",
    err_name:        "कृपया तुमचे नाव टाका.",
    err_email:       "कृपया वैध ईमेल टाका.",
    err_msg:         "कृपया एक संदेश लिहा.",
  }
};

/* ── State ── */
let currentLang = 'en';
let currentTheme = 'dark';
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingWords = ['Web Developer', 'Problem Solver', 'Creative Thinker', 'Tech Explorer'];

/* ═══════════ INIT ═══════════ */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initScrollProgress();
  initNavbar();
  initThemeToggle();
  initLangToggle();
  initTyping();
  initScrollReveal();
  initCounters();
  initContactForm();
  initEasterEgg();
  initHamburger();
  initParallax();
});

/* ═══════════ CUSTOM CURSOR ═══════════ */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower with rAF
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.14;
    followerY += (mouseY - followerY) * 0.14;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect
  document.querySelectorAll('a, button, .skill-orb, .hobby-card, .achievement-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      cursor.style.opacity = '0.5';
      follower.style.borderColor = 'var(--accent-3)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      cursor.style.opacity = '1';
      follower.style.borderColor = 'var(--accent)';
    });
  });
}

/* ═══════════ SCROLL PROGRESS ═══════════ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((scrolled / total) * 100) + '%';
  }, { passive: true });
}

/* ═══════════ NAVBAR ═══════════ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Active link highlight
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
}

/* ═══════════ HAMBURGER ═══════════ */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('mobile-open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('mobile-open');
    });
  });
}

/* ═══════════ THEME TOGGLE ═══════════ */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  if (!btn) return;

  const moonSVG = `<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>`;
  const sunSVG  = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;

  btn.addEventListener('click', () => {
    document.body.classList.add('theme-transitioning');
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    icon.innerHTML = currentTheme === 'dark' ? moonSVG : sunSVG;
    setTimeout(() => document.body.classList.remove('theme-transitioning'), 500);
  });
}

/* ═══════════ LANGUAGE TOGGLE ═══════════ */
function initLangToggle() {
  const btn = document.getElementById('langToggle');
  const label = document.getElementById('langLabel');
  if (!btn) return;

  btn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'mr' : 'en';
    label.textContent = currentLang.toUpperCase();
    applyTranslations();
  });
}

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-lang-key]').forEach(el => {
    const key = el.getAttribute('data-lang-key');
    if (t[key] !== undefined) {
      // Handle newlines in content
      el.innerHTML = t[key].replace(/\n/g, '<br>');
    }
  });
}

/* ═══════════ TYPING ANIMATION ═══════════ */
function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  function type() {
    const word = typingWords[typingIndex];

    if (!isDeleting) {
      el.textContent = word.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === word.length) {
        isDeleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = word.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % typingWords.length;
      }
    }
    setTimeout(type, isDeleting ? 60 : 110);
  }
  type();
}

/* ═══════════ SCROLL REVEAL (Intersection Observer) ═══════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        siblings.forEach((el, idx) => {
          setTimeout(() => el.classList.add('visible'), idx * 120);
        });
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ═══════════ COUNTERS ═══════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = +el.getAttribute('data-target');
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

/* ═══════════ PARALLAX ═══════════ */
function initParallax() {
  const orbs = document.querySelectorAll('.orb');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      const speed = 0.05 + i * 0.02;
      orb.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });

  // Mouse parallax on hero
  const heroVisual = document.querySelector('.avatar-ring');
  if (!heroVisual) return;
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroVisual.style.transform = `translate(${dx * 12}px, ${dy * 8}px)`;
  });
}

/* ═══════════ CONTACT FORM ═══════════ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLang];

    // Get values
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Clear errors
    clearErrors();

    let valid = true;

    if (!name) {
      showError('nameErr', t.err_name);
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('emailErr', t.err_email);
      valid = false;
    }
    if (!message || message.length < 5) {
      showError('msgErr', t.err_msg);
      valid = false;
    }

    if (valid) {
      // Simulate send
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = '⏳ Sending...';
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = translations[currentLang].form_send;
        form.reset();
        const success = document.getElementById('formSuccess');
        success.querySelector('[data-lang-key="form_success"]').textContent = t.form_success;
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 4000);
      }, 1200);
    }
  });

  // Real-time validation clear
  ['name', 'email', 'message'].forEach(id => {
    document.getElementById(id).addEventListener('input', clearErrors);
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors() {
  ['nameErr', 'emailErr', 'msgErr'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

/* ═══════════ EASTER EGG ═══════════ */
function initEasterEgg() {
  const trigger = document.getElementById('easterTrigger');
  const modal   = document.getElementById('easterModal');
  const close   = document.getElementById('modalClose');
  if (!trigger || !modal) return;

  trigger.addEventListener('click', () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  close.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // Konami code easter egg: ↑↑↓↓←→←→BA
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIdx = 0;
  document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === konami.length) {
        konamiIdx = 0;
        modal.classList.add('open');
        document.querySelector('.modal-emoji').textContent = '🎮';
        document.querySelector('.modal-content h3').textContent = 'Konami Code Activated!';
      }
    } else {
      konamiIdx = 0;
    }
  });
}

/* ═══════════ SMOOTH SCROLL for nav links ═══════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ═══════════ SKILL ORB — Ripple on click ═══════════ */
document.querySelectorAll('.skill-orb').forEach(orb => {
  orb.addEventListener('click', function () {
    this.style.animation = 'none';
    this.style.transform = 'scale(0.92)';
    setTimeout(() => {
      this.style.transform = '';
      this.style.animation = '';
    }, 200);
  });
});

/* ═══════════ GLOW TRAIL on hero ═══════════ */
(function createGlowTrail() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    hero.style.setProperty('--gx', x + 'px');
    hero.style.setProperty('--gy', y + 'px');
  });
})();
