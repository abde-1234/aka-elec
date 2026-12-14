const WHATSAPP_NUMBER = '212600190204';
const STORAGE_LANG_KEY = 'aka_elec_lang';

const TRANSLATIONS = {
  ar: {
    page_title: 'AKA ELEC — Électricité Générale | حلول كهربائية متكاملة',
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_services: 'خدماتنا',
    nav_projects: 'أعمالنا',
    nav_contact: 'اتصل بنا',
    nav_facebook: 'صفحتنا على فيسبوك',
    menu_open: 'فتح القائمة',
    menu_close: 'إغلاق القائمة',
    hero_title_1: 'حلول كهربائية',
    hero_title_2: 'متكاملة وآمنة',
    hero_title_3: 'لمشاريعكم',
    hero_desc: 'تركيب، تجديد وصيانة التجهيزات الكهربائية للمنازل والمحلات والمباني.',
    benefit_1: 'أمان عالي',
    benefit_2: 'جودة مضمونة',
    benefit_3: 'تنفيذ احترافي',
    cta_whatsapp: 'تواصل عبر واتساب',
    cta_quote: 'اطلب عرض سعر',
    about_title: 'من نحن؟',
    about_p1:
      'AKA ELEC متخصصة في أشغال الكهرباء العامة، التركيب والصيانة، والمنزل الذكي وكاميرات المراقبة والإنذار والأبواب الأوتوماتيكية.',
    about_p2: 'خدمات احترافية بجودة عالية وإتقان وأثمنة مناسبة.',
    services_title: 'خدماتنا',
    services_subtitle: 'مجموعة متكاملة من الخدمات في مجال الكهرباء والأنظمة الذكية.',
    srv_1_title: 'الكهرباء العامة',
    srv_1_desc: 'تركيب، تجديد وإصلاح الشبكات الكهربائية',
    srv_2_title: 'المنزل الذكي',
    srv_2_desc: 'أتمتة وتجهيز المنازل بالتحكم الذكي',
    srv_3_title: 'أنظمة الإنذار والحريق',
    srv_3_desc: 'تركيب أجهزة الإنذار وكشف الحرائق',
    srv_4_title: 'الأبواب الأوتوماتيكية',
    srv_4_desc: 'تركيب الأبواب الآلية والتحكم في الدخول',
    srv_5_title: 'كاميرات المراقبة',
    srv_5_desc: 'تركيب كاميرات مراقبة بجودة عالية',
    srv_6_title: 'الصيانة وإصلاح الأعطال',
    srv_6_desc: 'صيانة دورية وإصلاح الأعطال بسرعة',
    sectors_title: 'مجالات التدخل',
    sectors_subtitle: 'نخدم مختلف أنواع المشاريع باحترافية وجودة عالية',
    sec_1_title: 'المشاريع السكنية',
    sec_1_desc: 'حلول كهربائية وآمنة للمنازل والفلل',
    sec_2_title: 'المباني التجارية',
    sec_2_desc: 'تجهيز المحلات والمكاتب والفضاءات المهنية',
    sec_3_title: 'المشاريع الصناعية',
    sec_3_desc: 'تركيبات كهربائية للمصانع والمستودعات',
    projects_title: 'من أعمالنا',
    projects_subtitle: 'نماذج من مشاريعنا المنجزة',
    carousel_prev: 'المشروع السابق',
    carousel_next: 'المشروع التالي',
    proj_1: 'إضاءة داخلية',
    proj_2: 'لوحات التوزيع',
    proj_3: 'كاميرات المراقبة',
    proj_4: 'الأبواب الأوتوماتيكية',
    proj_5: 'المنزل الذكي',
    proj_6: 'تركيبات كهربائية',
    why_title: 'لماذا تختار AKA ELEC؟',
    why_1: 'الجودة والإتقان',
    why_2: 'أثمنة مناسبة',
    why_3: 'خدمة احترافية',
    why_4: 'المتابعة بعد التركيب',
    why_availability: 'خدمة 24/24 — 7/7',
    quote_title: 'اطلب عرض سعر مجاني',
    quote_subtitle: 'شاركنا تفاصيل مشروعك وسنتواصل معك في أقرب وقت',
    field_name: 'الاسم الكامل',
    field_phone: 'رقم الهاتف',
    field_service_placeholder: 'نوع الخدمة',
    opt_electrical: 'الكهرباء العامة',
    opt_smarthome: 'المنزل الذكي',
    opt_fire: 'أنظمة الإنذار والحريق',
    opt_door: 'الأبواب الأوتوماتيكية',
    opt_cctv: 'كاميرات المراقبة',
    opt_maintenance: 'الصيانة وإصلاح الأعطال',
    btn_submit: 'إرسال الطلب عبر واتساب',
    copyright: '© 2026 AKA ELEC — جميع الحقوق محفوظة',
    default_wa_msg: 'السلام عليكم، أريد الاستفسار عن خدمات AKA ELEC والحصول على عرض سعر.',
    err_name: 'يرجى إدخال الاسم الكامل.',
    err_phone: 'يرجى إدخال رقم هاتف صحيح.',
    err_service: 'يرجى اختيار نوع الخدمة.',
    success_msg: 'تم تجهيز طلبك! ',
    success_link: 'اضغط هنا لفتح واتساب وإرسال الرسالة',
  },
  fr: {
    page_title: 'AKA ELEC — Électricité Générale | Solutions électriques complètes',
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_services: 'Services',
    nav_projects: 'Réalisations',
    nav_contact: 'Contact',
    nav_facebook: 'Page Facebook',
    menu_open: 'Ouvrir le menu',
    menu_close: 'Fermer le menu',
    hero_title_1: 'Solutions électriques',
    hero_title_2: 'complètes et sûres',
    hero_title_3: 'pour vos projets',
    hero_desc:
      'Installation, rénovation et maintenance électrique pour habitations, commerces et bâtiments.',
    benefit_1: 'Sécurité élevée',
    benefit_2: 'Qualité garantie',
    benefit_3: 'Exécution pro',
    cta_whatsapp: 'Contacter sur WhatsApp',
    cta_quote: 'Demander un devis',
    about_title: 'À propos de nous',
    about_p1:
      "AKA ELEC est spécialisée en électricité générale, rénovation, maintenance, domotique, vidéosurveillance, alarme incendie et portes automatiques.",
    about_p2:
      'Des services professionnels alliant qualité, maîtrise et tarifs adaptés.',
    services_title: 'Nos Services',
    services_subtitle: 'Une gamme complète de services en électricité et systèmes intelligents.',
    srv_1_title: 'Électricité générale',
    srv_1_desc: 'Installation électrique, rénovation et dépannage.',
    srv_2_title: 'Maison intelligente',
    srv_2_desc: 'Domotique et maison connectée.',
    srv_3_title: 'Alarmes & incendie',
    srv_3_desc: 'Installation des alarmes et systèmes de détection incendie.',
    srv_4_title: 'Portes automatiques',
    srv_4_desc: "Portes et portails automatiques, contrôle d'accès.",
    srv_5_title: 'Vidéosurveillance',
    srv_5_desc: 'Installation de systèmes de vidéosurveillance.',
    srv_6_title: 'Maintenance & dépannage',
    srv_6_desc: 'Maintenance et dépannage électrique.',
    sectors_title: "Domaines d'intervention",
    sectors_subtitle: 'Nous intervenons sur tous types de projets avec professionnalisme',
    sec_1_title: 'Résidentiel',
    sec_1_desc: 'Solutions électriques sûres pour maisons et villas',
    sec_2_title: 'Commercial',
    sec_2_desc: 'Équipement de commerces, bureaux et locaux pro',
    sec_3_title: 'Industriel',
    sec_3_desc: 'Installations électriques pour usines et entrepôts',
    projects_title: 'Nos Réalisations',
    projects_subtitle: 'Exemples de nos projets réalisés',
    carousel_prev: 'Projet précédent',
    carousel_next: 'Projet suivant',
    proj_1: 'Éclairage intérieur',
    proj_2: 'Tableaux électriques',
    proj_3: 'Vidéosurveillance',
    proj_4: 'Portes automatiques',
    proj_5: 'Maison intelligente',
    proj_6: 'Installations électriques',
    why_title: 'Pourquoi choisir AKA ELEC ?',
    why_1: 'Qualité & maîtrise',
    why_2: 'Prix adaptés',
    why_3: 'Service professionnel',
    why_4: 'Suivi après installation',
    why_availability: 'Service 24h/24 — 7j/7',
    quote_title: 'Demander un devis gratuit',
    quote_subtitle: 'Partagez votre projet et nous vous contacterons rapidement',
    field_name: 'Nom complet',
    field_phone: 'Téléphone',
    field_service_placeholder: 'Type de service',
    opt_electrical: 'Électricité générale',
    opt_smarthome: 'Maison intelligente',
    opt_fire: 'Alarmes & incendie',
    opt_door: 'Portes automatiques',
    opt_cctv: 'Vidéosurveillance',
    opt_maintenance: 'Maintenance & dépannage',
    btn_submit: 'Envoyer via WhatsApp',
    copyright: '© 2026 AKA ELEC — Tous droits réservés',
    default_wa_msg:
      "Bonjour, je souhaite obtenir des informations sur vos services et demander un devis.",
    err_name: 'Veuillez saisir votre nom complet.',
    err_phone: 'Veuillez saisir un numéro de téléphone valide.',
    err_service: 'Veuillez sélectionner un type de service.',
    success_msg: 'Demande prête ! ',
    success_link: 'Cliquez ici pour envoyer sur WhatsApp',
  },
};

let currentLang = 'ar';

function getStoredLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'fr' || saved === 'ar' ? saved : 'ar';
  } catch {
    return 'ar';
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage restriction
  }
}

function applyLanguage(lang) {
  currentLang = lang === 'fr' ? 'fr' : 'ar';
  const dict = TRANSLATIONS[currentLang];
  const html = document.documentElement;

  html.lang = currentLang;
  html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key]) {
      el.setAttribute('placeholder', dict[key]);
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && dict[key]) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  const selectEl = document.getElementById('serviceType');
  if (selectEl) {
    selectEl.setAttribute('aria-label', dict.field_service_placeholder);
  }

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.default_wa_msg)}`;
  const heroWa = document.getElementById('heroWhatsappBtn');
  const footerWa = document.getElementById('footerWhatsappBtn');
  const floatingWa = document.getElementById('floatingWhatsappBtn');
  if (heroWa) heroWa.href = waHref;
  if (footerWa) footerWa.href = waHref;
  if (floatingWa) floatingWa.href = waHref;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  const feedback = document.getElementById('formFeedback');
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'form-feedback';
    feedback.hidden = true;
  }

  saveLang(currentLang);

  if (typeof window.__akaSyncCarousel === 'function') {
    window.__akaSyncCarousel();
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.lang;
      if (target && target !== currentLang) {
        applyLanguage(target);
      }
    });
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (!toggleBtn || !mobileNav) return;

  function setMenuOpen(open) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    const dict = TRANSLATIONS[currentLang];
    toggleBtn.setAttribute('aria-label', open ? dict.menu_close : dict.menu_open);
  }

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

function initCarousel() {
  const viewport = document.getElementById('carouselViewport');
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');
  if (!viewport || !track || !prevBtn || !nextBtn || !dotsWrap) return;

  const slides = Array.from(track.children);
  const visibleCount = 3;
  const maxIndex = Math.max(0, slides.length - visibleCount);
  let activeIndex = 0;

  dotsWrap.innerHTML = '';
  const dots = [];
  for (let i = 0; i <= maxIndex; i += 1) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
    dots.push(dot);
  }

  function updateUI() {
    const slide = slides[0];
    if (!slide) return;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '7') || 7;
    const step = slide.getBoundingClientRect().width + gap;
    const isRtl = document.documentElement.dir === 'rtl';
    const offset = activeIndex * step;
    track.style.transform = `translate3d(${isRtl ? offset : -offset}px, 0, 0)`;

    dots.forEach((dot, idx) => {
      const active = idx === activeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function goTo(index) {
    if (index < 0) {
      activeIndex = maxIndex;
    } else if (index > maxIndex) {
      activeIndex = 0;
    } else {
      activeIndex = index;
    }
    updateUI();
  }

  prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
  nextBtn.addEventListener('click', () => goTo(activeIndex + 1));

  let startX = 0;
  let deltaX = 0;
  let touching = false;

  viewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      deltaX = 0;
      touching = true;
    },
    { passive: true }
  );

  viewport.addEventListener(
    'touchmove',
    (e) => {
      if (!touching) return;
      deltaX = e.touches[0].clientX - startX;
    },
    { passive: true }
  );

  viewport.addEventListener('touchend', () => {
    if (!touching) return;
    touching = false;
    if (Math.abs(deltaX) > 36) {
      const isRtl = document.documentElement.dir === 'rtl';
      if (isRtl) {
        goTo(deltaX > 0 ? activeIndex + 1 : activeIndex - 1);
      } else {
        goTo(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }
  });

  window.addEventListener('resize', updateUI);
  window.__akaSyncCarousel = updateUI;
  updateUI();
}

function initQuoteForm() {
  const form = document.getElementById('quoteForm');
  const nameInput = document.getElementById('clientName');
  const phoneInput = document.getElementById('clientPhone');
  const serviceSelect = document.getElementById('serviceType');
  const feedback = document.getElementById('formFeedback');
  if (!form || !nameInput || !phoneInput || !serviceSelect || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const serviceLabel =
      serviceSelect.value && selectedOption ? selectedOption.textContent.trim() : '';

    const cleanDigits = phone.replace(/[\s\-().+]/g, '');

    if (name.length < 2) {
      feedback.hidden = false;
      feedback.textContent = dict.err_name;
      feedback.className = 'form-feedback is-error';
      nameInput.focus();
      return;
    }

    if (!/^\d{8,15}$/.test(cleanDigits)) {
      feedback.hidden = false;
      feedback.textContent = dict.err_phone;
      feedback.className = 'form-feedback is-error';
      phoneInput.focus();
      return;
    }

    if (!serviceSelect.value) {
      feedback.hidden = false;
      feedback.textContent = dict.err_service;
      feedback.className = 'form-feedback is-error';
      serviceSelect.focus();
      return;
    }

    const message =
      currentLang === 'ar'
        ? `السلام عليكم، أريد طلب عرض سعر مجاني من AKA ELEC:\n• الاسم الكامل: ${name}\n• رقم الهاتف: ${phone}\n• نوع الخدمة: ${serviceLabel}`
        : `Bonjour AKA ELEC, je souhaite demander un devis gratuit :\n• Nom complet : ${name}\n• Téléphone : ${phone}\n• Type de service : ${serviceLabel}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    feedback.hidden = false;
    feedback.className = 'form-feedback is-success';
    feedback.innerHTML = '';
    const msgText = document.createTextNode(dict.success_msg);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = dict.success_link;
    feedback.appendChild(msgText);
    feedback.appendChild(link);

    const tempAnchor = document.createElement('a');
    tempAnchor.href = waUrl;
    tempAnchor.target = '_blank';
    tempAnchor.rel = 'noopener noreferrer';
    tempAnchor.style.display = 'none';
    document.body.appendChild(tempAnchor);
    tempAnchor.click();
    tempAnchor.remove();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initMobileMenu();
  initCarousel();
  initQuoteForm();
  applyLanguage(getStoredLang());
});
