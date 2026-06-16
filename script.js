/* ═══════════════════════════════════════════════════════
   ÉLITE EVENTOS — Cinematic Animation Engine
   GSAP · ScrollTrigger · Lenis · Custom Cursor
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // Wait for all scripts to load
  function waitForDeps(callback) {
    const check = setInterval(() => {
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        clearInterval(check);
        callback();
      }
    }, 50);
  }

  waitForDeps(initApp);

  function initApp() {
    gsap.registerPlugin(ScrollTrigger);

    /* ─── EASE PRESETS ───────────────────────────────── */
    const EASE = {
      hero: 'power4.out',
      reveal: 'power3.out',
      smooth: 'power2.out',
      cinematic: 'expo.out',
      elastic: 'elastic.out(1, 0.4)',
      none: 'none',
    };


    /* ═══════════════════════════════════════════════════
       LENIS SMOOTH SCROLL
       ═══════════════════════════════════════════════════ */
    let lenis = null;
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }


    /* ═══════════════════════════════════════════════════
       CUSTOM CURSOR
       ═══════════════════════════════════════════════════ */
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');

    if (cursor && cursorDot && window.innerWidth > 768) {
      let mx = 0, my = 0;
      let cx = 0, cy = 0;
      let dx = 0, dy = 0;

      document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
      });

      // Smooth follow with lag
      gsap.ticker.add(() => {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        dx += (mx - dx) * 0.6;
        dy += (my - dy) * 0.6;

        gsap.set(cursor, { x: cx, y: cy });
        gsap.set(cursorDot, { x: dx, y: dy });
      });

      // Hover states
      document.querySelectorAll('[data-cursor-hover]').forEach((el) => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
      });
    }


    /* ═══════════════════════════════════════════════════
       SCROLL PROGRESS BAR
       ═══════════════════════════════════════════════════ */
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
      gsap.to(scrollProgress, {
        scaleX: 1,
        ease: EASE.none,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    }


    /* ═══════════════════════════════════════════════════
       NAVBAR
       ═══════════════════════════════════════════════════ */
    const navbar = document.getElementById('navbar');
    ScrollTrigger.create({
      start: 'top -100',
      end: 99999,
      toggleClass: { className: 'scrolled', targets: navbar },
    });

    // Mobile menu
    const navToggle = document.getElementById('navToggle');
    const mobileOverlay = document.getElementById('mobileOverlay');

    if (navToggle && mobileOverlay) {
      navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
      });

      mobileOverlay.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          navToggle.classList.remove('active');
          mobileOverlay.classList.remove('active');
          document.body.style.overflow = '';
        });
      });
    }


    /* ═══════════════════════════════════════════════════
       SMOOTH ANCHOR LINKS
       ═══════════════════════════════════════════════════ */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(target, { offset: -80, duration: 1.6 });
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });


    /* ═══════════════════════════════════════════════════
       HERO — Cinematic Entrance
       ═══════════════════════════════════════════════════ */
    const heroTl = gsap.timeline({ delay: 0.5 });

    // Label fade in
    heroTl.to('.hero-label', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE.reveal,
    });

    // Character-by-character title reveal
    heroTl.to('.hero-title .char', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: EASE.hero,
      stagger: 0.025,
    }, '-=0.4');

    // Subtitle
    heroTl.to('.hero-subtitle', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: EASE.reveal,
    }, '-=0.6');

    // CTA
    heroTl.to('.hero-cta', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE.reveal,
    }, '-=0.6');

    // Hero image
    heroTl.to('.hero-img-wrapper img', {
      scale: 1,
      opacity: 1,
      duration: 1.6,
      ease: EASE.cinematic,
    }, '-=1.2');

    // Float cards
    heroTl.to('#heroFloat1', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: EASE.elastic,
    }, '-=0.6');

    heroTl.to('#heroFloat2', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: EASE.elastic,
    }, '-=0.7');

    // Scroll indicator
    heroTl.to('#heroScroll', {
      opacity: 1,
      duration: 1,
      ease: EASE.smooth,
    }, '-=0.5');

    // Hero parallax
    gsap.to('.hero-visual', {
      y: 80,
      ease: EASE.none,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    gsap.to('.hero-text', {
      y: -40,
      opacity: 0.3,
      ease: EASE.none,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '60% top',
        scrub: 1,
      },
    });

    // Gradient mesh parallax
    gsap.to('.hero-mesh-1', {
      y: 120,
      scale: 1.3,
      ease: EASE.none,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });


    /* ═══════════════════════════════════════════════════
       GENERAL REVEAL ANIMATIONS
       ═══════════════════════════════════════════════════ */

    // Fade up
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: EASE.cinematic,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Slide from left
    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.to(el, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: EASE.cinematic,
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Scale reveals (gallery)
    gsap.utils.toArray('.reveal-scale').forEach((el, i) => {
      gsap.to(el, {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: EASE.cinematic,
        delay: i * 0.06,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });


    /* ═══════════════════════════════════════════════════
       SERVICE CARDS — Staggered with glow
       ═══════════════════════════════════════════════════ */
    const serviceCards = gsap.utils.toArray('.service-card');
    if (serviceCards.length) {
      ScrollTrigger.create({
        trigger: '.services-grid',
        start: 'top 82%',
        onEnter: () => {
          gsap.to(serviceCards, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: EASE.cinematic,
            stagger: 0.12,
          });
        },
        once: true,
      });
    }


    /* ═══════════════════════════════════════════════════
       GALLERY — Parallax + Scale
       ═══════════════════════════════════════════════════ */
    gsap.utils.toArray('.gallery-item img').forEach((img) => {
      gsap.to(img, {
        y: -30,
        ease: EASE.none,
        scrollTrigger: {
          trigger: img.closest('.gallery-item'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });


    /* ═══════════════════════════════════════════════════
       TESTIMONIALS — Auto-slide carousel
       ═══════════════════════════════════════════════════ */
    const track = document.getElementById('testimonialsTrack');
    if (track) {
      const cards = [...track.querySelectorAll('.testimonial-card')];
      const totalCards = cards.length;
      let slideIndex = 0;

      // Clone for infinite loop
      cards.forEach((c) => track.appendChild(c.cloneNode(true)));

      function autoSlide() {
        slideIndex++;
        // Calculate gap and card width dynamically to prevent misalignment
        const gap = parseFloat(window.getComputedStyle(track).gap) || 28;
        const w = cards[0].getBoundingClientRect().width + gap;
        
        gsap.to(track, {
          x: -w * slideIndex,
          duration: 1.2,
          ease: EASE.smooth,
          onComplete: () => {
            if (slideIndex >= totalCards) {
              slideIndex = 0;
              gsap.set(track, { x: 0 });
            }
          },
        });
      }

      let timer = setInterval(autoSlide, 5000);
      track.addEventListener('mouseenter', () => clearInterval(timer));
      track.addEventListener('mouseleave', () => {
        timer = setInterval(autoSlide, 5000);
      });

      // Update on resize to adapt to responsive changes
      window.addEventListener('resize', () => {
        const gap = parseFloat(window.getComputedStyle(track).gap) || 28;
        const w = cards[0].getBoundingClientRect().width + gap;
        gsap.set(track, { x: -w * slideIndex });
      });
    }


    /* ═══════════════════════════════════════════════════
       STATS — Counter Animation
       ═══════════════════════════════════════════════════ */
    const statNums = document.querySelectorAll('.stat-number');
    if (statNums.length) {
      ScrollTrigger.create({
        trigger: '#stats',
        start: 'top 78%',
        onEnter: () => {
          statNums.forEach((el) => {
            const target = parseInt(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const obj = { v: 0 };
            gsap.to(obj, {
              v: target,
              duration: 2.4,
              ease: EASE.smooth,
              onUpdate: () => {
                el.textContent = Math.floor(obj.v) + suffix;
              },
            });
          });
        },
        once: true,
      });
    }


    /* ═══════════════════════════════════════════════════
       ABOUT — Image parallax
       ═══════════════════════════════════════════════════ */
    const aboutImg = document.querySelector('.about-img-main img, .about-img-main video');
    if (aboutImg) {
      gsap.to(aboutImg, {
        y: -40,
        ease: EASE.none,
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }

    // About decorative frame parallax
    const aboutFrame = document.querySelector('.about-img-frame');
    if (aboutFrame) {
      gsap.to(aboutFrame, {
        y: -20,
        ease: EASE.none,
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        },
      });
    }


    /* ═══════════════════════════════════════════════════
       MAGNETIC BUTTONS
       ═══════════════════════════════════════════════════ */
    if (window.innerWidth > 768) {
      document.querySelectorAll('.btn-primary, .btn-outline').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
          gsap.to(btn, { x, y, duration: 0.5, ease: EASE.reveal });
        });

        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: EASE.elastic });
        });
      });
    }


    /* ═══════════════════════════════════════════════════
       SECTION COLOR TRANSITIONS
       ═══════════════════════════════════════════════════ */
    gsap.utils.toArray('.section-cream, .section-cream-2').forEach((section) => {
      gsap.from(section, {
        opacity: 0.7,
        scrollTrigger: {
          trigger: section,
          start: 'top 95%',
          end: 'top 50%',
          scrub: 1,
        },
      });
    });


    /* ═══════════════════════════════════════════════════
       CTA GLOW
       ═══════════════════════════════════════════════════ */
    const ctaMesh = document.querySelector('.cta-mesh');
    if (ctaMesh) {
      gsap.to(ctaMesh, {
        scale: 1.4,
        opacity: 0.1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }


    /* ═══════════════════════════════════════════════════
       FOOTER REVEAL
       ═══════════════════════════════════════════════════ */
    const footerEls = document.querySelectorAll('.footer-brand, .footer-col');
    if (footerEls.length) {
      gsap.from(footerEls, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: EASE.cinematic,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    }

    /* ═══════════════════════════════════════════════════
       VIDEO SHOWCASE — Scroll Locker Pinning
       ═══════════════════════════════════════════════════ */
    if (window.innerWidth > 768) {
      const showcaseCards = gsap.utils.toArray('.video-showcase .video-card');
      if (showcaseCards.length > 1) {
        gsap.timeline({
          scrollTrigger: {
            trigger: '#showcase',
            start: 'top top',
            end: '+=1200',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          }
        })
        .to(showcaseCards[0], { scale: 0.95, opacity: 0.5, duration: 1, ease: 'power1.inOut' }, 0)
        .fromTo(showcaseCards[1], 
          { yPercent: 100 }, 
          { yPercent: 0, duration: 1, ease: 'power1.inOut' }, 
          0
        );
      }
    }


    /* ═══════════════════════════════════════════════════
       ACTIVE NAV LINK ON SCROLL
       ═══════════════════════════════════════════════════ */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-link');

    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => highlightNav(section.id),
        onEnterBack: () => highlightNav(section.id),
      });
    });

    function highlightNav(id) {
      navLinks.forEach((link) => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--gold)';
        }
      });
    }


    /* ═══════════════════════════════════════════════════
       REFRESH ON RESIZE
       ═══════════════════════════════════════════════════ */
    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => ScrollTrigger.refresh(), 300);
    });


    console.log('✦ Le Blanc Eventos — Ultra Premium Experience Loaded');
  }
})();
