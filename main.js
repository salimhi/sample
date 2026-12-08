(function () {
  /* ---- Top Strip Configuration ---- */
  const DAY_ORDER = null; // Set e.g. 3 to display "Day Order 3"; null hides the pill
  const CAMPUS_UPDATE = 'Admissions Open - Degree, Diploma & Certificate Programmes';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function addSwipe(el, onPrev, onNext) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext();
        else onPrev();
      }
    }, { passive: true });
  }

  /* ---- Live Date, Day Order & Campus Update ---- */
  const dateEl = document.getElementById('live-date');
  if (dateEl) {
    const now = new Date();
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    dateEl.textContent = weekdays[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();
  }

  const dayEl = document.getElementById('day-order');
  if (dayEl) {
    if (DAY_ORDER !== null && DAY_ORDER !== undefined && DAY_ORDER !== '') {
      dayEl.textContent = 'Day Order ' + DAY_ORDER;
      dayEl.hidden = false;
    } else {
      dayEl.hidden = true;
    }
  }

  const updateEl = document.getElementById('campus-update');
  if (updateEl && CAMPUS_UPDATE) {
    updateEl.textContent = CAMPUS_UPDATE;
  }

  /* ---- Top Bar Dropdowns (Quick Links & Portal) ---- */
  const topDrops = Array.prototype.slice.call(document.querySelectorAll('.top-dd'));
  function closeTopDrops(except) {
    topDrops.forEach(function (dd) {
      if (dd !== except) {
        dd.classList.remove('open');
        const btn = dd.querySelector(':scope > button');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  topDrops.forEach(function (dd) {
    const btn = dd.querySelector(':scope > button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('open');
      closeTopDrops(dd);
      dd.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  /* ---- Main Navigation & Mobile Accordion ---- */
  const menu = document.getElementById('menu');
  const mb = document.getElementById('mb');
  const navItems = Array.prototype.slice.call(document.querySelectorAll('.mi.has-sub'));

  function closeNavSubs(except) {
    navItems.forEach(function (item) {
      if (item !== except) {
        item.classList.remove('open');
        const btn = item.querySelector(':scope > button');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (mb && menu) {
    mb.addEventListener('click', function () {
      const open = menu.classList.toggle('open');
      mb.setAttribute('aria-expanded', String(open));
      if (!open) closeNavSubs(null);
    });
  }

  navItems.forEach(function (item) {
    const btn = item.querySelector(':scope > button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const willOpen = !item.classList.contains('open');
      closeNavSubs(item);
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
    item.addEventListener('mouseenter', function () {
      if (window.innerWidth > 1100) {
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    item.addEventListener('mouseleave', function () {
      if (window.innerWidth > 1100 && !item.classList.contains('open')) {
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.top-dd')) closeTopDrops(null);
    if (!e.target.closest('#menu') && !e.target.closest('#mb')) {
      closeNavSubs(null);
      if (menu && menu.classList.contains('open') && window.innerWidth <= 1100) {
        menu.classList.remove('open');
        if (mb) mb.setAttribute('aria-expanded', 'false');
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeTopDrops(null);
      closeNavSubs(null);
      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        if (mb) {
          mb.setAttribute('aria-expanded', 'false');
          mb.focus();
        }
      }
    }
  });

  /* ---- Hero Carousel ---- */
  const hero = document.getElementById('hero');
  if (hero) {
    const slides = Array.prototype.slice.call(hero.querySelectorAll('.sl'));
    const dots = document.getElementById('dots');
    const pv = document.getElementById('pv');
    const nx = document.getElementById('nx');
    let idx = 0;
    let timer = null;

    function goHero(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (el, k) {
        el.classList.toggle('on', k === idx);
      });
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (b, k) {
          b.classList.toggle('on', k === idx);
        });
      }
      resetHero();
    }

    function resetHero() {
      clearInterval(timer);
      if (!reducedMotion && slides.length > 1) {
        timer = setInterval(function () { goHero(idx + 1); }, 6500);
      }
    }

    if (dots) {
      slides.forEach(function (_, k) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (k + 1));
        b.addEventListener('click', function () { goHero(k); });
        dots.appendChild(b);
      });
    }

    if (nx) nx.addEventListener('click', function () { goHero(idx + 1); });
    if (pv) pv.addEventListener('click', function () { goHero(idx - 1); });
    addSwipe(hero, function () { goHero(idx - 1); }, function () { goHero(idx + 1); });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', resetHero);
    hero.addEventListener('focusin', function () { clearInterval(timer); });
    hero.addEventListener('focusout', resetHero);
    goHero(0);
  }

  /* ---- Upcoming Events Slider ---- */
  const evBox = document.getElementById('ev');
  if (evBox) {
    const evSlides = Array.prototype.slice.call(evBox.querySelectorAll('.evs'));
    const evDots = evBox.querySelector('.ev-dots');
    const ep = document.getElementById('ep');
    const en = document.getElementById('en');
    let evIdx = 0;
    let evTimer = null;

    function goEv(n) {
      evIdx = (n + evSlides.length) % evSlides.length;
      evSlides.forEach(function (el, k) {
        el.classList.toggle('on', k === evIdx);
      });
      if (evDots) {
        Array.prototype.forEach.call(evDots.children, function (b, k) {
          b.classList.toggle('on', k === evIdx);
        });
      }
      resetEv();
    }

    function resetEv() {
      clearInterval(evTimer);
      if (!reducedMotion && evSlides.length > 1) {
        evTimer = setInterval(function () { goEv(evIdx + 1); }, 5500);
      }
    }

    if (evDots) {
      evSlides.forEach(function (_, k) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to event ' + (k + 1));
        b.addEventListener('click', function () { goEv(k); });
        evDots.appendChild(b);
      });
    }

    if (en) en.addEventListener('click', function () { goEv(evIdx + 1); });
    if (ep) ep.addEventListener('click', function () { goEv(evIdx - 1); });
    addSwipe(evBox, function () { goEv(evIdx - 1); }, function () { goEv(evIdx + 1); });
    evBox.addEventListener('mouseenter', function () { clearInterval(evTimer); });
    evBox.addEventListener('mouseleave', resetEv);
    evBox.addEventListener('focusin', function () { clearInterval(evTimer); });
    evBox.addEventListener('focusout', resetEv);
    goEv(0);
  }

  /* ---- Generic Card Slider Helper ---- */
  function initCardSlider(rootId, labelPrefix, autoplayMs) {
    const root = document.getElementById(rootId);
    if (!root) return;
    const slides = Array.prototype.slice.call(root.querySelectorAll('.csl'));
    const dots = root.querySelector('.cs-dots');
    const prevBtn = root.querySelector('.cs-nav.prev');
    const nextBtn = root.querySelector('.cs-nav.next');
    let idx = 0;
    let timer = null;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (el, k) {
        el.classList.toggle('on', k === idx);
      });
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (b, k) {
          b.classList.toggle('on', k === idx);
        });
      }
      reset();
    }

    function reset() {
      clearInterval(timer);
      if (!reducedMotion && autoplayMs && slides.length > 1) {
        timer = setInterval(function () { go(idx + 1); }, autoplayMs);
      }
    }

    if (dots) {
      slides.forEach(function (_, k) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to ' + labelPrefix + ' ' + (k + 1));
        b.addEventListener('click', function () { go(k); });
        dots.appendChild(b);
      });
    }
    if (nextBtn) nextBtn.addEventListener('click', function () { go(idx + 1); });
    if (prevBtn) prevBtn.addEventListener('click', function () { go(idx - 1); });
    addSwipe(root, function () { go(idx - 1); }, function () { go(idx + 1); });
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', reset);
    root.addEventListener('focusin', function () { clearInterval(timer); });
    root.addEventListener('focusout', reset);
    go(0);
  }

  initCardSlider('testimonials', 'testimonial', 5000);
  initCardSlider('achievements', 'achievement', 5500);
  initCardSlider('pubslider', 'publication', 5000);

  /* ---- Digital Learning YouTube Slider + Click-to-Load Facade ---- */
  const vSlider = document.getElementById('vslider');
  if (vSlider) {
    const vSlides = Array.prototype.slice.call(vSlider.querySelectorAll('.vslide'));
    const vDots = vSlider.querySelector('.vdots');
    const vpBtn = document.getElementById('vp-btn');
    const vnBtn = document.getElementById('vn-btn');
    let vIdx = 0;
    let vTimer = null;
    let videoPlaying = false;

    function resetVideoIframes() {
      videoPlaying = false;
      vSlides.forEach(function (slide) {
        const vbox = slide.querySelector('.vbox');
        if (!vbox) return;
        const iframe = vbox.querySelector('iframe');
        if (iframe && vbox.dataset.facade) {
          vbox.innerHTML = vbox.dataset.facade;
          bindFacade(vbox);
        }
      });
    }

    function bindFacade(vbox) {
      const btn = vbox.querySelector('.yt');
      if (!btn) return;
      if (!vbox.dataset.facade) vbox.dataset.facade = vbox.innerHTML;
      btn.addEventListener('click', function () {
        const id = btn.dataset.ytId;
        const title = btn.dataset.ytTitle || 'Jnanmitra E-Learning Video';
        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        vbox.innerHTML = '';
        vbox.appendChild(iframe);
        videoPlaying = true;
        clearInterval(vTimer);
      });
    }

    vSlides.forEach(function (slide) {
      const vbox = slide.querySelector('.vbox');
      if (vbox) bindFacade(vbox);
    });

    function resetVideoTimer() {
      clearInterval(vTimer);
      if (!reducedMotion && !videoPlaying && vSlides.length > 1) {
        vTimer = setInterval(function () { goVideo(vIdx + 1); }, 6500);
      }
    }

    function goVideo(n) {
      resetVideoIframes();
      vIdx = (n + vSlides.length) % vSlides.length;
      vSlides.forEach(function (el, k) {
        el.classList.toggle('on', k === vIdx);
      });
      if (vDots) {
        Array.prototype.forEach.call(vDots.children, function (b, k) {
          b.classList.toggle('on', k === vIdx);
        });
      }
      resetVideoTimer();
    }

    if (vDots) {
      vSlides.forEach(function (_, k) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to video ' + (k + 1));
        b.addEventListener('click', function () { goVideo(k); });
        vDots.appendChild(b);
      });
    }
    if (vnBtn) vnBtn.addEventListener('click', function () { goVideo(vIdx + 1); });
    if (vpBtn) vpBtn.addEventListener('click', function () { goVideo(vIdx - 1); });
    addSwipe(vSlider, function () { goVideo(vIdx - 1); }, function () { goVideo(vIdx + 1); });
    vSlider.addEventListener('mouseenter', function () { clearInterval(vTimer); });
    vSlider.addEventListener('mouseleave', resetVideoTimer);
    vSlider.addEventListener('focusin', function () { clearInterval(vTimer); });
    vSlider.addEventListener('focusout', resetVideoTimer);
    goVideo(0);
  }

  /* ---- Lightbox Dialog ---- */
  const lb = document.getElementById('lb');
  if (lb) {
    const lbImg = lb.querySelector('img');
    const lbClose = lb.querySelector('button');
    document.querySelectorAll('[data-lightbox]').forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      function openLb() {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        lb.showModal();
      }
      img.addEventListener('click', openLb);
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLb();
        }
      });
    });
    if (lbClose) lbClose.addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) lb.close();
    });
  }

  /* ---- Reveal + Eased Counters + Back to Top ---- */
  function animateCounter(el) {
    const to = parseInt(el.dataset.n, 10) || 0;
    const suffix = el.dataset.suffix || '';
    if (reducedMotion || to <= 0) {
      el.textContent = to.toLocaleString('en-US') + suffix;
      return;
    }
    const duration = 1500;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(eased * to);
      el.textContent = current.toLocaleString('en-US') + (t >= 1 ? suffix : '');
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = to.toLocaleString('en-US') + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  const rvEls = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
          const counter = entry.target.querySelector && entry.target.querySelector('[data-n]');
          if (counter && !counter.dataset.done) {
            counter.dataset.done = '1';
            animateCounter(counter);
          }
        }
      });
    }, { threshold: 0.15 });
    rvEls.forEach(function (el) { io.observe(el); });
  } else {
    rvEls.forEach(function (el) {
      el.classList.add('in');
      const counter = el.querySelector && el.querySelector('[data-n]');
      if (counter) {
        counter.textContent = (parseInt(counter.dataset.n, 10) || 0).toLocaleString('en-US') + (counter.dataset.suffix || '');
      }
    });
  }

  const topBtn = document.getElementById('top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }
})();
