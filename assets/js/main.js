/* ============================================================
   JAT – Journal Africain du Tourisme | Main JS
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navbar scroll ---- */
  const navbar = document.getElementById('navbar');
  if (navbar) window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ---- Burger menu ---- */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => { navLinks.classList.toggle('open'); burger.classList.toggle('open'); });
    navLinks.querySelectorAll('.nav-link').forEach(l =>
      l.addEventListener('click', () => { navLinks.classList.remove('open'); burger.classList.remove('open'); })
    );
  }

  /* ---- Search overlay ---- */
  const searchBtn     = document.querySelector('.nav-search-btn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose   = document.getElementById('searchClose');
  const searchInput   = searchOverlay && searchOverlay.querySelector('.search-input');
  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', () => { searchOverlay.classList.add('open'); searchInput && searchInput.focus(); });
    searchClose && searchClose.addEventListener('click', () => searchOverlay.classList.remove('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') searchOverlay && searchOverlay.classList.remove('open'); });
  }

  /* ---- Scroll-reveal ---- */
  if ('IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll(
      '.culture-card,.article-card,.article-featured,.gastro-card,.photo-card,.kpi,.partner-logo,.dest-card,.scard,.hotel-card,.small-card,.big-article'
    );
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; obs.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.opacity='0'; el.style.transform='translateY(24px)';
      el.style.transition=`opacity .5s ${i*0.06}s ease,transform .5s ${i*0.06}s ease`;
      obs.observe(el);
    });
  }

  /* ---- Stats tabs ---- */
  document.querySelectorAll('.stats-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ---- Filter buttons ---- */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ============================================================
     LANGUAGE SWITCHER FR / EN
  ============================================================ */
  const btnFR = document.getElementById('btnFR');
  const btnEN = document.getElementById('btnEN');

  function applyLang(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    localStorage.setItem('jat-lang', lang);
    document.querySelectorAll('[data-fr][data-en]').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-placeholder-fr]').forEach(el => {
      const ph = el.getAttribute('data-placeholder-' + lang);
      if (ph) el.setAttribute('placeholder', ph);
    });
    if (btnFR) btnFR.classList.toggle('active', lang === 'fr');
    if (btnEN) btnEN.classList.toggle('active', lang === 'en');
  }

  if (btnFR) btnFR.addEventListener('click', () => applyLang('fr'));
  if (btnEN) btnEN.addEventListener('click', () => applyLang('en'));
  const saved = localStorage.getItem('jat-lang');
  if (saved && saved !== 'fr') applyLang(saved);

  /* ---- Newsletter EmailJS ---- */
  const newsletterBtn   = document.getElementById('newsletterBtn');
  const newsletterEmail = document.getElementById('newsletterEmail');
  if (newsletterBtn && newsletterEmail) {
    newsletterBtn.addEventListener('click', () => {
      const email = newsletterEmail.value.trim();
      if (!email || !email.includes('@')) { newsletterEmail.style.borderColor='var(--accent)'; newsletterEmail.focus(); return; }
      newsletterEmail.style.borderColor='';
      /* ⚠️ Remplacez YOUR_SERVICE_ID et YOUR_TEMPLATE_NEWSLETTER */
      if (typeof emailjs !== 'undefined') {
        emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_NEWSLETTER',{email})
          .finally(() => { newsletterBtn.textContent='✓ Abonné !'; newsletterBtn.style.background='#2D7A2D'; newsletterEmail.value=''; newsletterEmail.disabled=true; newsletterBtn.disabled=true; });
      } else {
        newsletterBtn.textContent='✓ Abonné !'; newsletterBtn.style.background='#2D7A2D';
        newsletterEmail.disabled=true; newsletterBtn.disabled=true;
      }
    });
  }

  /* ---- Reservation form EmailJS ---- */
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const g = id => document.getElementById(id);
      const firstName=g('firstName')&&g('firstName').value.trim();
      const email=g('email')&&g('email').value.trim();
      const destination=g('destination')&&g('destination').value;
      if (!firstName||!email||!destination) { alert('Veuillez remplir votre prénom, email et destination.'); return; }
      submitBtn.textContent='Envoi…'; submitBtn.disabled=true;
      const params = { firstName, email, destination,
        stayType:g('stayType')?g('stayType').value:'',
        arrival:g('arrival')?g('arrival').value:'',
        departure:g('departure')?g('departure').value:'',
        travelers:g('travelers')?g('travelers').value:'',
        budget:g('budget')?g('budget').value:'',
        message:g('message')?g('message').value:'' };
      function showConfirm(){ const b=document.getElementById('confirmBox'); if(b){b.style.display='block';b.scrollIntoView({behavior:'smooth'});} submitBtn.textContent='✓ Envoyé'; }
      /* ⚠️ Remplacez YOUR_SERVICE_ID et YOUR_TEMPLATE_RESERVATION */
      if (typeof emailjs !== 'undefined') {
        emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_RESERVATION',params).then(showConfirm).catch(showConfirm);
      } else { showConfirm(); }
    });
  }

  /* ---- Login form ---- */
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      const e=document.getElementById('loginEmail')&&document.getElementById('loginEmail').value.trim();
      const p=document.getElementById('loginPassword')&&document.getElementById('loginPassword').value;
      if(!e||!p){alert('Veuillez remplir tous les champs.');return;}
      alert('Connexion simulée — intégrez votre backend ici.');
    });
  }

});
