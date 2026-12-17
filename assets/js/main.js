/**
* Template Name: UpConstruction
* Template URL: https://bootstrapmade.com/upconstruction-bootstrap-construction-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(() => {
  'use strict';

  const one = (selector, scope = document) => scope.querySelector(selector);
  const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = one('#header');
  const menuButton = one('.menu-toggle');

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    one('i', menuButton).className = open ? 'bi bi-x-lg' : 'bi bi-list';
  }
  menuButton.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (!event.target.closest('#navmenu') || event.target.closest('#nav-links a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  header.addEventListener('focusout', e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => setMenu(false));
  const toggleScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, {passive:true});
  window.addEventListener('pageshow', toggleScrolled);
  one('#copyright-year').textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window && !reduced.matches) {
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown');
          observer.unobserve(entry.target);
        }
      }
    }, {rootMargin:'0px 0px 10px 0px'});
    all('.reveal').forEach(node => {
      node.classList.add('will-show');
      reveal.observe(node);
    });
  }

  // Each topic points to a note. Only the adjacent artwork uses the tone.
  const study = one('.wood-study');
  const artwork = one('.wood-sample', study);
  const studyButtons = all('.samples button', study);
  for (const topic of studyButtons) {
    topic.addEventListener('click', () => {
      if (topic.getAttribute('aria-pressed') === 'true') return;
      artwork.dataset.tone = topic.dataset.tone;
      one('#sample-caption', artwork).textContent = topic.textContent.trim();
      for (const button of studyButtons) {
        const selected = button === topic;
        button.setAttribute('aria-pressed', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).setAttribute('aria-hidden', String(!selected));
      }
    });
  }

  // One inbox, three distinct requests. Only the active fields are submitted.
  const routes = {
    updates: {
      title: 'Hear about the first pieces.', name: 'First releases', button: 'Get updates', icon: 'envelope',
      success: 'Thanks. Your update request is in.'
    },
    project: {
      title: 'Tell us about your project.', name: 'Materials & partnerships', button: 'Send project idea', icon: 'send',
      success: 'Thanks for sharing your project. Your message is in.'
    },
    demo: {
      title: 'Where could we meet?', name: 'Demo proposal', button: 'Propose a demo', icon: 'calendar-event',
      success: 'Thanks for proposing a location. Your idea is in for review.'
    }
  };
  const form = one('#inquiry-form');
  const submit = one('#inquiry-submit');
  const feedback = one('#inquiry-feedback');
  const routeButtons = all('.routes button');
  const cards = all('.object-card');
  const topics = all('.topics input');
  const nextStep = one('.selection-next');
  let active = 'updates';
  let sending = false;
  const reports = {};
  function showReport() {
    const report = reports[active];
    feedback.dataset.state = report?.state || '';
    feedback.textContent = report?.message || '';
  }
  function switchRoute(route) {
    if (!Object.hasOwn(routes, route)) return;
    active = route;
    const config = routes[route];
    routeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.route === route)));
    all('[data-panel]', form).forEach(panel => {
      const visible = panel.dataset.panel.split(' ').includes(route);
      panel.hidden = !visible;
      all('input, select, textarea', panel).forEach(field => { field.disabled = !visible; });
    });
    one('#route').value = config.name;
    one('#form-title').textContent = config.title;
    one('span',submit).textContent = config.button;
    one('i',submit).className = 'bi bi-' + config.icon;
    showReport();
  }
  all('[data-route]').forEach(item => item.addEventListener('click', () => {
    // A visitor who picked a card can also finish via the navigation.
    const route = item.classList.contains('nav-inquiry') && active === 'updates' && topics.some(box => box.checked)
      ? 'updates' : item.dataset.route;
    switchRoute(route);
    if (item.tagName === 'A') {
      const first = one('input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])', form);
      // Keep native anchor navigation and avoid opening the on-screen keyboard on arrival.
      if (window.matchMedia('(pointer:fine)').matches) first?.focus({preventScroll: true});
    }
  }));

  function syncTopics() {
    let count = 0;
    for (const card of cards) {
      const checked = topics.find(box => box.dataset.topic === card.dataset.topic).checked;
      card.setAttribute('aria-pressed', String(checked));
      if (checked) count++;
    }
    nextStep.hidden = !count;
    one('span', nextStep).textContent = count === 1 ? '1 interest selected' : count + ' interests selected';
  }
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const input = topics.find(box => box.dataset.topic === card.dataset.topic);
      input.checked = !input.checked;
      delete reports.updates;
      switchRoute('updates');
      syncTopics();
    });
  });
  topics.forEach(box => box.addEventListener('change', syncTopics));
  form.addEventListener('input', () => {
    if (!sending) { delete reports[active]; showReport(); }
  });
  switchRoute('updates');
  syncTopics();
  window.addEventListener('pageshow', syncTopics);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const route = active;
    const data = new FormData(form);
    if (data.get('_honeypot')) return;
    const payload = Object.fromEntries(data);
    delete payload._honeypot;
    const config = routes[route];
    payload._email = {from: 'Hyphal Homes', subject: 'Hyphal Homes | ' + config.name};
    if (route === 'updates') {
      const picks = data.getAll('topics');
      payload.topics = picks.length ? picks : ['All releases and public demos'];
      payload.consent = 'Email me about the selected releases or public demonstrations.';
    }
    const isPreview = document.body.hasAttribute('data-preview');
    if (isPreview) {
      reports[route] = {state:'success',message:'Preview only. No email or inquiry was sent.'};
      showReport();
      return;
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18000);
    sending = true;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    reports[route] = {state:'pending',message:'Sending…'};
    showReport();
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: {'Accept':'application/json', 'Content-Type':'application/json'},
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!res.ok) throw new Error('Submission unsuccessful');
      reports[route] = {state:'success',message:config.success};
      // Avoid discarding a visitor's draft if the form changed while the request was in flight.
      if (route === active && JSON.stringify([...data]) === JSON.stringify([...new FormData(form)])) {
        for (const field of form.elements) {
          if (field.disabled || !field.name || field.type === 'hidden') continue;
          if (field.type === 'checkbox') field.checked = false;
          else if (field.tagName === 'SELECT') field.selectedIndex = 0;
          else field.value = '';
        }
        syncTopics();
      }
      // Record only the kind of confirmed request. Never pass typed fields to analytics.
      if (typeof window.gtag === 'function') {
        window.gtag('event', route === 'updates' ? 'release_interest' : 'generate_lead', {inquiry_type:route});
      }
    } catch (error) {
      reports[route] = {state:'error',message:'Delivery couldn’t be confirmed. Please try again or email contact@hyphal.homes.'};
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      submit.disabled = false;
      form.removeAttribute('aria-busy');
      showReport();
    }
  });
})();
