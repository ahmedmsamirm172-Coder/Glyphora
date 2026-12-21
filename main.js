/**
 * Glyphora — Main JavaScript
 * Advanced animations: particle system, magnetic buttons, 3D card tilt,
 * cursor glow, counter animation, parallax, typewriter, bilingual switching.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // TRANSLATION DICTIONARY (English & Arabic)
  // ==========================================================================
  const translations = {
    en: {
      page_title: "Glyphora — Technology Company",
      page_desc: "Glyphora is an independent technology company with a global identity, growing division by division under one unified brand.",
      skip_link: "Skip to main content",
      nav_divisions: "Divisions",
      nav_about: "About",
      nav_showcase: "Showcase",
      nav_contact: "Contact",
      nav_menu: "Menu",
      hero_btn_divisions: "Explore Divisions",
      hero_btn_about: "About Glyphora",
      hero_stat_active: "Active Divisions",
      hero_stat_planned: "Divisions Planned",
      hero_stat_founded: "Founded",
      showcase_label: "What We Build",
      showcase_title: "One Brand. Many Divisions.",
      showcase_intro: "Each Glyphora division is an independent venture — launched one at a time with full focus, built under one unified global brand.",
      sc1_tag: "01 — About",
      sc1_badge: "Brand Identity",
      sc1_title: "What is Glyphora?",
      sc1_desc: "An independent global technology company engineered to scale deliberately — one division at a time, under a single unified brand.",
      sc1_cta: "Learn more",
      sc2_tag: "02 — Division",
      sc2_badge: "Design Division",
      sc2_title: "Glyphora Design",
      sc2_desc: "Logos, brand identities, social graphics, business cards — built with architectural clarity and zero compromise on quality.",
      sc2_cta: "Enter Division",
      sc3_tag: "03 — Strategy",
      sc3_badge: "Growth Model",
      sc3_title: "How We Grow",
      sc3_desc: "No rush. No bloat. Each division is fully focused before the next is launched — building real value instead of scattered promises.",
      sc3_cta: "See Divisions",
      divisions_label: "Company Structure",
      divisions_title: "Divisions",
      divisions_intro: "Glyphora builds section by section under a single unified brand. Each division is an autonomous venture focused on accessible, high-utility digital products.",
      card_design_badge: "Active Division",
      card_design_title: "Design",
      card_design_desc: "Logos, banners, social media graphics, business cards, stationery, and comprehensive brand identity kits.",
      card_design_cta: "Enter Division",
      card_data_badge: "Active Division",
      card_data_title: "Data & Setup",
      card_data_desc: "Ready-made USB drives with verified legal content and software installation & setup assistance.",
      card_data_cta: "Enter Division",
      card_upcoming_badge: "Coming Soon",
      card_upcoming_text: "Next division to be announced",
      card_upcoming_status: "In Development",
      about_label: "Honest Foundations",
      about_title: "About Glyphora",
      about_lead: "A new technology company with a global identity, engineered to scale deliberately from the ground up.",
      about_p1: "Glyphora was established with an uncompromising commitment to simplicity and transparency. Without external venture funding or corporate overhead, every division is constructed using lean, accessible tools and focused execution.",
      about_p2: "Rather than attempting to do everything at once, the company grows section by section. Each venture operates as a focused division under the single Glyphora brand, allowing quality and utility to lead every step.",
      about_p3: "The name Glyphora is an invented brand name. \"Glyph\" stems from the ancient Greek root for carving and represents modern digital symbols on screen. The \"-ora\" suffix gives it an established cadence. We make no false claims about an ancient heritage or imaginary milestones—just real work built in public.",
      about_p4_h: "Section by Section",
      about_p4_t: "Growth is measured by real progress, launching focused divisions one at a time.",
      about_p5_h: "Free & Lean Stack",
      about_p5_t: "Zero unnecessary overhead, no inflated subscriptions, and clear direct pricing.",
      contact_label: "Get in Touch",
      contact_title: "Direct Contact",
      contact_desc: "Have a question about our starting divisions, want to collaborate on design, or connect with the founder? Reach out directly.",
      contact_email_label: "Official Inquiries Email",
      contact_email_note: "[OPEN QUESTION: OFFICIAL EMAIL ADDRESS]",
      contact_meta: "All messages are routed straight to the founder. Responses are provided directly without intermediaries.",
      form_name_label: "Your Name",
      form_email_label: "Your Email",
      form_division_label: "Division of Interest",
      form_message_label: "Message",
      form_btn_submit: "Send Message",
      opt_general: "General Inquiry",
      opt_design: "Design (Active)",
      opt_data: "Data & Setup (Active)",
      opt_other: "Other / Future Divisions",
      footer_tagline: "An independent global technology company growing division by division.",
      footer_nav_h: "Navigation",
      footer_divisions_h: "Divisions",
      footer_div_design: "Design (Active)",
      footer_div_data: "Data & Setup (Active)",
      footer_channels_h: "Channels",
      footer_rights: "© 2026 Glyphora. All rights reserved.",
      footer_notice: "Notice: [BRACKETED LABELS] represent open questions awaiting founder confirmation."
    },
    ar: {
      page_title: "غليفورا — شركة تقنية عالمية",
      page_desc: "غليفورا شركة تقنية مستقلة ذات هوية عالمية، تنمو قسماً تلو الآخر تحت مظلة علامة تجارية واحدة.",
      skip_link: "روح للمحتوى الرئيسي",
      nav_divisions: "الأقسام",
      nav_about: "عن الشركة",
      nav_showcase: "نماذج الشغل",
      nav_contact: "كلمنا",
      nav_menu: "القائمة",
      hero_btn_divisions: "استكشف الأقسام",
      hero_btn_about: "عن غليفورا",
      hero_stat_active: "أقسام شغالة",
      hero_stat_planned: "أقسام جاية في الطريق",
      hero_stat_founded: "سنة التأسيس",
      showcase_label: "بنعمل إيه",
      showcase_title: "براند واحد. أقسام كتير.",
      showcase_intro: "كل قسم في غليفورا مشروع مستقل لوحده — بنطلعه واحد ورا التاني بتركيز كامل، تحت براند عالمي واحد.",
      sc1_tag: "01 — عن الشركة",
      sc1_badge: "هوية البراند",
      sc1_title: "إيه هي غليفورا؟",
      sc1_desc: "شركة تقنية عالمية مستقلة معمولة عشان تكبر خطوة بخطوة — قسم ورا قسم، تحت اسم وهوية واحدة.",
      sc1_cta: "اعرف أكتر",
      sc2_tag: "02 — القسم",
      sc2_badge: "قسم التصميم",
      sc2_title: "غليفورا للتصميم",
      sc2_desc: "لوجوهات، وهويات بصرية، وتصاميم سوشيال ميديا، وكروت شخصية — بدقة هندسية وجودة من غير أي تنازل.",
      sc2_cta: "ادخل القسم",
      sc3_tag: "03 — الخطة",
      sc3_badge: "طريقة النمو",
      sc3_title: "بنكبر إزاي",
      sc3_desc: "من غير استعجال ولا زحمة. كل قسم بياخد تركيزه كامل قبل ما نفتح اللي بعده — شغل حقيقي بدل وعود على الفاضي.",
      sc3_cta: "شوف الأقسام",
      divisions_label: "هيكل الشركة",
      divisions_title: "الأقسام",
      divisions_intro: "غليفورا بتبني شغلها قسم ورا قسم تحت براند واحد موحد. كل قسم شغال لوحده وبيركز على منتجات رقمية عملية وسهلة الاستخدام.",
      card_design_badge: "قسم شغال",
      card_design_title: "التصميم",
      card_design_desc: "لوجوهات، وبنرات، وتصاميم سوشيال ميديا، وكروت شخصية، ومطبوعات، وباقات هوية كاملة للبراند.",
      card_design_cta: "ادخل القسم",
      card_data_badge: "قسم شغال",
      card_data_title: "الداتا والتجهيز",
      card_data_desc: "فلاشات USB جاهزة بمحتوى قانوني موثق، وخدمات تسطيب وتظبيط البرامج على جهازك.",
      card_data_cta: "ادخل القسم",
      card_upcoming_badge: "قريباً",
      card_upcoming_text: "القسم الجاي هنعلن عنه قريب",
      card_upcoming_status: "تحت التجهيز",
      about_label: "أساس واضح وصريح",
      about_title: "عن غليفورا",
      about_lead: "شركة تقنية جديدة بهوية عالمية، متصممة عشان تكبر بهدوء ووضوح من الصفر.",
      about_p1: "غليفورا بدأت بالتزام كامل بالبساطة والشفافية. من غير تمويل خارجي ولا مصاريف شركات معقدة، كل قسم بيتبني بأدوات بسيطة ومتاحة وتنفيذ عملي متقن.",
      about_p2: "بدل ما نحاول نعمل كل حاجة في وقت واحد، الشركة بتكبر قسم ورا قسم. كل مشروع شغال كقسم مستقل تحت اسم غليفورا الواحد عشان الجودة تفضل في الأول.",
      about_p3: "اسم غليفورا (Glyphora) اسم مبتكر؛ كلمة \"Glyph\" جاية من الجذر اليوناني للنحت والرموز اللي بنشوفها على الشاشات، و\"-ora\" بتديه نغمة متزنة. ما بندّعيش تاريخ قديم ولا أرقام وهمية—بس شغل حقيقي بيتبني قدام الناس.",
      about_p4_h: "قسم ورا قسم",
      about_p4_t: "بنقيس نجاحنا بالشغل الفعلي، وإطلاق أقسام متخصصة واحد ورا التاني.",
      about_p5_h: "أدوات خفيفة ومباشرة",
      about_p5_t: "من غير هدر، ولا اشتراكات ملهاش لازمة، وبأسعار واضحة ومباشرة.",
      contact_label: "كلمنا",
      contact_title: "تواصل مباشر",
      contact_desc: "عندك سؤال عن الأقسام الحالية، أو حابب تبدأ شغل تصميم، أو تتواصل مع المؤسس؟ ابعتلنا على طول.",
      contact_email_label: "الإيميل الرسمي للاستفسارات",
      contact_email_note: "[سؤال مفتوح: الإيميل الرسمي للشركة]",
      contact_meta: "كل الرسائل بتوصل للمؤسس مباشرة، والرد بيكون مباشر من غير وسطاء.",
      form_name_label: "اسمك",
      form_email_label: "إيميلك",
      form_division_label: "القسم اللي محتاجه",
      form_message_label: "رسالتك",
      form_btn_submit: "ابعت الرسالة",
      opt_general: "استفسار عام",
      opt_design: "التصميم (نشط)",
      opt_data: "الداتا والتجهيز (نشط)",
      opt_other: "أقسام تانية / جاية",
      footer_tagline: "شركة تقنية عالمية مستقلة بتكبر قسم ورا قسم.",
      footer_nav_h: "التنقل",
      footer_divisions_h: "الأقسام",
      footer_div_design: "التصميم (نشط)",
      footer_div_data: "الداتا والتجهيز (نشط)",
      footer_channels_h: "القنوات",
      footer_rights: "© 2026 غليفورا. كل الحقوق محفوظة.",
      footer_notice: "ملحوظة: الكلام اللي بين [أقواس] لسه مستني تأكيد المؤسس النهائي."
    }
  };

  let currentLang = localStorage.getItem('glyphora_lang') || 'en';
  let typewriterTimeout = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // PARTICLE CANVAS SYSTEM
  // ==========================================================================
  const initParticles = () => {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrameId;
    let mouse = { x: null, y: null };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.maxOpacity = this.opacity;
        this.color = Math.random() > 0.7
          ? `rgba(99, 102, 241, ${this.opacity})`
          : `rgba(236, 72, 153, ${this.opacity * 0.4})`;
        this.baseColor = Math.random() > 0.7 ? 'primary' : 'secondary';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Mouse repulsion
        if (mouse.x !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            this.x += dx * force * 0.04;
            this.y += dy * force * 0.04;
          }
        }

        // Wrap around edges
        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = canvas.height + 10;
        if (this.y > canvas.height + 10) this.y = -10;
      }

      draw() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor === 'primary'
          ? (isLight ? `rgba(85, 88, 230, ${this.opacity * 0.7})` : `rgba(129, 140, 248, ${this.opacity})`)
          : (isLight ? `rgba(15, 23, 42, ${this.opacity * 0.25})` : `rgba(248, 250, 252, ${this.opacity * 0.35})`);
        ctx.fill();
      }
    }

    const createParticles = () => {
      particles = [];
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const connectParticles = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const alpha = (1 - dist / 100) * (isLight ? 0.12 : 0.22);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      connectParticles();
      animFrameId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animFrameId);
      resize();
      createParticles();
      animate();
    }, { passive: true });

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    canvas.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  };

  // ==========================================================================
  // CUSTOM CURSOR GLOW
  // ==========================================================================
  const initCursorGlow = () => {
    const glow = document.getElementById('cursor-glow');
    if (!glow || prefersReducedMotion) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  };

  // ==========================================================================
  // MAGNETIC BUTTON EFFECT
  // ==========================================================================
  const initMagneticButtons = () => {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.magnetic-btn:not(.theme-toggle-btn):not(.lang-switch-btn)').forEach(btn => {
      const handleMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 80;
        if (dist < maxDist) {
          const strength = (maxDist - dist) / maxDist;
          btn.style.transform = `translate(${dx * strength * 0.25}px, ${dy * strength * 0.25}px)`;
        }
      };
      const handleLeave = () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => { btn.style.transition = ''; }, 500);
      };
      document.addEventListener('mousemove', handleMove, { passive: true });
      btn.addEventListener('mouseleave', handleLeave);
    });
  };

  // ==========================================================================
  // 3D CARD TILT EFFECT
  // ==========================================================================
  const initCardTilt = () => {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.tilt-card').forEach(card => {
      let rafId;

      const handleMove = (e) => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) / (rect.width / 2);
          const dy = (e.clientY - cy) / (rect.height / 2);

          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${mouseX}px`);
          card.style.setProperty('--mouse-y', `${mouseY}px`);

          const maxTilt = 8;
          const rotX = -dy * maxTilt;
          const rotY = dx * maxTilt;
          card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
          card.style.transition = 'transform 0.1s linear';
        });
      };

      const handleLeave = () => {
        cancelAnimationFrame(rafId);
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s ease, box-shadow 0.3s ease';
        setTimeout(() => { card.style.transition = ''; }, 500);
      };

      card.addEventListener('mousemove', handleMove, { passive: true });
      card.addEventListener('mouseleave', handleLeave);
    });
  };

  // ==========================================================================
  // ANIMATED COUNTER
  // ==========================================================================
  const animateCounter = (el, target, duration = 1200) => {
    if (prefersReducedMotion) { el.textContent = target; return; }
    const startTime = performance.now();
    const start = 0;
    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  // ==========================================================================
  // TYPEWRITER SENTENCE ANIMATION
  // ==========================================================================
  const startTypewriter = (lang) => {
    if (typewriterTimeout) clearTimeout(typewriterTimeout);
    const typewriterElem = document.getElementById('typewriter-slogan');
    if (!typewriterElem) return;
    const textTarget = typewriterElem.querySelector('.typewriter-text');
    if (!textTarget) return;
    const fullText = lang === 'ar'
      ? (typewriterElem.getAttribute('data-text-ar') || '[شعارك]')
      : (typewriterElem.getAttribute('data-text-en') || '[YOUR SLOGAN]');
    textTarget.textContent = '';
    let charIndex = 0;
    const typingSpeed = prefersReducedMotion ? 0 : 65;
    const typeSentence = () => {
      if (charIndex < fullText.length) {
        textTarget.textContent += fullText.charAt(charIndex);
        charIndex++;
        typewriterTimeout = setTimeout(typeSentence, typingSpeed);
      }
    };
    if (prefersReducedMotion) {
      textTarget.textContent = fullText;
    } else {
      typewriterTimeout = setTimeout(typeSentence, 350);
    }
  };

  // ==========================================================================
  // LANGUAGE SWITCHING LOGIC
  // ==========================================================================
  const langToggle = document.getElementById('lang-toggle');
  const langEnOpt = langToggle?.querySelector('.lang-en');
  const langArOpt = langToggle?.querySelector('.lang-ar');

  const applyLanguage = (lang, triggerAnimation = false) => {
    currentLang = lang;
    localStorage.setItem('glyphora_lang', lang);
    const isRtl = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    if (langToggle) {
      if (triggerAnimation) {
        langToggle.classList.add('is-switching');
        setTimeout(() => langToggle.classList.remove('is-switching'), 380);
      }
      if (isRtl) {
        langToggle.classList.add('is-ar');
        langArOpt?.classList.add('active');
        langEnOpt?.classList.remove('active');
        langToggle.setAttribute('aria-label', 'التبديل إلى اللغة الإنجليزية');
      } else {
        langToggle.classList.remove('is-ar');
        langEnOpt?.classList.add('active');
        langArOpt?.classList.remove('active');
        langToggle.setAttribute('aria-label', 'Switch language to Arabic');
      }
    }

    const dictionary = translations[lang] || translations.en;
    if (dictionary.page_title) document.title = dictionary.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dictionary.page_desc) metaDesc.setAttribute('content', dictionary.page_desc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dictionary[key]) el.textContent = dictionary[key];
    });

    document.querySelectorAll('[data-placeholder-en]').forEach((input) => {
      const ph = input.getAttribute(`data-placeholder-${lang}`);
      if (ph) input.placeholder = ph;
    });

    startTypewriter(lang);
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'en' ? 'ar' : 'en';
      applyLanguage(nextLang, true);
    });
  }

  applyLanguage(currentLang, false);

  // ==========================================================================
  // READING / SCROLL PROGRESS BAR
  // ==========================================================================
  const progressBar = document.getElementById('scroll-progress');
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // ==========================================================================
  // HEADER SCROLL BEHAVIOR
  // ==========================================================================
  const header = document.getElementById('site-header');
  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ==========================================================================
  // SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');

            // Trigger counter animation on stat numbers
            const counter = entry.target.querySelector('[data-count]');
            if (counter && !counter.dataset.animated) {
              counter.dataset.animated = 'true';
              animateCounter(counter, parseInt(counter.dataset.count, 10));
            }

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el, index) => {
      if (el.classList.contains('division-card') || el.classList.contains('showcase-card')) {
        const staggerIndex = index % 4;
        el.style.transitionDelay = `${staggerIndex * 100}ms`;
      }
      revealObserver.observe(el);
    });

    // Also observe stat nums directly
    document.querySelectorAll('[data-count]').forEach(counterEl => {
      const parent = counterEl.closest('.reveal-on-scroll') || counterEl;
      const obs = new IntersectionObserver((entries, o) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !counterEl.dataset.animated) {
            counterEl.dataset.animated = 'true';
            animateCounter(counterEl, parseInt(counterEl.dataset.count, 10));
            o.unobserve(counterEl);
          }
        });
      }, { threshold: 0.5 });
      obs.observe(counterEl);
    });
  } else {
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // ==========================================================================
  // SCROLL-SPY NAVIGATION HIGHLIGHTING (IntersectionObserver)
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(section => navObserver.observe(section));
  }

  // ==========================================================================
  // MOBILE NAVIGATION TOGGLE
  // ==========================================================================
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (menuToggle && siteNav) {
    const closeMenu = () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      siteNav.classList.toggle('is-open');
    });
    siteNav.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('click', (e) => {
      if (siteNav.classList.contains('is-open') && !siteNav.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // ==========================================================================
  // CONTACT FORM HANDLING
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name')?.value.trim() || 'Visitor';
      const email = document.getElementById('sender-email')?.value.trim() || '';
      const division = document.getElementById('sender-division')?.value || 'General Inquiry';
      const message = document.getElementById('sender-message')?.value.trim() || '';
      const recipient = 'glyphora.conact@gmail.com';
      const subject = encodeURIComponent(`Glyphora Inquiry: ${division} (${name})`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nDivision: ${division}\n\nMessage:\n${message}\n`);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      formStatus.textContent = currentLang === 'ar'
        ? `بنفتحلك تطبيق الإيميل عشان تبعت رسالتك. لو ما فتحش، تقدر تبعتلنا مباشرة على ${recipient}.`
        : `Opening email composer to send your inquiry to ${recipient}. If your email app does not launch, please email ${recipient} directly.`;
      formStatus.className = 'form-status active notice';
    });
  }

  // ==========================================================================
  // HERO LOGO MARK — Interactive spin on click
  // ==========================================================================
  const heroMark = document.getElementById('hero-mark-wrapper');
  if (heroMark && !prefersReducedMotion) {
    heroMark.addEventListener('click', () => {
      const svg = heroMark.querySelector('.hero-logo-mark');
      if (!svg) return;
      svg.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1), filter 0.6s ease';
      svg.style.transform = 'scale(1.2) rotate(720deg)';
      svg.style.filter = 'drop-shadow(0 0 60px rgba(99,102,241,1))';
      setTimeout(() => {
        svg.style.transform = '';
        svg.style.filter = '';
        setTimeout(() => { svg.style.transition = ''; }, 700);
      }, 700);
    });
  }

  // ==========================================================================
  // PARALLAX ON SCROLL — hero orbs + floating card
  // ==========================================================================
  if (!prefersReducedMotion) {
    const orb1 = document.querySelector('.hero-orb-1');
    const orb2 = document.querySelector('.hero-orb-2');
    const floatingCard = document.querySelector('.hero-floating-card');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (orb1) orb1.style.transform = `translate(${scrollY * 0.08}px, ${scrollY * 0.12}px) scale(1)`;
      if (orb2) orb2.style.transform = `translate(${-scrollY * 0.06}px, ${-scrollY * 0.08}px)`;
      if (floatingCard) floatingCard.style.transform = `translateY(${scrollY * -0.1}px)`;
    }, { passive: true });
  }

  // ==========================================================================
  // CRIMSON CIRCLE EXPANSION / ENTRANCE TRANSITION
  // ==========================================================================
  const overlay = document.getElementById('page-transition-overlay');

  document.querySelectorAll('a[data-transition="design"], a[data-transition="data"]').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const href = link.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      const rect = link.getBoundingClientRect();
      const clickX = e.clientX || (rect.left + rect.width / 2);
      const clickY = e.clientY || (rect.top + rect.height / 2);
      const maxRadius = Math.ceil(Math.hypot(
        Math.max(clickX, window.innerWidth - clickX),
        Math.max(clickY, window.innerHeight - clickY)
      )) + 60;
      const transitionType = link.getAttribute('data-transition') || 'design';
      sessionStorage.setItem('glyphora_transition', JSON.stringify({
        direction: `enter-${transitionType}`,
        division: transitionType,
        startX: clickX,
        startY: clickY
      }));
      if (overlay) {
        overlay.style.setProperty('--origin-x', `${clickX}px`);
        overlay.style.setProperty('--origin-y', `${clickY}px`);
        overlay.style.setProperty('--target-radius', `${maxRadius}px`);
        overlay.classList.add('is-active');
        requestAnimationFrame(() => { overlay.classList.add('is-expanded'); });
        setTimeout(() => { window.location.href = href; }, 580);
      } else {
        window.location.href = href;
      }
    });
  });

  // Check if returning from Design or Data sub-site (reverse animation)
  const incomingTransition = sessionStorage.getItem('glyphora_transition');
  if (incomingTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      const data = JSON.parse(incomingTransition);
      if ((data.direction === 'exit-design' || data.direction === 'exit-data') && overlay) {
        const targetCardId = data.direction === 'exit-data' ? 'division-card-data' : 'division-card-design';
        const liveCard = document.getElementById(targetCardId) || document.querySelector('.division-card-live') || document.body;
        const rect = liveCard.getBoundingClientRect();
        const targetX = rect.left + rect.width / 2;
        const targetY = rect.top + rect.height / 2;
        const maxRadius = Math.ceil(Math.hypot(
          Math.max(targetX, window.innerWidth - targetX),
          Math.max(targetY, window.innerHeight - targetY)
        )) + 60;
        overlay.style.setProperty('--origin-x', `${targetX}px`);
        overlay.style.setProperty('--origin-y', `${targetY}px`);
        overlay.style.setProperty('--target-radius', `${maxRadius}px`);
        overlay.classList.add('is-active', 'is-expanded');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            overlay.classList.remove('is-expanded');
            setTimeout(() => {
              overlay.classList.remove('is-active');
              sessionStorage.removeItem('glyphora_transition');
            }, 600);
          });
        });
      }
    } catch (err) {
      sessionStorage.removeItem('glyphora_transition');
    }
  }

  // ==========================================================================
  // THEME SWITCHING ENGINE (Dark & Light Mode)
  // ==========================================================================
  const initThemeToggle = () => {
    const themeToggle = document.getElementById('theme-toggle');
    const getCurrentTheme = () => document.documentElement.getAttribute('data-theme') || 'dark';

    const applyTheme = (theme, triggerAnimation = false) => {
      document.documentElement.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('glyphora_theme', theme);
      } catch (e) {}

      if (themeToggle) {
        themeToggle.setAttribute(
          'aria-label',
          theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
        );
        themeToggle.setAttribute(
          'title',
          theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
        );

        if (triggerAnimation) {
          themeToggle.classList.add('is-switching');
          setTimeout(() => themeToggle.classList.remove('is-switching'), 360);
        }
      }
    };

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
      });
    }

    // Apply saved or system theme on init
    const initialTheme = getCurrentTheme();
    applyTheme(initialTheme, false);
  };

  // ==========================================================================
  // INITIALIZE ALL SYSTEMS
  // ==========================================================================
  initThemeToggle();
  initParticles();
  initCursorGlow();
  initMagneticButtons();
  initCardTilt();

});
