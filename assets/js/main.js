/* Evervya Jewels — front page behaviour. No build step, no dependencies. */
(() => {
  const C = window.EVERVYA_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Header becomes solid after the hero starts scrolling
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Gentle reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else $$('.reveal').forEach((el) => el.classList.add('in'));

  // CTA buttons preselect the enquiry interest
  $$('[data-interest]').forEach((a) => a.addEventListener('click', () => { const s = $('#f-interest'); if (s) s.value = a.dataset.interest; }));

  // Video language tabs
  const video = $('#video');
  $$('.tabs button').forEach((b) => b.addEventListener('click', () => {
    $$('.tabs button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    const l = b.dataset.lang;
    video.pause();
    video.poster = `assets/video/jewellery-secrets-${l}-poster.jpg`;
    video.querySelector('source').src = `assets/video/jewellery-secrets-${l}.mp4`;
    video.load();
  }));

  // Optional social links from config
  const links = [];
  if (C.instagramUrl) { links.push(`<a href="${C.instagramUrl}" target="_blank" rel="noopener">Instagram</a>`); $('#ig-link').href = C.instagramUrl; $('#ig-line').hidden = false; }
  if (C.whatsappNumber) links.push(`<a href="https://wa.me/${encodeURIComponent(C.whatsappNumber)}" target="_blank" rel="noopener">WhatsApp</a>`);
  $('#foot-links').innerHTML = links.join('');
  $('#year').textContent = new Date().getFullYear();

  // Enquiry form → Supabase (REST insert; RLS allows insert only)
  const form = $('#enquiry-form'), status = $('#form-status');
  const say = (msg, cls) => { status.textContent = msg; status.className = 'form-status ' + (cls || ''); };
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);
    if (fd.get('website')) return say('Thank you!', 'ok');                       // honeypot: silently drop bots
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const email = String(fd.get('email') || '').trim();
    if (!name) return say('Please enter your name.', 'err'), $('#f-name').focus();
    if (!/^\+?[0-9\s-]{7,20}$/.test(phone)) return say('Please enter a valid phone / WhatsApp number.', 'err'), $('#f-phone').focus();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say('Please check your email address.', 'err'), $('#f-email').focus();
    if (!fd.get('consent')) return say('Please tick the box so we can contact you.', 'err');
    if (!C.supabaseUrl || !C.supabaseAnonKey) return say('Enquiries are not connected yet — please message us on Instagram.', 'err');

    const btn = form.querySelector('button[type=submit]'); btn.disabled = true; say('Sending…');
    try {
      const res = await fetch(`${C.supabaseUrl.replace(/\/$/, '')}/rest/v1/enquiries`, {
        method: 'POST',
        headers: { apikey: C.supabaseAnonKey, Authorization: `Bearer ${C.supabaseAnonKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ name, phone, email: email || null, interest: fd.get('interest'), message: String(fd.get('message') || '').trim() || null,
                               consent: true, source: 'evervya.in', page_lang: document.documentElement.lang }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset(); say('Thank you! We’ll be in touch with the price and details soon.', 'ok');
    } catch (e) {
      console.error('Enquiry failed', e);
      say('Sorry — something went wrong. Please try again, or message us on Instagram.', 'err');
    } finally { btn.disabled = false; }
  });
})();
