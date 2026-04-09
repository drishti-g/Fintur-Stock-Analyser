import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useFinturScripts = () => {
  useEffect(() => {
    // ══════════════════════════════════════════
    //  FINTUR — Script.js
    //  Ambient particles, scroll effects, counters, theme toggle
    // ══════════════════════════════════════════

    // ── THEME TOGGLE ──
    let particles: any[] = [];
    function getTheme() {
      return document.documentElement.getAttribute('data-theme') || 'dark';
    }

    function updateParticleColors(theme: string) {
      if (!particles.length) return;
      particles.forEach(p => {
        p.color = theme === 'light'
          ? (Math.random() > 0.5 ? '5,150,105' : '13,148,136')
          : (Math.random() > 0.5 ? '52,211,153' : '45,212,191');
        p.opacity = theme === 'light'
          ? Math.random() * 0.35 + 0.1
          : Math.random() * 0.5 + 0.1;
      });
    }

    // Set initial particle colors on mount
    updateParticleColors(getTheme());

    // Observe global theme attribute changes from the Navbar toggle
    const themeObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.attributeName === 'data-theme') {
          updateParticleColors(getTheme());
        }
      });
    });
    
    themeObserver.observe(document.documentElement, { attributes: true });

    // ── AMBIENT PARTICLE SYSTEM ──
    const canvas = document.getElementById('ambient-canvas') as HTMLCanvasElement | null;
    const ctx = canvas ? canvas.getContext('2d') : null;
    let mouseX = 0, mouseY = 0;

    function getParticleColor() {
      const theme = getTheme();
      if (theme === 'light') {
        return Math.random() > 0.5 ? '5,150,105' : '13,148,136';
      }
      return Math.random() > 0.5 ? '52,211,153' : '45,212,191';
    }

    function getParticleOpacity() {
      return getTheme() === 'light'
        ? Math.random() * 0.35 + 0.1
        : Math.random() * 0.5 + 0.1;
    }

    function resizeCanvas() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      opacity: number = 0;
      color: string = '';

      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * (canvas ? canvas.width : 1920);
        this.y = Math.random() * (canvas ? canvas.height : 1080);
        this.size = Math.random() * 1.8 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = getParticleOpacity();
        this.color = getParticleColor();
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x += (dx / dist) * force * 2;
          this.y += (dy / dist) * force * 2;
        }
        if (canvas) {
          if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
          if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
      }
    }

    let animationFrameId: number;

    if (canvas && ctx) {
      for (let i = 0; i < 80; i++) particles.push(new Particle());

      function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 160) {
              ctx!.beginPath();
              ctx!.moveTo(particles[i].x, particles[i].y);
              ctx!.lineTo(particles[j].x, particles[j].y);
              const connColor = getTheme() === 'light' ? '5,150,105' : '52,211,153';
              ctx!.strokeStyle = `rgba(${connColor},${0.08 * (1 - dist / 160)})`;
              ctx!.lineWidth = 0.4;
              ctx!.stroke();
            }
          }
        }
      }

      function animateParticles() {
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        animationFrameId = requestAnimationFrame(animateParticles);
      }
      animateParticles();
    }

    // ── CURSOR GLOW ──
    const cursorGlow = document.querySelector('.cursor-glow') as HTMLElement;
    let glowX = 0, glowY = 0, targetGlowX = 0, targetGlowY = 0;

    const mouseMoveHandler = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      targetGlowX = e.clientX;
      targetGlowY = e.clientY;
    };
    document.addEventListener('mousemove', mouseMoveHandler);

    let glowFrameId: number;
    function updateGlow() {
      glowX += (targetGlowX - glowX) * 0.12;
      glowY += (targetGlowY - glowY) * 0.12;
      if (cursorGlow) {
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
      }
      glowFrameId = requestAnimationFrame(updateGlow);
    }
    updateGlow();

    // ── SMOOTH PARALLAX & NAVBAR ──
    const nav = document.getElementById('navbar');
    let scrollTicking = false;

    const scrollHandler = () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.pageYOffset;
          
          // Navbar
          if (nav) nav.classList.toggle('scrolled', scrollY > 50);
          
          // Parallax
          const g1 = document.querySelector('.hero-glow-1') as HTMLElement;
          const g2 = document.querySelector('.hero-glow-2') as HTMLElement;
          if (g1) g1.style.transform = `translate(0, ${scrollY * 0.12}px)`;
          if (g2) g2.style.transform = `translate(0, ${scrollY * -0.08}px)`;
          
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };
    window.addEventListener('scroll', scrollHandler);

    // ── MAGNETIC BUTTONS AND REVEAL NOW IN SEPARATE EFFECT ──

    // ── MOBILE MENU ──
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuHandler = () => {
      if (mobileBtn) mobileBtn.classList.toggle('active');
    };
    if (mobileBtn) {
      mobileBtn.addEventListener('click', mobileMenuHandler);
    }

    // ── MARKET PARTICLES ──
    const mParticlesContainer = document.getElementById('market-particles');
    let animateMarketIds: number[] = [];

    if (mParticlesContainer) {
      const famousStocks = [
        { ticker: 'RELIANCE', price: '₹2,950', change: '+1.2%', up: true },
        { ticker: 'TCS', price: '₹4,120', change: '-0.5%', up: false },
        { ticker: 'HDFCBANK', price: '₹1,440', change: '+0.8%', up: true },
        { ticker: 'INFY', price: '₹1,530', change: '+1.5%', up: true },
        { ticker: 'ICICIBANK', price: '₹1,120', change: '-0.2%', up: false },
        { ticker: 'SBIN', price: '₹830', change: '+2.1%', up: true },
        { ticker: 'ZOMATO', price: '₹247', change: '+4.5%', up: true },
        { ticker: 'TATAMOTORS', price: '₹980', change: '-1.1%', up: false },
        { ticker: 'ITC', price: '₹420', change: '+0.3%', up: true }
      ];

      const maxParticles = 18;

      function createMarketParticle(isInitial = false) {
        if (!mParticlesContainer) return;
        const stock = famousStocks[Math.floor(Math.random() * famousStocks.length)];
        const el = document.createElement('div');
        el.className = `stock-particle ${stock.up ? 'up' : 'down'}`;
        
        // Choose random starting position
        const x = Math.random() * 100;
        el.style.left = `${x}%`;
        
        // Create inner content with arrows
        const arrow = stock.up ? '↑' : '↓';
        el.innerHTML = `<span>${stock.ticker}</span> <span>${stock.change}</span> <span>${arrow}</span>`;
        
        // Randomize opacity based on theme but keep it very subtle
        const isLight = getTheme() === 'light';
        const baseOpacity = isLight ? (Math.random() * 0.15 + 0.05) : (Math.random() * 0.2 + 0.05);
        el.style.opacity = baseOpacity.toString();
        
        mParticlesContainer.appendChild(el);
        
        const containerHeight = window.innerHeight;
        
        // If initial load, scatter them across the height instead of bottom
        let yPos = isInitial ? Math.random() * containerHeight : -50;
        el.style.bottom = '0px'; 
        el.style.transform = `translateY(-${yPos}px)`;
        
        let speed = Math.random() * 0.8 + 0.3; // Very slow and subtle
        
        function animate() {
          yPos += speed;
          el.style.transform = `translateY(-${yPos}px)`;
          
          const documentHeight = window.innerHeight;
          if (yPos > documentHeight + 100) {
            // Reset properties instead of destroying so it loops forever
            const newStock = famousStocks[Math.floor(Math.random() * famousStocks.length)];
            el.className = `stock-particle ${newStock.up ? 'up' : 'down'}`;
            const newArrow = newStock.up ? '↑' : '↓';
            el.innerHTML = `<span>${newStock.ticker}</span> <span>${newStock.change}</span> <span>${newArrow}</span>`;
            el.style.left = `${Math.random() * 100}%`;
            speed = Math.random() * 0.8 + 0.3;
            yPos = -50;
          }
          
          const id = requestAnimationFrame(animate);
          animateMarketIds.push(id);
        }
        
        const id = requestAnimationFrame(animate);
        animateMarketIds.push(id);
      }
      
      // Seed initial particles scattered across screen
      for (let i = 0; i < maxParticles; i++) {
        createMarketParticle(true);
      }
    }

    // Cleanup 
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('mousemove', mouseMoveHandler);
      window.removeEventListener('scroll', scrollHandler);
      themeObserver.disconnect();
      if (mobileBtn) {
        mobileBtn.removeEventListener('click', mobileMenuHandler);
      }
      animateMarketIds.forEach(id => cancelAnimationFrame(id));
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []); // Run only once

  const location = useLocation();
  useEffect(() => {
    // ── SCROLL REVEAL ──
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => revealObserver.observe(el));

    // ── ANIMATED COUNTERS ──
    function animateCounter(el: Element, target: number, suffix = '', prefix = '', duration = 2000) {
      const startTime = performance.now();
      function update(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          const target = parseInt(el.dataset.target || '0');
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          animateCounter(el, target, suffix, prefix);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.trust-num').forEach(el => counterObserver.observe(el));

    // ── MAGNETIC BUTTONS ──
    const buttons = document.querySelectorAll('.btn-primary, .nav-cta, .dc-actions button');
    const magnetMoveHandlers = new Map();
    const magnetLeaveHandlers = new Map();

    buttons.forEach((btn) => {
      const btnEl = btn as HTMLElement;
      
      const moveHandler = (e: any) => {
        const rect = btnEl.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btnEl.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      };
      
      const leaveHandler = () => {
        btnEl.style.transform = '';
      };
      
      magnetMoveHandlers.set(btnEl, moveHandler);
      magnetLeaveHandlers.set(btnEl, leaveHandler);

      btnEl.addEventListener('mousemove', moveHandler);
      btnEl.addEventListener('mouseleave', leaveHandler);
    });

    // ── FEATURE CARD TILT ──
    const cards = document.querySelectorAll('.feature-card, .float-card');
    const cardMoveHandlers = new Map();
    const cardLeaveHandlers = new Map();

    cards.forEach(card => {
      const cardEl = card as HTMLElement;
      const moveHandler = (e: any) => {
        const rect = cardEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        cardEl.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      };

      const leaveHandler = () => {
        cardEl.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        cardEl.style.transform = '';
        setTimeout(() => { cardEl.style.transition = ''; }, 400);
      };

      cardMoveHandlers.set(cardEl, moveHandler);
      cardLeaveHandlers.set(cardEl, leaveHandler);

      cardEl.addEventListener('mousemove', moveHandler);
      cardEl.addEventListener('mouseleave', leaveHandler);
    });


    return () => {
      reveals.forEach(el => revealObserver.unobserve(el));
      document.querySelectorAll('.trust-num').forEach(el => counterObserver.unobserve(el));
      
      buttons.forEach(btn => {
        const btnEl = btn as HTMLElement;
        if (magnetMoveHandlers.has(btnEl)) {
          btnEl.removeEventListener('mousemove', magnetMoveHandlers.get(btnEl));
          btnEl.removeEventListener('mouseleave', magnetLeaveHandlers.get(btnEl));
        }
      });
      cards.forEach(card => {
        const cardEl = card as HTMLElement;
        if (cardMoveHandlers.has(cardEl)) {
          cardEl.removeEventListener('mousemove', cardMoveHandlers.get(cardEl));
          cardEl.removeEventListener('mouseleave', cardLeaveHandlers.get(cardEl));
        }
      });
    };
  }, [location.pathname]);
};
