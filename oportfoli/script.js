/* ═══════════════════════════════════════════════
   PORTFOLIO — script.js
   ═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── Loader ── */
  window.addEventListener("load", () => {
    setTimeout(() => {
      const loader = document.getElementById("loader");
      if (loader) loader.classList.add("hidden");
    }, 1800);
  });

  /* ── Custom Cursor ── */
  const cursor = document.getElementById("cursor");
  const ring   = document.getElementById("cursorRing");
  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top  = my + "px";
  });

  const hoverEls = document.querySelectorAll(
    "a, button, .proj-card, .skill-card, .testi-card, .clink, .filter-btn"
  );
  hoverEls.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
      ring.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
      ring.classList.remove("hover");
    });
  });

  (function animRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.left = rx + "px";
    ring.style.top  = ry + "px";
    requestAnimationFrame(animRing);
  })();

  /* ── Navbar: scroll state + active link ── */
  const navbar   = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("[data-nav]");

  window.addEventListener("scroll", () => {
    // Scrolled class
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    // Active nav link
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href") === "#" + current) a.classList.add("active");
    });
  });

  /* ── Mobile Nav Toggle ── */
  const toggle   = document.getElementById("navToggle");
  const navList  = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    navList.classList.toggle("open");
  });

  // Close on link click
  navList.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      toggle.classList.remove("open");
      navList.classList.remove("open");
    });
  });

  /* ── Hero Canvas — Floating Particles ── */
  const canvas = document.getElementById("heroCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let W, H, particles;

    function resizeCanvas() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    function Particle() {
      this.reset();
    }
    Particle.prototype.reset = function () {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.a  = Math.random() * 0.4 + 0.1;
    };
    Particle.prototype.update = function () {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    };
    Particle.prototype.draw = function () {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244,239,230,${this.a})`;
      ctx.fill();
    };

    function initParticles() {
      resizeCanvas();
      particles = Array.from({ length: 80 }, () => new Particle());
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(230,60,47,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animCanvas() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => { p.update(); p.draw(); });
      drawConnections();
      requestAnimationFrame(animCanvas);
    }

    initParticles();
    animCanvas();
    window.addEventListener("resize", initParticles);
  }

  /* ── Scroll Reveal ── */
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          revealObserver.unobserve(e.target);
          // Trigger skill bars and counters when section reveals
          triggerSkillBars(e.target);
          triggerCounters(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  /* ── Skill Bars ── */
  function triggerSkillBars(parent) {
    const card = parent.closest ? parent.closest(".skill-card") : null;
    const target = card || parent;
    target.querySelectorAll(".bar-fill[data-width]").forEach((bar) => {
      const w = bar.getAttribute("data-width");
      setTimeout(() => { bar.style.width = w + "%"; }, 300);
    });
  }
  // Also observe skill cards directly
  document.querySelectorAll(".skill-card").forEach((card) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".bar-fill[data-width]").forEach((bar) => {
              const w = bar.getAttribute("data-width");
              setTimeout(() => { bar.style.width = w + "%"; }, 400);
            });
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(card);
  });

  /* ── Animated Counters ── */
  function animateCounter(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { start = target; clearInterval(timer); }
      el.textContent = Math.round(start);
    }, 16);
  }

  function triggerCounters(parent) {
    const container = parent.closest ? parent.closest(".about-stats") : null;
    if (!container) return;
    container.querySelectorAll(".astat-num[data-count]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      if (el.textContent === "0") animateCounter(el, target, 1800);
    });
  }

  const aboutStats = document.querySelector(".about-stats");
  if (aboutStats) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".astat-num[data-count]").forEach((el) => {
              const target = parseInt(el.getAttribute("data-count"), 10);
              animateCounter(el, target, 1800);
            });
            statsObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statsObserver.observe(aboutStats);
  }

  /* ── Project Filters ── */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projCards  = document.querySelectorAll(".proj-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projCards.forEach((card) => {
        const cats = card.getAttribute("data-cat") || "";
        if (filter === "all" || cats.includes(filter)) {
          card.classList.remove("hidden");
          card.style.animation = "fadeUp 0.45s ease both";
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* ── Contact Form ── */
  const form       = document.getElementById("contactForm");
  const submitBtn  = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      // Validate each required field
      form.querySelectorAll("[required]").forEach((field) => {
        const group = field.closest(".form-group");
        if (!field.value.trim()) {
          group.classList.add("has-error");
          field.classList.add("error");
          valid = false;
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          group.classList.add("has-error");
          field.classList.add("error");
          valid = false;
        } else {
          group.classList.remove("has-error");
          field.classList.remove("error");
        }
      });

      if (!valid) return;

      // Simulate sending
      const origText = submitBtn.querySelector(".submit-text").textContent;
      submitBtn.querySelector(".submit-text").textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.querySelector(".submit-text").textContent = "✓ Sent!";
        submitBtn.style.background = "#2d6e4e";
        formSuccess.classList.add("show");
        form.reset();

        setTimeout(() => {
          submitBtn.querySelector(".submit-text").textContent = origText;
          submitBtn.style.background = "";
          submitBtn.disabled = false;
          formSuccess.classList.remove("show");
        }, 4000);
      }, 1400);
    });

    // Clear errors on input
    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("error");
        field.closest(".form-group").classList.remove("has-error");
      });
    });
  }

  /* ── Smooth Anchor Scroll (navbar offset) ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ── Magnetic hover effect on CTA buttons ── */
  document.querySelectorAll(".btn-primary, .btn-ghost").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * 0.22;
      const dy   = (e.clientY - cy) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  /* ── Typing effect on hero tag ── */
  const heroTag = document.querySelector(".hero-tag");
  if (heroTag) {
    const text = heroTag.textContent;
    heroTag.textContent = "";
    let i = 0;
    const type = () => {
      if (i < text.length) {
        heroTag.textContent += text[i++];
        setTimeout(type, 40);
      }
    };
    setTimeout(type, 500);
  }

  /* ── Parallax on hero orbs ── */
  const orb1 = document.querySelector(".orb-1");
  const orb2 = document.querySelector(".orb-2");
  if (orb1 && orb2) {
    window.addEventListener("mousemove", (e) => {
      const xPct = (e.clientX / window.innerWidth  - 0.5) * 30;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 30;
      orb1.style.transform = `translate(${xPct * 0.6}px, ${yPct * 0.6}px)`;
      orb2.style.transform = `translate(${-xPct * 0.4}px, ${-yPct * 0.4}px)`;
    });
  }

  /* ── Console easter egg ── */
  console.log(
    "%c✦ Portfolio\n%cDesigned & built with care.\n%chello@yourname.com",
    "font-size:2rem; color:#e63c2f; font-weight:bold;",
    "font-size:1rem; color:#f4efe6;",
    "font-size:0.9rem; color:#7a7265;"
  );
})();
