/* ==========================================================================
   INTERACTUP — INTERACTIVE LOGIC & MOTION SYSTEM (Vanilla JS, Zero Deps)
   ========================================================================== */

// InteractUp's public volunteering WhatsApp number from www.interactup.in (single source of truth).
const COMMUNITY_WHATSAPP_NUMBER = "918383848516";

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    initThemeToggle(prefersReducedMotion);
    initBrandLoader(prefersReducedMotion);
    initScrollEffects();
    initParallax(prefersReducedMotion);
    initMobileMenu();
    initNotifications(prefersReducedMotion);
    initScrollReveal(prefersReducedMotion);
    initCounters(prefersReducedMotion);
    initPathTabs();
    const modalController = initInitiativeModal(prefersReducedMotion);
    initExperienceTabs();
    initSpeakerBooth(prefersReducedMotion);
    initSpeechAnalyzer();
    initCircleQuiz(prefersReducedMotion);
    initStreakLadder(prefersReducedMotion);
    initCertificateVerifier();
    initMindNutrientsFlashcards();
    initConfidenceChallenge(prefersReducedMotion);
    initAnnouncements(prefersReducedMotion);
    initEventGallery(prefersReducedMotion, modalController);
    initCommitteeTenures();
    initCommitteeTilt(prefersReducedMotion);
    initFaqAccordion(prefersReducedMotion);
    initPreselectLinks();
    initJoinForm();
    initBackToTop();
    initScrollableTabBars(prefersReducedMotion);
    initMemberPortal(prefersReducedMotion);
});

/* --------------------------------------------------------------------------
   0. Light / Dark Theme Toggle (Light Default, localStorage Persisted)
   -------------------------------------------------------------------------- */
function initThemeToggle(prefersReducedMotion) {
    const root = document.documentElement;
    const buttons = [
        document.getElementById("theme-toggle"),
        document.getElementById("mobile-theme-toggle"),
        document.getElementById("portal-theme-toggle"),
        document.getElementById("dash-theme-toggle")
    ].filter(Boolean);
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const syncUI = (theme) => {
        const isDark = theme === "dark";
        root.setAttribute("data-theme", theme);
        if (metaTheme) {
            metaTheme.setAttribute("content", isDark ? "#0B1220" : "#0F172A");
        }
        buttons.forEach((btn) => {
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            const label = btn.querySelector(".theme-toggle-label");
            if (label) label.textContent = isDark ? "Light" : "Dark";
        });
    };

    const initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncUI(initialTheme);

    let animTimer = null;
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
            const next = current === "dark" ? "light" : "dark";

            if (!prefersReducedMotion) {
                root.classList.add("theme-animating");
                clearTimeout(animTimer);
                animTimer = setTimeout(() => root.classList.remove("theme-animating"), 320);
            }

            syncUI(next);
            try {
                localStorage.setItem("interactup-theme", next);
            } catch (_) {
                // Ignore storage restrictions
            }
        });
    });
}

/* --------------------------------------------------------------------------
   0b. Short Brand Loader (max 700ms, never blocking)
   -------------------------------------------------------------------------- */
function initBrandLoader(prefersReducedMotion) {
    const loader = document.getElementById("brand-loader");
    const bar = document.getElementById("brand-loader-bar");
    if (!loader) return;

    if (prefersReducedMotion) {
        loader.classList.add("is-done");
        loader.remove();
        return;
    }

    requestAnimationFrame(() => {
        if (bar) bar.style.width = "100%";
    });

    setTimeout(() => {
        loader.classList.add("is-done");
        setTimeout(() => loader.remove(), 260);
    }, 520);
}

/* --------------------------------------------------------------------------
   1. Scroll Progress Bar, Navbar Shrink, Back-to-Top Ring & Active Nav
   -------------------------------------------------------------------------- */
function initScrollEffects() {
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress-bar");
    const bttRing = document.getElementById("btt-ring-progress");
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
    const BTT_CIRC = 125.66;

    const trackedSections = navLinks
        .map((link) => {
            const id = link.getAttribute("href")?.slice(1);
            return id ? document.getElementById(id) : null;
        })
        .filter(Boolean);

    function updateOnScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

        if (progressBar) {
            progressBar.style.width = `${ratio * 100}%`;
        }
        if (bttRing) {
            bttRing.style.strokeDashoffset = String(BTT_CIRC * (1 - ratio));
        }
        if (header) {
            header.classList.toggle("is-scrolled", scrollTop > 40);
        }
    }

    if ("IntersectionObserver" in window && trackedSections.length) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        navLinks.forEach((link) => {
                            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );
        trackedSections.forEach((sec) => navObserver.observe(sec));
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
}

/* --------------------------------------------------------------------------
   1b. Hero Parallax-Lite (0.2-0.3x on scroll, transform only)
   -------------------------------------------------------------------------- */
function initParallax(prefersReducedMotion) {
    if (prefersReducedMotion) return;
    const els = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!els.length) return;

    let ticking = false;
    const update = () => {
        ticking = false;
        if (window.innerWidth < 960) return;
        const y = Math.min(window.scrollY, 650);
        els.forEach((el) => {
            const speed = Number(el.dataset.parallax || 0.25);
            el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
        });
    };

    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        },
        { passive: true }
    );
}

/* --------------------------------------------------------------------------
   2. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) return;

    const closeMenu = () => {
        toggleBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
    };

    toggleBtn.addEventListener("click", () => {
        const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!isOpen));
        mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
            closeMenu();
            toggleBtn.focus();
        }
    });
}

/* --------------------------------------------------------------------------
   3. Scroll Reveal Observer (With Grid Stagger)
   -------------------------------------------------------------------------- */
function initScrollReveal(prefersReducedMotion) {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    items.forEach((el) => {
        const parent = el.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter((c) => c.classList.contains("reveal"));
            const idx = siblings.indexOf(el);
            if (idx > 0) {
                el.style.setProperty("--reveal-delay", `${(idx % 4) * 70}ms`);
            }
        }
    });

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Animated Stat Counters (Run Once on Viewport Entry)
   -------------------------------------------------------------------------- */
function initCounters(prefersReducedMotion) {
    const counters = document.querySelectorAll(".stat-number[data-count]");
    if (!counters.length) return;

    const formatFinal = (el) => {
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || "";
        el.textContent = `${target.toLocaleString("en-US")}${suffix}`;
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        counters.forEach(formatFinal);
        return;
    }

    const animateCounter = (el) => {
        if (el.dataset.animated === "true") return;
        el.dataset.animated = "true";

        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 1100;
        const start = performance.now();

        const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);
            el.textContent = `${value.toLocaleString("en-US")}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                formatFinal(el);
            }
        };

        requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Choose Your Path — Sliding Indicator + Cross-Fade Tabs
   -------------------------------------------------------------------------- */
function initPathTabs() {
    const tablist = document.querySelector(".path-tablist");
    const indicator = document.getElementById("path-tab-indicator");
    const tabs = Array.from(document.querySelectorAll(".path-tab"));
    const panels = Array.from(document.querySelectorAll(".path-panel"));
    if (!tabs.length) return;

    const positionIndicator = (activeTab) => {
        if (!indicator || !tablist || !activeTab) return;
        indicator.style.width = `${activeTab.offsetWidth}px`;
        indicator.style.height = `${activeTab.offsetHeight}px`;
        indicator.style.transform = `translate3d(${activeTab.offsetLeft - 6}px, ${activeTab.offsetTop - 6}px, 0)`;
    };

    const activateTab = (tab) => {
        const targetId = tab.getAttribute("aria-controls");
        tabs.forEach((t) => {
            const selected = t === tab;
            t.classList.toggle("active", selected);
            t.setAttribute("aria-selected", String(selected));
            t.tabIndex = selected ? 0 : -1;
        });

        panels.forEach((panel) => {
            const isTarget = panel.id === targetId;
            panel.hidden = !isTarget;
            panel.classList.toggle("active", isTarget);
            panel.classList.remove("is-entering");
            if (isTarget) {
                void panel.offsetWidth;
                panel.classList.add("is-entering");
            }
        });

        positionIndicator(tab);
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => activateTab(tab));
        tab.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                const dir = event.key === "ArrowRight" ? 1 : -1;
                const next = tabs[(index + dir + tabs.length) % tabs.length];
                activateTab(next);
                next.focus();
            }
        });
    });

    const initialActive = tabs.find((t) => t.classList.contains("active")) || tabs[0];
    requestAnimationFrame(() => positionIndicator(initialActive));
    window.addEventListener("resize", () => {
        const current = tabs.find((t) => t.classList.contains("active")) || tabs[0];
        positionIndicator(current);
    });
}

/* --------------------------------------------------------------------------
   6. Initiatives Details Modal (Backdrop Fade + Scale 0.96 -> 1)
   -------------------------------------------------------------------------- */
const INITIATIVES_DATA = {
    "speaker-booth": {
        kicker: "Practice Format",
        title: "30-Second Speaker Booth & Fluency Chapters",
        what: "A structured impromptu and weekly public-speaking track where participants organize thoughts quickly and practice delivering clear arguments.",
        who: "Students and young professionals building composure, stage confidence, and fluent communication.",
        how: "Try the live 30-Second Speaker Booth in the Interactive Zone or submit the Join form with Fluency Chapters selected.",
        interestValue: "Fluency Chapters",
        audienceValue: "Student / Young Professional"
    },
    "fluency-chapters": {
        kicker: "Weekly Speaking Batches",
        title: "Fluency Chapters",
        what: "Recurring weekly speaking batches focused on conquering stage anxiety, vocal poise, and structured peer feedback across campuses.",
        who: "Students overcoming stage hesitation as well as regular speakers strengthening executive communication.",
        how: "Submit the Join form with Fluency Chapters selected to participate in an upcoming batch.",
        interestValue: "Fluency Chapters",
        audienceValue: "Student / Young Professional"
    },
    "connect-circle": {
        kicker: "Five Cities · Peer & Mental Wellness",
        title: "Connect Circle",
        what: "Offline peer and mental-wellness circles hosted in Bangalore, Delhi NCR, Mumbai, Pune, and Hyderabad for candid dialogue and community balance.",
        who: "Students, early builders, and young professionals seeking grounded peer support without transactional networking.",
        how: "Express interest via the Join form and choose Connect Circle for city chapter updates.",
        interestValue: "Connect Circle",
        audienceValue: "Community / Entrepreneur"
    },
    "mind-nutrients": {
        kicker: "Peer Hard-Skills Sessions",
        title: "Mind Nutrients",
        what: "Focused peer hard-skills sessions where community members teach, break down frameworks, and exchange practical capability.",
        who: "Students and emerging professionals who learn best through applied peer instruction and collaborative discussion.",
        how: "Select Mind Nutrients in the Join form to join an upcoming peer hard-skills session.",
        interestValue: "Mind Nutrients",
        audienceValue: "Student / Young Professional"
    },
    "inspire-talk": {
        kicker: "Industry Leader Sessions",
        title: "InspireTalk",
        what: "Candid interactive dialogues connecting campus students and community members with experienced industry leaders and mentors.",
        who: "Students, campus clubs, and professionals seeking grounded practitioner perspective and career guidance.",
        how: "Join community announcements or request an InspireTalk mentor session for your campus club.",
        interestValue: "InspireTalk",
        audienceValue: "Student / Young Professional"
    },
    "live-projects": {
        kicker: "Industry & Research Execution",
        title: "Live Projects (Audits & Market Research)",
        what: "Structured field and analytical engagements where student teams execute market research, stock audits, and mystery audits for partner organisations.",
        who: "College students building real-world portfolio credentials and brand partners seeking structured regional research.",
        how: "Select Live Projects & Research in the inquiry form to apply as a student or discuss a partner brief.",
        interestValue: "Live Projects & Research",
        audienceValue: "Company / Partner"
    },
    "startup-launchpad": {
        kicker: "Startup Ecosystem",
        title: "50K Sprint & Blueprint Syndicate",
        what: "50K Sprint supports student startup teams (top 2 teams receive Rs 50,000 each), alongside Blueprint Syndicate for early founders refining their venture roadmap.",
        who: "Student founders, product innovators, and corporate partners interested in campus innovation.",
        how: "Select Startup Ecosystem or Partnership in the Join form to engage with upcoming cohorts.",
        interestValue: "Startup Launchpad",
        audienceValue: "Community / Entrepreneur"
    },
    "debates-battles": {
        kicker: "Speaking Competitions",
        title: "Debate Fury, JAM 3.0, Mock Press 3.0 & Battle of Nations",
        what: "Flagship competitive formats including Debate Fury, Just-A-Minute 3.0, Mock Press 3.0, and Battle of Nations testing rapid logic, press defense, and diplomatic persuasion.",
        who: "Campus speakers, debaters, and institutional delegations stepping up for national recognition.",
        how: "Select Debates & Speaking Competitions in the inquiry form or establish a campus club to host qualifying rounds.",
        interestValue: "Debates & Battles",
        audienceValue: "Student / Young Professional"
    },
    "theatre-group": {
        kicker: "Expression & Presence",
        title: "Theatre Group",
        what: "Focused performance and stage-presence exercises helping learners strengthen voice projection, expressive confidence, and audience connection.",
        who: "Students developing comfort, body language, and expressive delivery on stage.",
        how: "Choose Workhops / Practice Groups via the Join form to express interest in Theatre Group.",
        interestValue: "Workshops & Meetups",
        audienceValue: "Student / Young Professional"
    },
    "linkedin-booster": {
        kicker: "Professional Readiness",
        title: "LinkedIn Booster Group",
        what: "Peer accountability and professional positioning group focused on clear personal branding, portfolio clarity, and LinkedIn-verifiable credentials.",
        who: "Students and early-career graduates preparing for internships, placements, and professional outreach.",
        how: "Select LinkedIn Booster Group or Fluency Chapters in the Join form to participate.",
        interestValue: "Workshops & Meetups",
        audienceValue: "Student / Young Professional"
    },
    "workshops-meetups": {
        kicker: "New Delhi Campus Immersion",
        title: "University Immersion Program, New Delhi",
        what: "Multi-day student immersion in New Delhi featuring market challenges, collaborative workshops, and live pitch arenas.",
        who: "Colleges and student delegations seeking structured national exposure and practical corporate-style challenges.",
        how: "Select College / Institution and Start a Campus Club or University Immersion Program in the inquiry form.",
        interestValue: "University Immersion Program",
        audienceValue: "College / Institution"
    },
    "interactup-professionals": {
        kicker: "Mentors & Industry",
        title: "InteractUp Professionals",
        what: "The professionals-led wing bringing experienced practitioners into InspireTalk dialogues, live project guidance, and judging panels.",
        who: "Working professionals looking to mentor campus speakers, judge pitch arenas, or guide student audit teams.",
        how: "Select Company / Partner or Partnership / Collaboration in the Join form to connect with our team.",
        interestValue: "InspireTalk",
        audienceValue: "Company / Partner"
    },
    "interactup-social": {
        kicker: "Civic Outreach",
        title: "InteractUp Social",
        what: "Youth-led social responsibility and community outreach efforts connecting campus leadership with real civic engagement.",
        who: "Students and campus chapters committed to pairing personal growth with purposeful social contribution.",
        how: "Indicate interest in InteractUp Social through the Join form below.",
        interestValue: "Workshops & Meetups",
        audienceValue: "Student / Young Professional"
    },
    "interactup-international": {
        kicker: "Global Dialogue",
        title: "InteractUp International",
        what: "Cross-border youth dialogue and virtual international editions such as the November 2026 International Youth Summit.",
        who: "Student delegates, speakers, and debaters seeking international perspective and cross-cultural exchange.",
        how: "Join community announcements or contact your campus chapter for upcoming virtual delegation slots.",
        interestValue: "Debates & Battles",
        audienceValue: "Student / Young Professional"
    },
    "startup-group": {
        kicker: "Founders",
        title: "Start-Up Group",
        what: "Peer startup community connecting campus builders alongside 50K Sprint and Blueprint Syndicate.",
        who: "Aspiring student founders, early-stage product builders, and entrepreneurial teams across campuses.",
        how: "Select Community / Entrepreneur and Startup Launchpad in the Join form.",
        interestValue: "Startup Launchpad",
        audienceValue: "Community / Entrepreneur"
    },
    "core-student-community": {
        kicker: "Campus Base",
        title: "Core Student Community",
        what: "The foundational community connecting 6,000+ members across 45+ campus chapters in free speaking, leadership, and career programs.",
        who: "College students and young learners taking their first step into public speaking and structured peer learning.",
        how: "Use Join Free in the form below to plug into your nearest campus or online cohort.",
        interestValue: "Fluency Chapters",
        audienceValue: "Student / Young Professional"
    }
};

const GALLERY_DATA = {
    "speaker-booth": {
        kicker: "Gallery · Speaking",
        title: "30-Second Speaker Booth",
        lead: "Impromptu speaking practice inside a supportive, professionals-guided room.",
        bullets: [
            "Draw a fresh topic and organize your opening point under a 30-second countdown.",
            "Build rapid structuring clarity without relying on memorized scripts.",
            "Strengthen mic composure alongside encouraging campus peers."
        ],
        interestValue: "Fluency Chapters",
        audienceValue: "Student / Young Professional"
    },
    "debates-battles": {
        kicker: "Gallery · Competitions",
        title: "Debate Fury, JAM 3.0 & Battle of Nations",
        lead: "Structured competitive speaking formats and rapid-defense arenas.",
        bullets: [
            "Present persuasive arguments calmly across Debate Fury, Just-A-Minute 3.0, and Mock Press 3.0.",
            "Engage in diplomatic policy simulation in formats like Battle of Nations and BRICS 2026.",
            "Earn campus and national recognition through structured judging rubrics."
        ],
        interestValue: "Debates & Battles",
        audienceValue: "Student / Young Professional"
    },
    "fluency-chapters": {
        kicker: "Gallery · Speaking",
        title: "Fluency Chapters & Streak System",
        lead: "Guided recurring cohorts leading toward Bronze–Silver–Gold streak certificates.",
        bullets: [
            "Build reliable weekly speaking habits with constructive mentor feedback.",
            "Track verified progress across Bronze, Silver, and Gold certificate milestones.",
            "Carry validated communication readiness into campus placements and internships."
        ],
        interestValue: "Fluency Chapters",
        audienceValue: "Student / Young Professional"
    },
    "skill-workshops": {
        kicker: "Gallery · Hard Skills & Mentors",
        title: "InspireTalk & Live Projects",
        lead: "Industry leader sessions paired with market research, stock audits, and mystery audits.",
        bullets: [
            "Learn practical career decision-making directly during InspireTalk leader dialogues.",
            "Execute structured market research, stock audits, and mystery audits on Live Projects.",
            "Bridge classroom theory with verified corporate execution experience."
        ],
        interestValue: "Live Projects & Research",
        audienceValue: "College / Institution"
    },
    "connect-circle": {
        kicker: "Gallery · Community",
        title: "Connect Circle (5 Cities)",
        lead: "Peer and mental-wellness circles across Bangalore, Delhi NCR, Mumbai, Pune, and Hyderabad.",
        bullets: [
            "Meet supportive peers across campuses and early-career tracks in five major cities.",
            "Join honest peer and mental-wellness conversations without rigid card-swapping.",
            "Free community spaces sustained by professionals-led moderation."
        ],
        interestValue: "Connect Circle",
        audienceValue: "Student / Young Professional"
    },
    "mind-nutrients": {
        kicker: "Gallery · Community",
        title: "Mind Nutrients",
        lead: "Peer hard-skills sessions built on collaborative teaching and practical clarity.",
        bullets: [
            "Exchange practical hard skills, analytical frameworks, and peer coaching.",
            "Develop structured thinking by teaching core concepts concisely to peers.",
            "Pair seamlessly with Theatre Group stage presence and LinkedIn Booster readiness."
        ],
        interestValue: "Mind Nutrients",
        audienceValue: "Student / Young Professional"
    },
    "leader-talks": {
        kicker: "Gallery · Startup Ecosystem",
        title: "50K Sprint & Blueprint Syndicate",
        lead: "Founder cohorts and innovation sprints backed by structured pitch arenas.",
        bullets: [
            "Student startup teams compete in 50K Sprint, where the top 2 teams receive Rs 50,000 each.",
            "Early founders refine business models inside Blueprint Syndicate peer rooms.",
            "Hands-on feedback alongside corporate and startup committee mentors."
        ],
        interestValue: "Startup Launchpad",
        audienceValue: "Community / Entrepreneur"
    },
    "university-immersion": {
        kicker: "Gallery · Campus Immersion",
        title: "University Immersion Program, New Delhi",
        lead: "Multi-day student immersion in New Delhi with market challenges and pitch arenas.",
        bullets: [
            "Hosted in New Delhi to bring multi-day market challenges and pitch arenas to student delegates.",
            "Integrates R&D workshops, live presentation rounds, and national committee interaction.",
            "Connects partner campuses with thousands of members across campuses nationwide."
        ],
        interestValue: "University Immersion Program",
        audienceValue: "College / Institution"
    }
};

function initInitiativeModal(prefersReducedMotion) {
    const modal = document.getElementById("initiative-modal");
    if (!modal) return null;

    const kickerEl = document.getElementById("modal-kicker");
    const titleEl = document.getElementById("modal-title");
    const initiativeBody = document.getElementById("modal-initiative-body");
    const lightboxBody = document.getElementById("modal-lightbox-body");
    const illustrationEl = document.getElementById("modal-illustration");
    const lightboxLeadEl = document.getElementById("modal-lightbox-lead");
    const bulletsEl = document.getElementById("modal-bullets");
    const whatEl = document.getElementById("modal-what");
    const whoEl = document.getElementById("modal-who");
    const howEl = document.getElementById("modal-how");
    const joinBtn = document.getElementById("modal-join-btn");
    const closeBtn = document.getElementById("modal-close-btn");
    const secondaryClose = document.getElementById("modal-secondary-close");

    let lastTrigger = null;

    const closeModal = () => {
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
        const finish = () => {
            modal.hidden = true;
            if (lastTrigger && typeof lastTrigger.focus === "function") {
                lastTrigger.focus();
            }
        };
        if (prefersReducedMotion) {
            finish();
        } else {
            setTimeout(finish, 220);
        }
    };

    const showDialog = () => {
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        requestAnimationFrame(() => modal.classList.add("is-open"));
        closeBtn.focus();
    };

    const openModal = (key, trigger) => {
        const data = INITIATIVES_DATA[key];
        if (!data) return;
        lastTrigger = trigger;

        if (initiativeBody) initiativeBody.hidden = false;
        if (lightboxBody) lightboxBody.hidden = true;

        kickerEl.textContent = data.kicker;
        titleEl.textContent = data.title;
        whatEl.textContent = data.what;
        whoEl.textContent = data.who;
        howEl.textContent = data.how;

        joinBtn.dataset.preselectAudience = data.audienceValue;
        joinBtn.dataset.preselectInterest = data.interestValue;
        showDialog();
    };

    const openLightbox = (key, trigger) => {
        const data = GALLERY_DATA[key];
        if (!data) return;
        lastTrigger = trigger;

        if (initiativeBody) initiativeBody.hidden = true;
        if (lightboxBody) lightboxBody.hidden = false;

        kickerEl.textContent = data.kicker;
        titleEl.textContent = data.title;
        if (lightboxLeadEl) lightboxLeadEl.textContent = data.lead;

        if (illustrationEl) {
            illustrationEl.className = "modal-lightbox-scene";
            const sourceScene = trigger?.querySelector(".gallery-scene");
            if (sourceScene) {
                sourceScene.classList.forEach((cls) => {
                    if (cls.startsWith("tile-scene-")) {
                        illustrationEl.classList.add(cls);
                    }
                });
                illustrationEl.innerHTML = sourceScene.innerHTML;
            } else {
                illustrationEl.innerHTML = "";
            }
        }

        if (bulletsEl) {
            bulletsEl.innerHTML = "";
            data.bullets.forEach((text) => {
                const li = document.createElement("li");
                li.textContent = text;
                bulletsEl.appendChild(li);
            });
        }

        joinBtn.dataset.preselectAudience = data.audienceValue;
        joinBtn.dataset.preselectInterest = data.interestValue;
        showDialog();
    };

    document.querySelectorAll("[data-initiative]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal(btn.dataset.initiative, btn);
        });
    });

    joinBtn.addEventListener("click", (event) => {
        event.preventDefault();
        const audience = joinBtn.dataset.preselectAudience || "";
        const interest = joinBtn.dataset.preselectInterest || "";
        modal.classList.remove("is-open");
        modal.hidden = true;
        document.body.style.overflow = "";
        preselectJoinForm(audience, interest);
    });

    closeBtn.addEventListener("click", closeModal);
    secondaryClose.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });

    return { openModal, openLightbox, closeModal };
}

/* --------------------------------------------------------------------------
   7. 30-Second Speaker Booth (Cyan SVG Ring + WebAudio Analyser + Diagnostic)
   -------------------------------------------------------------------------- */
const SPEAKER_TOPICS = [
    "Why starting before you feel ready changes everything.",
    "One skill every college student should practice outside textbooks.",
    "How a supportive peer circle helps you overcome fear faster than solo effort.",
    "If you had to pitch a 100% free community initiative to your campus, what would you say?",
    "The difference between networking to collect contacts and connecting to help.",
    "A moment you felt nervous before speaking — and what got you through it.",
    "Should every university include weekly impromptu speaking labs? Why or why not?",
    "What makes an MVP worth building even when resources are tight?",
    "One habit that keeps students grounded under academic and career pressure.",
    "How do you explain a complex idea in 30 seconds without jargon?",
    "Leadership without a formal title: what does it look like in practice?",
    "Why listening is the most underrated public-speaking superpower.",
    "Describe a problem in your city or campus that a small peer team could tackle."
];

function initSpeakerBooth() {
    const startBtn = document.getElementById("booth-start-btn");
    const shuffleBtn = document.getElementById("booth-shuffle-btn");
    const stopBtn = document.getElementById("booth-stop-btn");
    const retryBtn = document.getElementById("booth-retry-btn");
    const topicBox = document.getElementById("booth-topic-box");
    const topicText = document.getElementById("booth-topic-text");
    const timerValue = document.getElementById("booth-timer-value");
    const ringProgress = document.getElementById("booth-ring-progress");
    const waveform = document.getElementById("booth-waveform");
    const waveBars = waveform ? Array.from(waveform.querySelectorAll("span")) : [];
    const waveLabel = document.getElementById("booth-wave-label");
    const statusMsg = document.getElementById("booth-status-msg");
    const micToggle = document.getElementById("booth-mic-toggle");

    const emptyBox = document.getElementById("booth-diagnostic-empty");
    const resultBox = document.getElementById("booth-diagnostic-result");
    const diagTime = document.getElementById("diag-time");
    const diagPace = document.getElementById("diag-pace");
    const diagTimeBar = document.getElementById("diag-time-bar");
    const diagPaceBar = document.getElementById("diag-pace-bar");
    const diagFeedback = document.getElementById("diag-feedback");
    const diagTranscript = document.getElementById("diag-transcript");

    if (!startBtn) return;

    const DURATION = 30;
    const RING_CIRC = 276.46;
    let remaining = DURATION;
    let timerId = null;
    let isRunning = false;
    let lastTopicIndex = -1;
    let recognition = null;
    let transcriptBuffer = "";
    let micActive = false;

    // WebAudio Analyser state
    let micStream = null;
    let audioCtx = null;
    let analyserRaf = null;

    const updateRing = (secsLeft) => {
        if (!ringProgress) return;
        const elapsedFraction = (DURATION - secsLeft) / DURATION;
        ringProgress.style.strokeDashoffset = String(RING_CIRC * elapsedFraction);
    };

    const pickTopic = () => {
        let nextIndex = Math.floor(Math.random() * SPEAKER_TOPICS.length);
        if (nextIndex === lastTopicIndex) {
            nextIndex = (nextIndex + 1) % SPEAKER_TOPICS.length;
        }
        lastTopicIndex = nextIndex;
        topicText.textContent = SPEAKER_TOPICS[nextIndex];
        if (topicBox) {
            topicBox.classList.remove("is-flipping");
            void topicBox.offsetWidth;
            topicBox.classList.add("is-flipping");
        }
    };

    const stopAudioAnalyser = () => {
        if (analyserRaf) {
            cancelAnimationFrame(analyserRaf);
            analyserRaf = null;
        }
        if (micStream) {
            micStream.getTracks().forEach((t) => t.stop());
            micStream = null;
        }
        if (audioCtx) {
            audioCtx.close().catch(() => {});
            audioCtx = null;
        }
        waveform?.classList.remove("is-live-mic");
        waveBars.forEach((bar) => {
            bar.style.height = "";
        });
    };

    const stopSpeechRecognition = () => {
        if (recognition) {
            try {
                recognition.stop();
            } catch (_) {
                // Ignore if already stopped
            }
            recognition = null;
        }
    };

    const startMicAndSpeech = async () => {
        transcriptBuffer = "";
        micActive = false;

        if (!micToggle.checked) {
            if (waveLabel) waveLabel.textContent = "Waveform: Simulated";
            statusMsg.textContent = "Timer running with simulated waveform. Speak aloud until the cyan ring completes.";
            return;
        }

        // 1. Live WebAudio AnalyserNode for real mic bar motion
        if (navigator.mediaDevices?.getUserMedia) {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) {
                    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    audioCtx = new AudioCtx();
                    const source = audioCtx.createMediaStreamSource(micStream);
                    const analyser = audioCtx.createAnalyser();
                    analyser.fftSize = 64;
                    source.connect(analyser);

                    const bins = new Uint8Array(analyser.frequencyBinCount);
                    waveform?.classList.add("is-live-mic");
                    if (waveLabel) waveLabel.textContent = "Waveform: Live Mic Audio";
                    micActive = true;

                    const drawFrame = () => {
                        if (!isRunning) return;
                        analyser.getByteFrequencyData(bins);
                        waveBars.forEach((bar, i) => {
                            const val = bins[i % bins.length] || 0;
                            const pct = Math.max(16, Math.min(96, Math.round((val / 255) * 100)));
                            bar.style.height = `${pct}%`;
                        });
                        analyserRaf = requestAnimationFrame(drawFrame);
                    };
                    drawFrame();
                }
            } catch (_) {
                if (waveLabel) waveLabel.textContent = "Waveform: Simulated (Mic unavailable)";
                statusMsg.textContent = "Microphone unavailable or permission declined — running with simulated waveform.";
            }
        } else if (waveLabel) {
            waveLabel.textContent = "Waveform: Simulated";
        }

        // 2. Optional Web Speech API word counter
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            try {
                recognition = new SpeechRecognition();
                recognition.continuous = true;
                recognition.interimResults = true;
                recognition.lang = "en-IN";
                recognition.onstart = () => {
                    micActive = true;
                    statusMsg.textContent = "Live mic active — speak naturally on your prompt.";
                };
                recognition.onresult = (event) => {
                    let combined = "";
                    for (let i = 0; i < event.results.length; i += 1) {
                        combined += `${event.results[i][0].transcript} `;
                    }
                    transcriptBuffer = combined.trim();
                };
                recognition.onerror = () => {
                    // Graceful fallback keeps timer + diagnostic running
                };
                recognition.start();
            } catch (_) {
                // Ignore if speech API cannot start
            }
        }
    };

    const finishChallenge = () => {
        if (!isRunning) return;
        isRunning = false;
        clearInterval(timerId);
        timerId = null;
        stopSpeechRecognition();
        stopAudioAnalyser();

        waveform?.classList.remove("is-active");
        startBtn.hidden = false;
        shuffleBtn.hidden = false;
        stopBtn.hidden = true;

        const timeSpoken = Math.max(1, DURATION - remaining);
        const timePct = Math.round((timeSpoken / DURATION) * 100);
        diagTime.textContent = `${timeSpoken}s / ${DURATION}s`;

        const words = transcriptBuffer ? transcriptBuffer.split(/\s+/).filter(Boolean).length : 0;
        let pacePct = Math.min(100, Math.max(25, timePct));
        if (micActive && words > 0) {
            const wpm = Math.round((words / timeSpoken) * 60);
            let paceNote = "steady conversational pace";
            if (wpm < 95) paceNote = "calm, deliberate pace";
            else if (wpm > 155) paceNote = "energetic, fast pace";
            diagPace.textContent = `~${wpm} WPM (${paceNote})`;
            pacePct = Math.min(100, Math.max(20, Math.round((wpm / 160) * 100)));
            diagTranscript.textContent = `Captured words (${words}): "${transcriptBuffer}"`;
            diagTranscript.hidden = false;
        } else {
            diagPace.textContent = micToggle.checked ? "No speech captured (self-paced)" : "Self-paced (mic off)";
            diagTranscript.hidden = true;
        }

        if (timeSpoken >= 24) {
            diagFeedback.textContent =
                "Strong follow-through! Holding the stage for the full round builds composure fast. Try a weekly Fluency Chapter batch to get live peer feedback on structure and delivery.";
        } else if (timeSpoken >= 12) {
            diagFeedback.textContent =
                "Solid start! You stayed with the prompt and kept your momentum going. Next round, aim for one clear opening point, one example, and a short closing line.";
        } else {
            diagFeedback.textContent =
                "Great first step — starting is always the hardest part. Take a deep breath, pick another prompt, and focus on sharing just one honest thought for 20+ seconds.";
        }

        emptyBox.hidden = true;
        resultBox.hidden = false;
        if (diagTimeBar) diagTimeBar.style.width = "0%";
        if (diagPaceBar) diagPaceBar.style.width = "0%";
        requestAnimationFrame(() => {
            if (diagTimeBar) diagTimeBar.style.width = `${timePct}%`;
            if (diagPaceBar) diagPaceBar.style.width = `${pacePct}%`;
        });

        statusMsg.textContent = "Practice Diagnostic ready below. Try another topic or join Fluency Chapters.";
    };

    const startChallenge = () => {
        if (isRunning) return;
        pickTopic();
        remaining = DURATION;
        timerValue.textContent = String(remaining);
        updateRing(remaining);
        isRunning = true;

        emptyBox.hidden = false;
        resultBox.hidden = true;
        waveform?.classList.add("is-active");
        startBtn.hidden = true;
        shuffleBtn.hidden = true;
        stopBtn.hidden = false;

        startMicAndSpeech();

        timerId = setInterval(() => {
            remaining -= 1;
            timerValue.textContent = String(Math.max(0, remaining));
            updateRing(Math.max(0, remaining));
            if (remaining <= 0) {
                finishChallenge();
            }
        }, 1000);
    };

    startBtn.addEventListener("click", startChallenge);
    shuffleBtn.addEventListener("click", () => {
        pickTopic();
        statusMsg.textContent = "Fresh topic loaded. Press Start Challenge whenever you are ready.";
    });
    stopBtn.addEventListener("click", finishChallenge);
    retryBtn.addEventListener("click", startChallenge);
}

/* --------------------------------------------------------------------------
   8. Find Your Circle — 3-Question Quiz + Lightweight Confetti Burst
   -------------------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
    {
        question: "1. What is your primary goal with InteractUp right now?",
        options: [
            { label: "Conquer stage anxiety and speak smoothly on the spot", value: "speaking" },
            { label: "Sharpen structured arguments, case thinking, and debate skills", value: "cases" },
            { label: "Find authentic peers, mental wellness balance, and city meetups", value: "wellness" },
            { label: "Validate an MVP, practice pitching, or meet co-builders", value: "startup" }
        ]
    },
    {
        question: "2. How comfortable are you speaking in front of a group today?",
        options: [
            { label: "Just starting out — I want a safe, beginner-friendly step", value: "starter" },
            { label: "Comfortable in small groups of 6–7 peers", value: "small" },
            { label: "Ready for live discussions, debates, and feedback", value: "stage" }
        ]
    },
    {
        question: "3. Which session format sounds most energising to you?",
        options: [
            { label: "Weekly structured speaking batches with peers", value: "batches" },
            { label: "Small peer-teaching circles where everyone shares an idea", value: "teaching" },
            { label: "In-person mixers, workshops, or founder feedback sprints", value: "mixers" },
            { label: "Fast 30-second prompts or competitive debates", value: "fast" }
        ]
    }
];

const QUIZ_RECOMMENDATIONS = {
    "fluency-chapters": {
        title: "Fluency Chapters",
        desc: "Weekly speaking batches built specifically to crush stage anxiety alongside supportive peers and earn consistent Certificate Streaks.",
        meta: "Best for building steady weekly speaking confidence · 100% Free",
        interest: "Fluency Chapters",
        audience: "Student / Young Professional"
    },
    "speaker-booth": {
        title: "30-Second Speaker Booth",
        desc: "Quick, high-focus impromptu rounds that train you to organize a thought in seconds without overthinking.",
        meta: "Best for rapid impromptu expression · 100% Free",
        interest: "30-Second Speaker Booth",
        audience: "Student / Young Professional"
    },
    "mind-nutrients": {
        title: "Mind Nutrients",
        desc: "Peer hard-skills sessions where members exchange frameworks, technical fluency, and structured explanations.",
        meta: "Best for peer hard-skills practice · 100% Free",
        interest: "Mind Nutrients",
        audience: "Student / Young Professional"
    },
    "connect-circle": {
        title: "Connect Circle",
        desc: "Peer and mental-wellness circles active across Bangalore, Delhi NCR, Mumbai, Pune, and Hyderabad.",
        meta: "Best for peer support & city circles · 100% Free",
        interest: "Connect Circle",
        audience: "Community / Entrepreneur"
    },
    "startup-launchpad": {
        title: "50K Sprint & Blueprint Syndicate",
        desc: "Dedicated innovation sprints (top 2 teams receive Rs 50,000 each) and Blueprint Syndicate founder sessions.",
        meta: "Best for student founders & innovators · 100% Free",
        interest: "Startup Launchpad",
        audience: "Community / Entrepreneur"
    },
    "debates-battles": {
        title: "Debate Fury, JAM 3.0 & Mock Press 3.0",
        desc: "Competitive speaking arenas alongside Battle of Nations to sharpen rebuttal and press poise under time pressure.",
        meta: "Best for persuasion & speaking competitions · 100% Free",
        interest: "Debates & Battles",
        audience: "Student / Young Professional"
    }
};

function triggerConfetti(confettiEl, prefersReducedMotion) {
    if (prefersReducedMotion || !confettiEl) return;
    const colors = ["#1D4ED8", "#0F172A", "#2563EB", "#64748B"];
    confettiEl.innerHTML = "";
    for (let i = 0; i < 18; i += 1) {
        const p = document.createElement("span");
        p.className = "confetti-piece";
        const angle = (Math.PI * 2 * i) / 18;
        const dist = 70 + Math.random() * 90;
        p.style.backgroundColor = colors[i % colors.length];
        p.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
        p.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist - 20)}px`);
        p.style.setProperty("--rot", `${Math.round(Math.random() * 360)}deg`);
        confettiEl.appendChild(p);
    }
    setTimeout(() => {
        confettiEl.innerHTML = "";
    }, 900);
}

function initCircleQuiz(prefersReducedMotion) {
    const stepLabel = document.getElementById("quiz-step-label");
    const barFill = document.getElementById("quiz-bar-fill");
    const questionEl = document.getElementById("quiz-question");
    const optionsEl = document.getElementById("quiz-options");
    const backBtn = document.getElementById("quiz-back-btn");
    const resetBtn = document.getElementById("quiz-reset-btn");
    const quizBody = document.getElementById("quiz-body");
    const quizResult = document.getElementById("quiz-result");
    const resultTitle = document.getElementById("quiz-result-title");
    const resultDesc = document.getElementById("quiz-result-desc");
    const resultMeta = document.getElementById("quiz-result-meta");
    const joinCta = document.getElementById("quiz-join-cta");
    const retakeBtn = document.getElementById("quiz-retake-btn");
    const confettiEl = document.getElementById("quiz-confetti");

    if (!optionsEl) return;

    let step = 0;
    const answers = [];

    const fireConfetti = () => triggerConfetti(confettiEl, prefersReducedMotion);

    const resolveRecommendation = () => {
        const [goal, comfort, format] = answers;
        if (goal === "startup") return QUIZ_RECOMMENDATIONS["startup-launchpad"];
        if (goal === "wellness" || format === "mixers") return QUIZ_RECOMMENDATIONS["connect-circle"];
        if (goal === "cases" || format === "fast") {
            return comfort === "starter" ? QUIZ_RECOMMENDATIONS["speaker-booth"] : QUIZ_RECOMMENDATIONS["debates-battles"];
        }
        if (comfort === "small" || format === "teaching") return QUIZ_RECOMMENDATIONS["mind-nutrients"];
        return QUIZ_RECOMMENDATIONS["fluency-chapters"];
    };

    const renderStep = () => {
        if (step >= QUIZ_QUESTIONS.length) {
            const rec = resolveRecommendation();
            quizBody.hidden = true;
            quizResult.hidden = false;
            quizResult.classList.remove("is-revealed");
            void quizResult.offsetWidth;
            quizResult.classList.add("is-revealed");

            stepLabel.textContent = "Match Complete";
            barFill.style.width = "100%";

            resultTitle.textContent = rec.title;
            resultDesc.textContent = rec.desc;
            resultMeta.textContent = rec.meta;
            joinCta.textContent = `Join ${rec.title}`;
            joinCta.dataset.preselectAudience = rec.audience;
            joinCta.dataset.preselectInterest = rec.interest;

            fireConfetti();
            return;
        }

        quizBody.hidden = false;
        quizResult.hidden = true;
        quizBody.classList.remove("is-sliding");
        void quizBody.offsetWidth;
        quizBody.classList.add("is-sliding");

        const current = QUIZ_QUESTIONS[step];
        stepLabel.textContent = `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`;
        barFill.style.width = `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%`;
        questionEl.textContent = current.question;
        backBtn.hidden = step === 0;

        optionsEl.innerHTML = "";
        current.options.forEach((opt) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "quiz-option-btn";
            btn.textContent = opt.label;
            btn.addEventListener("click", () => {
                answers[step] = opt.value;
                step += 1;
                renderStep();
            });
            optionsEl.appendChild(btn);
        });
    };

    backBtn.addEventListener("click", () => {
        if (step > 0) {
            step -= 1;
            renderStep();
        }
    });

    const resetQuiz = () => {
        step = 0;
        answers.length = 0;
        if (confettiEl) confettiEl.innerHTML = "";
        renderStep();
    };

    resetBtn.addEventListener("click", resetQuiz);
    retakeBtn.addEventListener("click", resetQuiz);

    joinCta.addEventListener("click", (event) => {
        event.preventDefault();
        preselectJoinForm(joinCta.dataset.preselectAudience || "", joinCta.dataset.preselectInterest || "");
    });

    renderStep();
}

/* --------------------------------------------------------------------------
   9. Certificate Streak Ladder (Animated Ladder Fill + Pulse + Copy Toast)
   -------------------------------------------------------------------------- */
const STREAK_LEVELS = {
    1: {
        badge: "Level 1 · Bronze Track Entry",
        cert: "IU-CERT-L1-XXXX",
        title: "First Mic Step (Bronze)",
        desc: "Complete your starting 30-Second Speaker Booth or Fluency Chapter session to begin your verified participation streak."
    },
    2: {
        badge: "Level 2 · Consistency Builder",
        cert: "IU-CERT-L2-XXXX",
        title: "Weekly Rhythm",
        desc: "Maintain consecutive weekly Fluency Chapters or Mind Nutrients hard-skills attendance to build dependable poise."
    },
    3: {
        badge: "Level 3 · Silver Streak Tier",
        cert: "IU-CERT-L3-XXXX",
        title: "Circle Contributor (Silver)",
        desc: "Sustain regular speaking rounds, live-project contribution, or active peer feedback inside Mind Nutrients and Connect Circle."
    },
    4: {
        badge: "Level 4 · Competitive & Project Stage",
        cert: "IU-CERT-L4-XXXX",
        title: "Case & Stage Builder",
        desc: "Participate consistently across Debate Fury, JAM 3.0, Mock Press 3.0, Live Projects, or 50K Sprint preparation."
    },
    5: {
        badge: "Level 5 · Gold Verifiable Milestone",
        cert: "IU-CERT-L5-XXXX",
        title: "Gold Streak Certificate",
        desc: "Earn an official Bronze–Silver–Gold capstone certificate carrying a unique LinkedIn-verifiable ID reflecting sustained cohort commitment."
    }
};

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => {
            toast.hidden = true;
        }, 220);
    }, 2000);
}

function initStreakLadder(prefersReducedMotion) {
    const steps = Array.from(document.querySelectorAll(".streak-step"));
    const ladderFill = document.getElementById("streak-ladder-fill");
    const badgeEl = document.getElementById("streak-detail-badge");
    const certEl = document.getElementById("streak-cert-preview");
    const titleEl = document.getElementById("streak-detail-title");
    const descEl = document.getElementById("streak-detail-desc");
    const copyBtn = document.getElementById("copy-cert-id-btn");

    if (!steps.length) return;
    let currentCertCode = STREAK_LEVELS[1].cert;

    const selectLevel = (btn) => {
        const lvl = Number(btn.dataset.level || 1);
        const info = STREAK_LEVELS[lvl];
        if (!info) return;

        currentCertCode = info.cert;
        if (ladderFill) {
            ladderFill.style.width = `${Math.min(100, lvl * 20)}%`;
        }

        steps.forEach((s) => {
            const active = s === btn;
            s.classList.toggle("active", active);
            s.setAttribute("aria-selected", String(active));
            s.classList.remove("is-pulsing");
            if (active && !prefersReducedMotion) {
                void s.offsetWidth;
                s.classList.add("is-pulsing");
            }
        });

        badgeEl.textContent = info.badge;
        certEl.textContent = `Sample ID format: ${info.cert}`;
        titleEl.textContent = info.title;
        descEl.textContent = info.desc;
    };

    steps.forEach((btn, idx) => {
        btn.addEventListener("click", () => selectLevel(btn));
        btn.addEventListener("keydown", (event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const dir = event.key === "ArrowDown" ? 1 : -1;
                const next = steps[(idx + dir + steps.length) % steps.length];
                selectLevel(next);
                next.focus();
            }
        });
    });

    copyBtn?.addEventListener("click", () => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(currentCertCode).catch(() => {});
        }
        showToast(`Copied sample ID: ${currentCertCode}`);
    });
}

/* --------------------------------------------------------------------------
   10. Events & Announcements Filter + Carousel (5s Auto, Arrows, Dots, Swipe)
   -------------------------------------------------------------------------- */
function initAnnouncements(prefersReducedMotion) {
    const grid = document.getElementById("announcements-grid");
    const filterButtons = Array.from(document.querySelectorAll("#announcements .filter-btn"));
    const cards = Array.from(document.querySelectorAll(".announcement-card"));
    const dotsWrap = document.getElementById("announce-dots");
    const prevBtn = document.getElementById("announce-prev");
    const nextBtn = document.getElementById("announce-next");
    if (!filterButtons.length || !cards.length) return;

    let visibleCards = [...cards];
    let activeSlide = 0;
    let autoTimer = null;
    let isPaused = false;

    const highlightSlide = (idx) => {
        if (!visibleCards.length) return;
        activeSlide = (idx + visibleCards.length) % visibleCards.length;
        cards.forEach((c) => c.classList.remove("is-carousel-active"));
        visibleCards[activeSlide].classList.add("is-carousel-active");

        if (dotsWrap) {
            Array.from(dotsWrap.children).forEach((dot, i) => {
                dot.classList.toggle("active", i === activeSlide);
                dot.setAttribute("aria-selected", String(i === activeSlide));
            });
        }
    };

    const rebuildDots = () => {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = "";
        visibleCards.forEach((card, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = `carousel-dot${i === 0 ? " active" : ""}`;
            dot.setAttribute("role", "tab");
            dot.setAttribute("aria-selected", String(i === 0));
            dot.setAttribute("aria-label", `Highlight announcement ${i + 1}`);
            dot.addEventListener("click", () => {
                highlightSlide(i);
                restartAuto();
            });
            dotsWrap.appendChild(dot);
        });
    };

    const restartAuto = () => {
        clearInterval(autoTimer);
        if (prefersReducedMotion || visibleCards.length <= 1) return;
        autoTimer = setInterval(() => {
            if (!isPaused) highlightSlide(activeSlide + 1);
        }, 5000);
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter || "all";

            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-pressed", String(isActive));
            });

            visibleCards = [];
            cards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.hidden = !match;
                card.classList.remove("is-filtering-in");
                if (match) {
                    card.style.setProperty("--filter-i", String(visibleCards.length));
                    void card.offsetWidth;
                    card.classList.add("is-filtering-in");
                    visibleCards.push(card);
                }
            });

            rebuildDots();
            highlightSlide(0);
            restartAuto();
        });
    });

    prevBtn?.addEventListener("click", () => {
        highlightSlide(activeSlide - 1);
        restartAuto();
    });

    nextBtn?.addEventListener("click", () => {
        highlightSlide(activeSlide + 1);
        restartAuto();
    });

    // Pause on hover, focus, or touch + mobile swipe
    const section = document.getElementById("announcements");
    section?.addEventListener("mouseenter", () => { isPaused = true; });
    section?.addEventListener("mouseleave", () => { isPaused = false; });
    section?.addEventListener("focusin", () => { isPaused = true; });
    section?.addEventListener("focusout", () => { isPaused = false; });

    let touchStartX = 0;
    grid?.addEventListener("touchstart", (e) => {
        isPaused = true;
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    grid?.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
            highlightSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1);
        }
        isPaused = false;
        restartAuto();
    }, { passive: true });

    rebuildDots();
    highlightSlide(0);
    restartAuto();
}

/* --------------------------------------------------------------------------
   11. National Core Committee Tenure Switcher + Desktop 3D Tilt
   -------------------------------------------------------------------------- */
const TENURE_DATA = {
    "2026-27": {
        summary: "<strong>2026–27 National Committees:</strong> Professionals-led governance steering Skill Development, Corporate Partnerships, and Startup Ecosystem programs across campuses.",
        skill: "Stewards weekly Fluency Chapters, Mind Nutrients peer hard-skills sessions, Theatre Group, LinkedIn Booster Group, and the Bronze–Silver–Gold Streak Certificate System.",
        corporate: "Manages brand and college partnerships, Live Projects (market research, stock audits, mystery audits), InspireTalk leader sessions, and national event alliances.",
        startup: "Runs 50K Sprint innovation challenges (top 2 teams receive Rs 50,000 each), Blueprint Syndicate for founders, and campus pitch arenas."
    },
    "founding": {
        summary: "<strong>Founding Cycle (2025 · Delhi, India):</strong> Established in 2025 as a free, professionals-led community focused on soft skills, public speaking, communication, personality development, and startup innovation.",
        skill: "Designed open weekly speaking formats and supportive peer feedback so learners build stage confidence without fee barriers.",
        corporate: "Framed campus collaboration formats and University Immersion Program models in New Delhi connecting students with industry expectations.",
        startup: "Laid the groundwork for structured founder circles, live product challenges, and early innovation competitions."
    }
};

function initCommitteeTenures() {
    const buttons = Array.from(document.querySelectorAll(".tenure-btn"));
    const summaryEl = document.getElementById("tenure-summary");
    const roleSkill = document.getElementById("committee-skill");
    const roleCorporate = document.getElementById("committee-corporate");
    const roleStartup = document.getElementById("committee-startup");

    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tenure = btn.dataset.tenure;
            const info = TENURE_DATA[tenure];
            if (!info) return;

            buttons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-selected", String(active));
            });

            if (summaryEl) summaryEl.innerHTML = info.summary;
            if (roleSkill) roleSkill.textContent = info.skill;
            if (roleCorporate) roleCorporate.textContent = info.corporate;
            if (roleStartup) roleStartup.textContent = info.startup;
        });
    });
}

function initCommitteeTilt() {
    // Intentionally kept flat for a restrained corporate aesthetic.
}

/* --------------------------------------------------------------------------
   12. FAQ Accordion (Smooth CSS Grid Height Animation)
   -------------------------------------------------------------------------- */
function initFaqAccordion(prefersReducedMotion) {
    const triggers = Array.from(document.querySelectorAll(".faq-trigger"));
    triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const expanded = trigger.getAttribute("aria-expanded") === "true";
            const panelId = trigger.getAttribute("aria-controls");
            const panel = panelId ? document.getElementById(panelId) : null;
            const item = trigger.closest(".faq-item");

            trigger.setAttribute("aria-expanded", String(!expanded));
            if (!panel) return;

            if (expanded) {
                item?.classList.remove("is-open");
                if (prefersReducedMotion) {
                    panel.hidden = true;
                } else {
                    setTimeout(() => {
                        if (trigger.getAttribute("aria-expanded") === "false") {
                            panel.hidden = true;
                        }
                    }, 280);
                }
            } else {
                panel.hidden = false;
                requestAnimationFrame(() => item?.classList.add("is-open"));
            }
        });
    });
}

/* --------------------------------------------------------------------------
   13. Pre-select Join Form Helper & CTA Wiring
   -------------------------------------------------------------------------- */
function preselectJoinForm(audience, interest) {
    const joinSection = document.getElementById("join");
    const audienceSelect = document.getElementById("join-audience");
    const interestSelect = document.getElementById("join-interest");
    const formEl = document.getElementById("join-form");
    const successEl = document.getElementById("join-success");

    if (formEl && successEl && formEl.hidden) {
        formEl.hidden = false;
        successEl.hidden = true;
    }

    if (audience && audienceSelect) {
        audienceSelect.value = audience;
    }
    if (interest && interestSelect) {
        interestSelect.value = interest;
    }

    if (joinSection) {
        joinSection.scrollIntoView({ behavior: "smooth" });
    }

    const nameInput = document.getElementById("join-name");
    if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
}

function initPreselectLinks() {
    document.querySelectorAll("[data-preselect-audience], [data-preselect-interest]").forEach((el) => {
        if (el.id === "modal-join-btn" || el.id === "quiz-join-cta") return;
        el.addEventListener("click", (event) => {
            event.preventDefault();
            preselectJoinForm(el.dataset.preselectAudience || "", el.dataset.preselectInterest || "");
        });
    });
}

/* --------------------------------------------------------------------------
   14. Join & Partner Form Validation + Error Shake + Valid WhatsApp Guard
   -------------------------------------------------------------------------- */
function initJoinForm() {
    const form = document.getElementById("join-form");
    const successBox = document.getElementById("join-success");
    const successSummary = document.getElementById("join-success-summary");
    const waBtn = document.getElementById("whatsapp-continue-btn");
    const waNote = document.getElementById("whatsapp-note");
    const resetBtn = document.getElementById("join-reset-btn");

    if (!form) return;

    const fields = {
        name: {
            input: document.getElementById("join-name"),
            error: document.getElementById("error-name"),
            validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters).")
        },
        contact: {
            input: document.getElementById("join-contact"),
            error: document.getElementById("error-contact"),
            validate: (val) => {
                const v = val.trim();
                const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
                const digits = v.replace(/\D/g, "");
                const isPhone = digits.length >= 10 && digits.length <= 15;
                return isEmail || isPhone ? "" : "Enter a valid email address or 10+ digit phone number.";
            }
        },
        audience: {
            input: document.getElementById("join-audience"),
            error: document.getElementById("error-audience"),
            validate: (val) => (val ? "" : "Please select who you are joining as.")
        },
        interest: {
            input: document.getElementById("join-interest"),
            error: document.getElementById("error-interest"),
            validate: (val) => (val ? "" : "Please choose an initiative or collaboration path.")
        },
        message: {
            input: document.getElementById("join-message"),
            error: document.getElementById("error-message"),
            validate: (val) => (val.trim().length >= 10 ? "" : "Please write a short note (at least 10 characters).")
        }
    };

    const validateField = (key, triggerShake = false) => {
        const f = fields[key];
        const msg = f.validate(f.input.value);
        f.error.textContent = msg;
        f.input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg && triggerShake) {
            const row = f.input.closest(".form-row");
            if (row) {
                row.classList.remove("is-shaking");
                void row.offsetWidth;
                row.classList.add("is-shaking");
            }
        }
        return !msg;
    };

    Object.keys(fields).forEach((key) => {
        const f = fields[key];
        f.input.addEventListener("blur", () => validateField(key, false));
        f.input.addEventListener("input", () => {
            if (f.input.getAttribute("aria-invalid") === "true") {
                validateField(key, false);
            }
        });
    });

    waBtn?.addEventListener("click", (event) => {
        if (waBtn.getAttribute("aria-disabled") === "true") {
            event.preventDefault();
            showToast("Set COMMUNITY_WHATSAPP_NUMBER in script.js to enable WhatsApp handoff.");
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalid = null;
        let allValid = true;
        Object.keys(fields).forEach((key) => {
            const ok = validateField(key, true);
            if (!ok) {
                allValid = false;
                if (!firstInvalid) firstInvalid = fields[key].input;
            }
        });

        if (!allValid) {
            firstInvalid?.focus();
            return;
        }

        const name = fields.name.input.value.trim();
        const contact = fields.contact.input.value.trim();
        const audience = fields.audience.input.value;
        const interest = fields.interest.input.value;
        const message = fields.message.input.value.trim();

        const waText = [
            "Hi InteractUp Team!",
            `Name: ${name}`,
            `Contact: ${contact}`,
            `Joining as: ${audience}`,
            `Interest: ${interest}`,
            `Note: ${message}`
        ].join("\n");

        const sanitizedNumber = COMMUNITY_WHATSAPP_NUMBER.replace(/[^\d]/g, "");
        const hasValidNumber = !/x/i.test(COMMUNITY_WHATSAPP_NUMBER) && sanitizedNumber.length >= 10;

        if (hasValidNumber) {
            waBtn.href = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(waText)}`;
            waBtn.target = "_blank";
            waBtn.rel = "noopener noreferrer";
            waBtn.setAttribute("aria-disabled", "false");
            waBtn.innerHTML = 'Continue on WhatsApp <span class="btn-arrow" aria-hidden="true">&rarr;</span>';
            waNote.textContent = `Direct WhatsApp handoff target: ${COMMUNITY_WHATSAPP_NUMBER}`;
        } else {
            waBtn.href = "#join";
            waBtn.removeAttribute("target");
            waBtn.removeAttribute("rel");
            waBtn.setAttribute("aria-disabled", "true");
            waBtn.textContent = "WhatsApp Handoff Disabled (Placeholder Number)";
            waNote.textContent = `Set COMMUNITY_WHATSAPP_NUMBER (currently ${COMMUNITY_WHATSAPP_NUMBER}) at the top of script.js to activate the https://wa.me/<number>?text=... link.`;
        }

        successSummary.textContent = `Thanks, ${name}! Your ${audience} inquiry for "${interest}" has been prepared.`;

        form.hidden = true;
        successBox.hidden = false;
    });

    resetBtn?.addEventListener("click", () => {
        form.reset();
        Object.keys(fields).forEach((key) => {
            fields[key].error.textContent = "";
            fields[key].input.setAttribute("aria-invalid", "false");
        });
        successBox.hidden = true;
        form.hidden = false;
        fields.name.input.focus();
    });
}

/* --------------------------------------------------------------------------
   15. Back To Top
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    btn?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* --------------------------------------------------------------------------
   16. Demo Member Login & Dashboard Overlay (Front-End Demo Only)
   -------------------------------------------------------------------------- */
function initMemberPortal(prefersReducedMotion) {
    const DEMO_EMAIL = "demo@interactup.in";
    const DEMO_PASSCODE = "demo1234";

    const portal = document.getElementById("member-portal");
    const loginView = document.getElementById("portal-login-view");
    const dashboardView = document.getElementById("portal-dashboard-view");
    const openBtn = document.getElementById("open-login-btn");
    const mobileOpenBtn = document.getElementById("mobile-open-login-btn");
    const backBtn = document.getElementById("portal-back-btn");
    const dashBackBtn = document.getElementById("dash-back-btn");
    const joinLink = document.getElementById("portal-join-link");
    const logoutBtn = document.getElementById("portal-logout-btn");

    const loginForm = document.getElementById("portal-login-form");
    const emailInput = document.getElementById("login-email");
    const passcodeInput = document.getElementById("login-passcode");
    const roleSelect = document.getElementById("login-role");
    const eyeBtn = document.getElementById("toggle-passcode-btn");
    const submitBtn = document.getElementById("login-submit-btn");

    const formErrorEl = document.getElementById("login-form-error");
    const emailErrorEl = document.getElementById("login-email-error");
    const passcodeErrorEl = document.getElementById("login-passcode-error");

    const dashRolePill = document.getElementById("dash-role-pill");
    const dashGreeting = document.getElementById("dash-greeting");

    const siteHeader = document.getElementById("site-header");
    const mainContent = document.getElementById("main-content");
    const siteFooter = document.getElementById("footer");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    if (!portal || !loginForm) return;

    let lastTrigger = null;
    let savedScrollY = 0;
    let loadingTimer = null;

    const setMainHidden = (isHidden) => {
        if (siteHeader) siteHeader.hidden = isHidden;
        if (mainContent) mainContent.hidden = isHidden;
        if (siteFooter) siteFooter.hidden = isHidden;
    };

    const clearLoginErrors = () => {
        if (formErrorEl) {
            formErrorEl.hidden = true;
            formErrorEl.textContent = "";
        }
        if (emailErrorEl) emailErrorEl.textContent = "";
        if (passcodeErrorEl) passcodeErrorEl.textContent = "";
        emailInput?.setAttribute("aria-invalid", "false");
        passcodeInput?.setAttribute("aria-invalid", "false");
    };

    const shakeRow = (inputEl) => {
        const row = inputEl?.closest(".form-row");
        if (!row) return;
        row.classList.remove("is-shaking");
        void row.offsetWidth;
        row.classList.add("is-shaking");
    };

    const resetPasscodeVisibility = () => {
        if (!passcodeInput || !eyeBtn) return;
        passcodeInput.type = "password";
        eyeBtn.setAttribute("aria-pressed", "false");
        eyeBtn.setAttribute("aria-label", "Show passcode");
        const openIcon = eyeBtn.querySelector(".eye-open-icon");
        const closedIcon = eyeBtn.querySelector(".eye-closed-icon");
        if (openIcon) openIcon.toggleAttribute("hidden", true);
        if (closedIcon) closedIcon.toggleAttribute("hidden", false);
    };

    const resetPortalForm = () => {
        clearTimeout(loadingTimer);
        loginForm.reset();
        resetPasscodeVisibility();
        clearLoginErrors();
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.setAttribute("aria-busy", "false");
            submitBtn.innerHTML = 'Sign In to Demo Portal <span class="btn-arrow" aria-hidden="true">&rarr;</span>';
        }
    };

    const openPortal = (trigger, pushState = true) => {
        lastTrigger = trigger || document.activeElement;
        savedScrollY = window.scrollY;

        if (menuToggle && mobileNav) {
            menuToggle.setAttribute("aria-expanded", "false");
            mobileNav.hidden = true;
        }

        setMainHidden(true);
        portal.hidden = false;
        portal.scrollTop = 0;

        if (prefersReducedMotion) {
            portal.classList.add("is-visible");
        } else {
            requestAnimationFrame(() => portal.classList.add("is-visible"));
        }

        if (pushState && location.hash !== "#portal") {
            history.pushState({ portal: true }, "", "#portal");
        }

        if (emailInput && !emailInput.value.trim()) {
            emailInput.value = DEMO_EMAIL;
        }

        const focusTarget = dashboardView && !dashboardView.hidden ? dashBackBtn : passcodeInput;
        setTimeout(() => {
            focusTarget?.focus({ preventScroll: true });
            portal.scrollTop = 0;
        }, 40);
    };

    const closePortal = ({ skipHistory = false, scrollTargetId = null } = {}) => {
        if (portal.hidden) return;
        clearTimeout(loadingTimer);
        portal.classList.remove("is-visible");

        const finishClose = () => {
            portal.hidden = true;
            setMainHidden(false);
            if (!skipHistory && location.hash === "#portal") {
                history.replaceState(null, "", `${location.pathname}${location.search}`);
            }
            if (scrollTargetId) {
                const targetEl = document.getElementById(scrollTargetId);
                targetEl?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
                const nameInput = document.getElementById("join-name");
                setTimeout(() => nameInput?.focus({ preventScroll: true }), 260);
            } else {
                window.scrollTo({ top: savedScrollY, behavior: "instant" });
                if (lastTrigger && typeof lastTrigger.focus === "function") {
                    lastTrigger.focus({ preventScroll: true });
                }
            }
        };

        if (prefersReducedMotion || scrollTargetId) {
            finishClose();
        } else {
            setTimeout(finishClose, 240);
        }
    };

    openBtn?.addEventListener("click", () => openPortal(openBtn, true));
    mobileOpenBtn?.addEventListener("click", () => openPortal(menuToggle || mobileOpenBtn, true));
    backBtn?.addEventListener("click", () => closePortal());
    dashBackBtn?.addEventListener("click", () => closePortal());

    joinLink?.addEventListener("click", () => {
        closePortal({ scrollTargetId: "join" });
    });

    logoutBtn?.addEventListener("click", () => {
        resetPortalForm();
        if (dashboardView) dashboardView.hidden = true;
        if (loginView) loginView.hidden = false;
        closePortal();
    });

    eyeBtn?.addEventListener("click", () => {
        if (!passcodeInput) return;
        const showing = passcodeInput.type === "text";
        passcodeInput.type = showing ? "password" : "text";
        eyeBtn.setAttribute("aria-pressed", String(!showing));
        eyeBtn.setAttribute("aria-label", showing ? "Show passcode" : "Hide passcode");
        const openIcon = eyeBtn.querySelector(".eye-open-icon");
        const closedIcon = eyeBtn.querySelector(".eye-closed-icon");
        // Eye icon when visible (!showing), Eye-off icon when hidden (showing)
        if (openIcon) openIcon.toggleAttribute("hidden", showing);
        if (closedIcon) closedIcon.toggleAttribute("hidden", !showing);
    });

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearLoginErrors();

        const email = (emailInput?.value || "").trim().toLowerCase();
        const passcode = passcodeInput?.value || "";
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        let hasError = false;
        if (!emailValid) {
            if (emailErrorEl) emailErrorEl.textContent = "Please enter a valid email address (demo@interactup.in).";
            emailInput?.setAttribute("aria-invalid", "true");
            shakeRow(emailInput);
            hasError = true;
        }
        if (!passcode) {
            if (passcodeErrorEl) passcodeErrorEl.textContent = "Please enter the demo passcode (demo1234).";
            passcodeInput?.setAttribute("aria-invalid", "true");
            shakeRow(passcodeInput);
            hasError = true;
        }
        if (hasError) {
            (!emailValid ? emailInput : passcodeInput)?.focus();
            return;
        }

        if (email !== DEMO_EMAIL || passcode !== DEMO_PASSCODE) {
            if (formErrorEl) {
                formErrorEl.textContent = "Incorrect demo credentials. Use Email: demo@interactup.in and Passcode: demo1234.";
                formErrorEl.hidden = false;
            }
            emailInput?.setAttribute("aria-invalid", "true");
            passcodeInput?.setAttribute("aria-invalid", "true");
            shakeRow(emailInput);
            shakeRow(passcodeInput);
            passcodeInput?.focus();
            return;
        }

        const chosenRole = roleSelect?.value || "Community Member";
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.setAttribute("aria-busy", "true");
            submitBtn.textContent = "Signing you in…";
        }

        loadingTimer = setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.setAttribute("aria-busy", "false");
                submitBtn.innerHTML = 'Sign In to Demo Portal <span class="btn-arrow" aria-hidden="true">&rarr;</span>';
            }

            if (dashRolePill) dashRolePill.textContent = chosenRole;
            if (dashGreeting) {
                dashGreeting.textContent = `Welcome back, Demo Member — previewing the ${chosenRole} dashboard (sample demo data).`;
            }

            if (loginView) loginView.hidden = true;
            if (dashboardView) dashboardView.hidden = false;
            portal.scrollTop = 0;
            dashBackBtn?.focus();
        }, 900);
    });

    // Browser Back closes portal cleanly; Escape closes portal; Tab stays trapped inside
    window.addEventListener("popstate", () => {
        if (!portal.hidden && location.hash !== "#portal") {
            closePortal({ skipHistory: true });
        }
    });

    document.addEventListener("keydown", (event) => {
        if (portal.hidden) return;

        if (event.key === "Escape") {
            event.preventDefault();
            closePortal();
            return;
        }

        if (event.key === "Tab") {
            const focusables = Array.from(
                portal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])')
            ).filter((el) => el.offsetParent !== null);

            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
}

/* --------------------------------------------------------------------------
   15. Illustrated Event Gallery ("Moments at InteractUp")
   -------------------------------------------------------------------------- */
function initEventGallery(prefersReducedMotion, modalController) {
    const filterButtons = Array.from(document.querySelectorAll("#gallery .gallery-filter-btn"));
    const tiles = Array.from(document.querySelectorAll("#gallery .gallery-tile"));
    const countEl = document.getElementById("gallery-count");
    if (!filterButtons.length || !tiles.length) return;

    const applyFilter = (filter) => {
        let visibleIdx = 0;
        tiles.forEach((tile) => {
            const match = filter === "all" || tile.dataset.category === filter;
            tile.hidden = !match;
            tile.classList.remove("is-filtering-in");
            if (match) {
                tile.style.setProperty("--filter-i", String(visibleIdx));
                if (!prefersReducedMotion) {
                    void tile.offsetWidth;
                    tile.classList.add("is-filtering-in");
                }
                visibleIdx += 1;
            }
        });

        if (countEl) {
            countEl.textContent = `Showing ${visibleIdx} of ${tiles.length}`;
        }
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.galleryFilter || "all";
            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-pressed", String(isActive));
            });
            applyFilter(filter);
        });
    });

    tiles.forEach((tile) => {
        tile.addEventListener("click", () => {
            const key = tile.dataset.galleryId;
            if (key && modalController?.openLightbox) {
                modalController.openLightbox(key, tile);
            }
        });
    });
}

/* --------------------------------------------------------------------------
   16. Mind Nutrients Flashcards (12 Cards: Word Power, Speaking Tips, Drills)
   -------------------------------------------------------------------------- */
const FLASHCARDS_DATA = [
    // Word Power (4)
    {
        id: "wp-1",
        category: "Word Power",
        chipClass: "chip-word",
        frontTitle: "Articulate",
        frontSub: "Vocabulary for crisp expression",
        backMain: "Able to express thoughts clearly, smoothly, and persuasively in speech.",
        backExtra: "Example: An articulate 30-second opening helps your peer circle grasp the core idea immediately."
    },
    {
        id: "wp-2",
        category: "Word Power",
        chipClass: "chip-word",
        frontTitle: "Impromptu",
        frontSub: "Vocabulary for spontaneous speaking",
        backMain: "Spoken or delivered on the spot without prior rehearsal or a memorized script.",
        backExtra: "Example: Weekly impromptu turns in the Speaker Booth train calm thinking under a live countdown."
    },
    {
        id: "wp-3",
        category: "Word Power",
        chipClass: "chip-word",
        frontTitle: "Eloquence",
        frontSub: "Vocabulary for memorable delivery",
        backMain: "Fluent, graceful, and convincing use of language that holds listeners' attention.",
        backExtra: "Example: Eloquence comes less from big words and more from choosing one vivid phrase that fits the moment."
    },
    {
        id: "wp-4",
        category: "Word Power",
        chipClass: "chip-word",
        frontTitle: "Composure",
        frontSub: "Vocabulary for stage poise",
        backMain: "Steady calm and self-control under pressure during Q&A or rebuttal rounds.",
        backExtra: "Example: Taking a quiet breath before replying preserves your composure even after a tough counterpoint."
    },
    // Speaking Tips (4)
    {
        id: "st-1",
        category: "Speaking Tips",
        chipClass: "chip-tip",
        frontTitle: "How do you beat the first 5 seconds of stage nerves?",
        frontSub: "Stage presence tip",
        backMain: "Pause for one full beat, plant both feet, find one friendly eye-line, and say your opening sentence slightly slower than normal.",
        backExtra: "Why it works: Slowing the very first line settles your breath and signals instant authority to the room."
    },
    {
        id: "st-2",
        category: "Speaking Tips",
        chipClass: "chip-tip",
        frontTitle: "What structure works for any 30-second answer?",
        frontSub: "Impromptu framework tip",
        backMain: "Use P-E-P: state one crisp Point, back it with one concrete Example, and echo your Point to close.",
        backExtra: "Why it works: Listeners remember a single clear takeaway far better than three half-finished arguments."
    },
    {
        id: "st-3",
        category: "Speaking Tips",
        chipClass: "chip-tip",
        frontTitle: "How can you stop using filler words like 'um' and 'like'?",
        frontSub: "Vocal delivery tip",
        backMain: "Replace every urge to fill silence with a quiet half-second pause between sentences.",
        backExtra: "Why it works: Audiences perceive clean pauses as deliberate thoughtfulness rather than hesitation."
    },
    {
        id: "st-4",
        category: "Speaking Tips",
        chipClass: "chip-tip",
        frontTitle: "How do you answer a sharp debate rebuttal clearly?",
        frontSub: "Persuasion tip",
        backMain: "Acknowledge the core premise in five words, then answer directly in your very first sentence before giving context.",
        backExtra: "Why it works: Leading with the headline shows listeners you genuinely heard and addressed the question."
    },
    // Quick Drills (4)
    {
        id: "qd-1",
        category: "Quick Drills",
        chipClass: "chip-drill",
        frontTitle: "Crisp Consonant Warmup (Tongue Twister)",
        frontSub: "3x clarity drill",
        backMain: "\"Brief speakers spark sharp debates before broad boards.\"",
        backExtra: "How to do it: Repeat aloud three times cleanly, exaggerating B, P, and T endings without speeding up."
    },
    {
        id: "qd-2",
        category: "Quick Drills",
        chipClass: "chip-drill",
        frontTitle: "60-Second Desk Object Pitch",
        frontSub: "1-minute thinking drill",
        backMain: "Pick the nearest object on your desk and pitch why someone needs it in 60 seconds flat.",
        backExtra: "How to do it: Spend 20s on the problem, 20s on how it works, and 20s on a bold closing line."
    },
    {
        id: "qd-3",
        category: "Quick Drills",
        chipClass: "chip-drill",
        frontTitle: "Period-Pause Pacing Reset",
        frontSub: "30-second rhythm drill",
        backMain: "Read four sentences aloud while counting a silent 'one-two' at every full stop.",
        backExtra: "How to do it: Keep sentences conversational, drop your pitch slightly at each period, and breathe cleanly."
    },
    {
        id: "qd-4",
        category: "Quick Drills",
        chipClass: "chip-drill",
        frontTitle: "Mind Nutrients 45-Second Peer Teach",
        frontSub: "Peer-circle drill",
        backMain: "Explain one concept you learned this week using zero jargon and one everyday analogy.",
        backExtra: "How to do it: Imagine a 6–7 member Mind Nutrients circle—if a peer outside your major gets it, you nailed it."
    }
];

function initMindNutrientsFlashcards() {
    const cardBtn = document.getElementById("flashcard-btn");
    const catChip = document.getElementById("flashcard-category-chip");
    const progressEl = document.getElementById("flashcard-progress");
    const progressFill = document.getElementById("flashcard-progress-fill");
    const frontCatEl = document.getElementById("flashcard-front-cat");
    const backCatEl = document.getElementById("flashcard-back-cat");
    const frontTitleEl = document.getElementById("flashcard-front-title");
    const frontSubEl = document.getElementById("flashcard-front-sub");
    const backMainEl = document.getElementById("flashcard-back-main");
    const backExtraEl = document.getElementById("flashcard-back-extra");
    const prevBtn = document.getElementById("flashcard-prev");
    const flipBtn = document.getElementById("flashcard-flip");
    const nextBtn = document.getElementById("flashcard-next");
    const shuffleBtn = document.getElementById("flashcard-shuffle");

    if (!cardBtn || !frontTitleEl) return;

    let deck = [...FLASHCARDS_DATA];
    let currentIndex = 0;
    let isFlipped = false;

    const updateAriaState = (card) => {
        cardBtn.setAttribute("aria-pressed", String(isFlipped));
        const faceLabel = isFlipped
            ? `showing back: ${card.backMain}. Activate to flip to front.`
            : `showing front: ${card.frontTitle}. Activate to flip to back.`;
        cardBtn.setAttribute("aria-label", `${card.category} flashcard ${currentIndex + 1} of ${deck.length}, ${faceLabel}`);
    };

    const setChip = (el, card) => {
        if (!el) return;
        el.textContent = card.category;
        el.className = `flashcard-cat-chip ${card.chipClass}`;
    };

    const renderCard = () => {
        const card = deck[currentIndex];
        cardBtn.classList.toggle("is-flipped", isFlipped);

        setChip(catChip, card);
        setChip(frontCatEl, card);
        setChip(backCatEl, card);

        frontTitleEl.textContent = card.frontTitle;
        if (frontSubEl) frontSubEl.textContent = card.frontSub;
        if (backMainEl) backMainEl.textContent = card.backMain;
        if (backExtraEl) backExtraEl.textContent = card.backExtra;

        if (progressEl) {
            progressEl.textContent = `Card ${currentIndex + 1} of ${deck.length}`;
        }
        if (progressFill) {
            progressFill.style.width = `${((currentIndex + 1) / deck.length) * 100}%`;
        }

        updateAriaState(card);
    };

    const flipCard = () => {
        isFlipped = !isFlipped;
        cardBtn.classList.toggle("is-flipped", isFlipped);
        updateAriaState(deck[currentIndex]);
    };

    const goTo = (nextIdx) => {
        currentIndex = (nextIdx + deck.length) % deck.length;
        isFlipped = false;
        renderCard();
    };

    const shuffleDeck = () => {
        const activeId = deck[currentIndex]?.id;
        const copy = [...deck];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        if (copy.length > 1 && copy[0].id === activeId) {
            [copy[0], copy[1]] = [copy[1], copy[0]];
        }
        deck = copy;
        currentIndex = 0;
        isFlipped = false;
        renderCard();
    };

    cardBtn.addEventListener("click", flipCard);
    flipBtn?.addEventListener("click", flipCard);
    prevBtn?.addEventListener("click", () => goTo(currentIndex - 1));
    nextBtn?.addEventListener("click", () => goTo(currentIndex + 1));
    shuffleBtn?.addEventListener("click", shuffleDeck);

    renderCard();
}

/* --------------------------------------------------------------------------
   17. Speech Script Analyzer ("Rehearse Smarter") — Client-Side Only
   -------------------------------------------------------------------------- */
const ANALYZER_SAMPLE_SCRIPT =
    "Good evening everyone. Um, when I first walked into a college speaking circle, I honestly thought clear speakers were simply born confident. " +
    "So I avoided the mic for months. Actually, listening to peers stumble kindly and still finish their thoughts changed how I practiced because noticing that courage in ordinary students showed me that calm delivery is built through daily reps rather than waiting for perfection. " +
    "You know, like every skill worth learning, clarity shows up right after you decide to begin.";

function initSpeechAnalyzer() {
    const textarea = document.getElementById("analyzer-input");
    const liveWordsEl = document.getElementById("analyzer-live-words");
    const wpmInput = document.getElementById("analyzer-wpm");
    const runBtn = document.getElementById("analyzer-run-btn");
    const sampleBtn = document.getElementById("analyzer-sample-btn");
    const clearBtn = document.getElementById("analyzer-clear-btn");
    const resultsEl = document.getElementById("analyzer-results");
    const countsValEl = document.getElementById("analyzer-counts-val");
    const timeNaturalEl = document.getElementById("analyzer-time-natural");
    const timeCustomEl = document.getElementById("analyzer-time-custom");
    const fillersTotalEl = document.getElementById("analyzer-fillers-total");
    const fillerChipsEl = document.getElementById("analyzer-filler-chips");
    const breathBoxEl = document.getElementById("analyzer-breath-box");
    const longestSummaryEl = document.getElementById("analyzer-longest-summary");
    const longestQuoteEl = document.getElementById("analyzer-longest-quote");
    const verdictEl = document.getElementById("analyzer-verdict");

    if (!textarea || !runBtn || !resultsEl) return;

    const getWordTokens = (str) => str.trim().split(/\s+/).filter((t) => /[A-Za-z0-9]/.test(t));

    const formatDuration = (words, wpm) => {
        if (words <= 0) return "~0 sec";
        const totalSec = Math.round((words / wpm) * 60);
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        return mins > 0 ? `~${mins} min ${secs} sec` : `~${secs} sec`;
    };

    const updateLiveCount = () => {
        const count = getWordTokens(textarea.value).length;
        if (liveWordsEl) {
            liveWordsEl.textContent = `${count} ${count === 1 ? "word" : "words"}`;
        }
    };

    const runAnalysis = () => {
        const raw = textarea.value.trim();
        if (!raw) {
            resultsEl.hidden = false;
            if (countsValEl) countsValEl.textContent = "0 words · 0 sentences";
            if (timeNaturalEl) timeNaturalEl.textContent = "~0 sec";
            if (timeCustomEl) timeCustomEl.textContent = "At 130 WPM: ~0 sec";
            if (fillersTotalEl) fillersTotalEl.textContent = "0";
            if (fillerChipsEl) fillerChipsEl.innerHTML = "";
            if (breathBoxEl) breathBoxEl.classList.remove("has-warning");
            if (longestSummaryEl) longestSummaryEl.textContent = "Longest sentence: 0 words";
            if (longestQuoteEl) longestQuoteEl.hidden = true;
            if (verdictEl) verdictEl.textContent = "0 words pasted yet — paste a speech script or load the sample text above to inspect timing and fillers.";
            return;
        }

        const tokens = getWordTokens(raw);
        const wordCount = tokens.length;

        // Split sentences on terminal punctuation followed by whitespace/end (avoids breaking numbers like 3.5)
        let sentences = raw
            .split(/[.!?]+(?=\s|$)/)
            .map((s) => s.trim())
            .filter((s) => /[A-Za-z0-9]/.test(s));
        if (sentences.length === 0 && wordCount > 0) {
            sentences = [raw];
        }

        const sentenceCount = sentences.length;
        let maxSentenceWords = 0;
        let longestSentenceText = "";
        let over25Count = 0;
        let startSoCount = 0;

        sentences.forEach((sent) => {
            const sWords = getWordTokens(sent);
            if (sWords.length > maxSentenceWords) {
                maxSentenceWords = sWords.length;
                longestSentenceText = sent;
            }
            if (sWords.length > 25) {
                over25Count += 1;
            }
            const firstClean = (sWords[0] || "").toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
            if (firstClean === "so") {
                startSoCount += 1;
            }
        });

        const singleCounts = {
            um: 0,
            uh: 0,
            like: 0,
            actually: 0,
            basically: 0,
            literally: 0
        };

        tokens.forEach((tok) => {
            const clean = tok.toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
            if (Object.prototype.hasOwnProperty.call(singleCounts, clean)) {
                singleCounts[clean] += 1;
            }
        });

        const youKnowCount = (raw.toLowerCase().match(/\byou\s+know\b/g) || []).length;

        const breakdown = [
            { label: "um", count: singleCounts.um },
            { label: "uh", count: singleCounts.uh },
            { label: "like", count: singleCounts.like },
            { label: "actually", count: singleCounts.actually },
            { label: "basically", count: singleCounts.basically },
            { label: "literally", count: singleCounts.literally },
            { label: "you know", count: youKnowCount },
            { label: "so (start)", count: startSoCount }
        ];

        const totalFillers = breakdown.reduce((sum, item) => sum + item.count, 0);

        let userWpm = Number(wpmInput?.value || 130);
        if (!Number.isFinite(userWpm) || userWpm < 60 || userWpm > 260) {
            userWpm = 130;
            if (wpmInput) wpmInput.value = "130";
        }

        const naturalTime = formatDuration(wordCount, 130);
        const customTime = formatDuration(wordCount, userWpm);

        if (countsValEl) {
            countsValEl.textContent = `${wordCount} ${wordCount === 1 ? "word" : "words"} · ${sentenceCount} ${sentenceCount === 1 ? "sentence" : "sentences"}`;
        }
        if (timeNaturalEl) {
            timeNaturalEl.textContent = naturalTime;
        }
        if (timeCustomEl) {
            timeCustomEl.textContent = `At your pace (${userWpm} WPM): ${customTime}`;
        }
        if (fillersTotalEl) {
            fillersTotalEl.textContent = String(totalFillers);
        }

        if (fillerChipsEl) {
            fillerChipsEl.innerHTML = "";
            breakdown.forEach((item) => {
                const chip = document.createElement("span");
                chip.className = `analyzer-filler-chip${item.count > 0 ? " has-count" : ""}`;
                chip.textContent = `${item.label}: ${item.count}`;
                fillerChipsEl.appendChild(chip);
            });
        }

        if (breathBoxEl && longestSummaryEl) {
            if (over25Count > 0) {
                breathBoxEl.classList.add("has-warning");
                longestSummaryEl.textContent = `Longest sentence: ${maxSentenceWords} words (${over25Count} ${over25Count === 1 ? "sentence" : "sentences"} over 25 words) — hard to deliver in one breath — consider splitting.`;
            } else {
                breathBoxEl.classList.remove("has-warning");
                longestSummaryEl.textContent = `Longest sentence: ${maxSentenceWords} words — easy to deliver in one breath (0 sentences over 25 words).`;
            }
        }

        if (longestQuoteEl) {
            if (longestSentenceText) {
                const trimmedQuote = longestSentenceText.length > 180 ? `${longestSentenceText.slice(0, 177)}...` : longestSentenceText;
                longestQuoteEl.textContent = `Longest line: "${trimmedQuote}"`;
                longestQuoteEl.hidden = false;
            } else {
                longestQuoteEl.hidden = true;
            }
        }

        if (verdictEl) {
            const fillerPct = wordCount > 0 ? ((totalFillers / wordCount) * 100).toFixed(1) : "0.0";
            if (totalFillers >= 4 && over25Count > 0) {
                verdictEl.textContent = `${wordCount} words (${naturalTime} at 130 WPM): cut ${totalFillers} filler${totalFillers === 1 ? "" : "s"} (${fillerPct}%) and split ${over25Count} sentence${over25Count === 1 ? "" : "s"} over 25 words for cleaner pauses.`;
            } else if (totalFillers >= 4) {
                verdictEl.textContent = `Good ${wordCount}-word breath pacing (${naturalTime}), but replace ${totalFillers} filler${totalFillers === 1 ? "" : "s"} (${fillerPct}%) with crisp silent pauses.`;
            } else if (over25Count > 0) {
                verdictEl.textContent = `Strong filler control (${totalFillers} in ${wordCount} words), but split ${over25Count} sentence${over25Count === 1 ? "" : "s"} over 25 words so you never run out of breath.`;
            } else {
                verdictEl.textContent = `Stage-ready draft: ${wordCount} words (${naturalTime} at 130 WPM), only ${totalFillers} filler${totalFillers === 1 ? "" : "s"} (${fillerPct}%), and all ${sentenceCount} sentence${sentenceCount === 1 ? "" : "s"} stay within 25 words.`;
            }
        }

        resultsEl.hidden = false;
    };

    textarea.addEventListener("input", updateLiveCount);
    runBtn.addEventListener("click", runAnalysis);
    sampleBtn?.addEventListener("click", () => {
        textarea.value = ANALYZER_SAMPLE_SCRIPT;
        updateLiveCount();
        runAnalysis();
    });
    clearBtn?.addEventListener("click", () => {
        textarea.value = "";
        if (wpmInput) wpmInput.value = "130";
        updateLiveCount();
        resultsEl.hidden = true;
        textarea.focus();
    });

    updateLiveCount();
}

/* --------------------------------------------------------------------------
   18. Demo Certificate Verifier (#cert-verifier inside Streak Ladder)
   -------------------------------------------------------------------------- */
const DEMO_CERT_REGISTRY = {
    "IU-CERT-L3-4821": {
        holder: "Demo Member · Level 3 Silver",
        milestone: "Circle Contributor"
    },
    "IU-CERT-L5-9001": {
        holder: "Sample Record · Level 5 Diamond",
        milestone: "Verifiable Milestone Certificate"
    },
    "IU-CERT-L1-1024": {
        holder: "Sample Record · Level 1 Bronze",
        milestone: "First Mic Step"
    }
};

function initCertificateVerifier() {
    const form = document.getElementById("verifier-form");
    const input = document.getElementById("verifier-input");
    const resultEl = document.getElementById("verifier-result");
    if (!form || !input || !resultEl) return;

    const formatRegex = /^IU-CERT-L([1-5])-(\d{4})$/;

    const normalizeId = (raw) =>
        raw
            .trim()
            .replace(/\s*-\s*/g, "-")
            .replace(/\s+/g, "-")
            .toUpperCase();

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const normalized = normalizeId(input.value || "");
        input.value = normalized;

        resultEl.hidden = false;
        resultEl.classList.remove("is-valid", "is-not-found", "is-invalid");
        resultEl.removeAttribute("role");

        const match = normalized.match(formatRegex);
        if (!match) {
            resultEl.classList.add("is-invalid");
            resultEl.setAttribute("role", "alert");
            resultEl.innerHTML =
                "<strong>Invalid Certificate Format</strong>" +
                "<span>Use <code>IU-CERT-L&lt;1-5&gt;-&lt;4 digits&gt;</code> &mdash; for example, <code>IU-CERT-L3-4821</code>.</span>";
            return;
        }

        const record = DEMO_CERT_REGISTRY[normalized];
        if (record) {
            resultEl.classList.add("is-valid");
            resultEl.innerHTML = "";
            const titleStrong = document.createElement("strong");
            titleStrong.textContent = `${normalized} — ${record.holder}`;
            const statusSpan = document.createElement("span");
            statusSpan.textContent = `Status: Valid — demo registry (${record.milestone})`;
            resultEl.append(titleStrong, statusSpan);
        } else {
            resultEl.classList.add("is-not-found");
            resultEl.innerHTML = "";
            const titleStrong = document.createElement("strong");
            titleStrong.textContent = normalized;
            const infoSpan = document.createElement("span");
            infoSpan.textContent = "Format is valid, but this ID is not in the demo registry.";
            resultEl.append(titleStrong, infoSpan);
        }
    });
}

/* --------------------------------------------------------------------------
   19. 30-Day Confidence Challenge (localStorage Persistence + Confetti)
   -------------------------------------------------------------------------- */
const CHALLENGE_STORAGE_KEY = "interactup-challenge-days";

const CHALLENGE_TASKS = [
    // Days 1-7: Basics
    { day: 1, phase: "Days 1–7 · Basics", title: "30-Second Self-Intro", howTo: "Introduce your name, stream, and one curiosity aloud to an imaginary friendly room.", time: "2 min" },
    { day: 2, phase: "Days 1–7 · Basics", title: "Mirror Posture Check", howTo: "Deliver two calm sentences facing a mirror with relaxed shoulders and steady eye contact.", time: "3 min" },
    { day: 3, phase: "Days 1–7 · Basics", title: "Private Voice Note", howTo: "Record a 30-second clip on your phone about today's plan; listen back kindly without harsh critique.", time: "3 min" },
    { day: 4, phase: "Days 1–7 · Basics", title: "One-Breath Opening", howTo: "Count two silent beats before speaking, then deliver one crisp sentence at 80% speed.", time: "2 min" },
    { day: 5, phase: "Days 1–7 · Basics", title: "Three-Line Appreciation", howTo: "Speak for 30 seconds praising something a classmate, peer, or campus club pulled off well.", time: "3 min" },
    { day: 6, phase: "Days 1–7 · Basics", title: "Stand & Speak Steady", howTo: "Stand tall with even weight on both feet and share your favorite hobby without pacing.", time: "3 min" },
    { day: 7, phase: "Days 1–7 · Basics", title: "Week 1 Check-In Recap", howTo: "Record a 45-second voice recap naming one small speaking win from your first week.", time: "4 min" },
    // Days 8-15: Expression
    { day: 8, phase: "Days 8–15 · Expression", title: "One-Minute Daily Topic", howTo: "Pick one campus headline and talk for 60 seconds using one Point and one Example.", time: "5 min" },
    { day: 9, phase: "Days 8–15 · Expression", title: "Story in 60 Seconds", howTo: "Tell a true micro-story with setup, turning point, and takeaway in under a minute.", time: "5 min" },
    { day: 10, phase: "Days 8–15 · Expression", title: "Tongue-Twister Clarity Round", howTo: "Read three crisp consonant twisters aloud three times smoothly before raising speed.", time: "4 min" },
    { day: 11, phase: "Days 8–15 · Expression", title: "Pause Instead of Filler", howTo: "Describe your weekend aloud for 60 seconds, swallowing any 'um' into a quiet breath.", time: "4 min" },
    { day: 12, phase: "Days 8–15 · Expression", title: "Room-Projection Warmup", howTo: "Speak four short sentences clearly enough to reach the back wall without straining your voice.", time: "4 min" },
    { day: 13, phase: "Days 8–15 · Expression", title: "No-Jargon Explanation", howTo: "Explain one technical topic from your major in 60 seconds using only plain everyday words.", time: "5 min" },
    { day: 14, phase: "Days 8–15 · Expression", title: "Vocal Emphasis Drill", howTo: "Read one paragraph flat, then reread it emphasizing key verbs and pausing at every period.", time: "5 min" },
    { day: 15, phase: "Days 8–15 · Expression", title: "Hook With a Question", howTo: "Spend 60 seconds on any subject starting immediately with a direct question to listeners.", time: "5 min" },
    // Days 16-23: Performance
    { day: 16, phase: "Days 16–23 · Performance", title: "Debate Both Sides", howTo: "Argue FOR one motion for 45 seconds, pause, then argue AGAINST the exact same motion.", time: "6 min" },
    { day: 17, phase: "Days 16–23 · Performance", title: "Speaker Booth Impromptu", howTo: "Draw a random topic in the 30-Second Speaker Booth above and complete two live rounds.", time: "5 min", linkHref: "#speaker-booth", linkText: "Open Speaker Booth" },
    { day: 18, phase: "Days 16–23 · Performance", title: "Explain Like Teaching a Peer", howTo: "Teach one practical hard-skill concept aloud as if guiding a Mind Nutrients peer session.", time: "7 min" },
    { day: 19, phase: "Days 16–23 · Performance", title: "One-Object 60s Pitch", howTo: "Pick up the nearest object beside you and pitch who needs it and why in 60 seconds flat.", time: "5 min" },
    { day: 20, phase: "Days 16–23 · Performance", title: "Calm Rebuttal Response", howTo: "State an opinion for 45 seconds, then answer a tough 'Why might that fail?' prompt calmly.", time: "6 min" },
    { day: 21, phase: "Days 16–23 · Performance", title: "Rapid P-E-P Sprint", howTo: "Answer three prompts back-to-back in 30 seconds each using Point, Example, Point.", time: "6 min" },
    { day: 22, phase: "Days 16–23 · Performance", title: "Problem-to-Action Pitch", howTo: "Frame one student campus bottleneck in 30 seconds and pitch a practical next step in 45.", time: "7 min" },
    { day: 23, phase: "Days 16–23 · Performance", title: "Headline-First Q&A", howTo: "Answer two interview-style questions aloud leading with the direct answer in sentence one.", time: "6 min" },
    // Days 24-30: Stage-Ready
    { day: 24, phase: "Days 24–30 · Stage-Ready", title: "Two-Minute Structured Talk", howTo: "Connect an opening hook, two crisp examples, and one closing line for two full minutes.", time: "8 min" },
    { day: 25, phase: "Days 24–30 · Stage-Ready", title: "Script Breath-Check Rehearsal", howTo: "Paste your talk draft into the Speech Script Analyzer, split sentences over 25 words, and read aloud.", time: "8 min", linkHref: "#script-analyzer", linkText: "Open Script Analyzer" },
    { day: 26, phase: "Days 24–30 · Stage-Ready", title: "Two-Minute Zero-Notes Teach", howTo: "Teach a workflow you know without notes, clearly signaling steps with 'First', 'Next', 'Finally'.", time: "8 min" },
    { day: 27, phase: "Days 24–30 · Stage-Ready", title: "Three Audience Questions Round", howTo: "Tackle three spontaneous follow-up questions on your talk while keeping replies under 35s.", time: "8 min" },
    { day: 28, phase: "Days 24–30 · Stage-Ready", title: "Three-Minute Spotlight Talk", howTo: "Deliver an uninterrupted 3-minute talk blending story, evidence, and one memorable takeaway.", time: "9 min" },
    { day: 29, phase: "Days 24–30 · Stage-Ready", title: "Mock Circle Facilitator Turn", howTo: "Practice welcoming peers, setting a supportive room tone, and introducing a prompt cleanly.", time: "9 min" },
    { day: 30, phase: "Days 24–30 · Stage-Ready", title: "Full Mock Intro + Topic Finale", howTo: "Deliver a crisp 30-second self-intro directly into a confident 3-minute topic talk and close.", time: "10 min" }
];

const CHALLENGE_WEEKS = [
    { id: "week-1", title: "Week 1 · Days 1–7 Basics", days: [1, 2, 3, 4, 5, 6, 7], defaultOpen: true },
    { id: "week-2", title: "Week 2 · Days 8–15 Expression", days: [8, 9, 10, 11, 12, 13, 14, 15], defaultOpen: false },
    { id: "week-3", title: "Week 3 · Days 16–23 Performance", days: [16, 17, 18, 19, 20, 21, 22, 23], defaultOpen: false },
    { id: "week-4", title: "Week 4 · Days 24–30 Stage-Ready", days: [24, 25, 26, 27, 28, 29, 30], defaultOpen: false }
];

function initConfidenceChallenge(prefersReducedMotion) {
    const weeksWrap = document.getElementById("challenge-weeks");
    const countTextEl = document.getElementById("challenge-count-text");
    const pctTextEl = document.getElementById("challenge-pct-text");
    const levelBadgeEl = document.getElementById("challenge-level-badge");
    const progressBarEl = document.getElementById("challenge-progressbar");
    const progressFillEl = document.getElementById("challenge-progress-fill");
    const milestoneBannerEl = document.getElementById("challenge-milestone-banner");
    const completePanelEl = document.getElementById("challenge-complete-panel");
    const confettiEl = document.getElementById("challenge-confetti");
    const copyBtn = document.getElementById("challenge-copy-btn");
    const resetBtn = document.getElementById("challenge-reset-btn");
    const resetConfirmEl = document.getElementById("challenge-reset-confirm");
    const resetYesBtn = document.getElementById("challenge-reset-yes");
    const resetNoBtn = document.getElementById("challenge-reset-no");

    if (!weeksWrap) return;

    const loadCompleted = () => {
        try {
            const raw = localStorage.getItem(CHALLENGE_STORAGE_KEY);
            if (!raw) return new Set();
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return new Set();
            return new Set(parsed.filter((d) => Number.isInteger(d) && d >= 1 && d <= 30));
        } catch {
            return new Set();
        }
    };

    const saveCompleted = (set) => {
        try {
            localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(Array.from(set).sort((a, b) => a - b)));
        } catch {}
    };

    const mapDaysToStreakLevel = (count) => {
        if (count >= 28) return 5;
        if (count >= 21) return 4;
        if (count >= 14) return 3;
        if (count >= 7) return 2;
        return 1;
    };

    const completedSet = loadCompleted();
    let prevCount = completedSet.size;
    const weekCountBadges = [];

    const renderStatus = ({ allowConfetti = false } = {}) => {
        const count = completedSet.size;
        const pct = Math.round((count / 30) * 100);
        const lvl = mapDaysToStreakLevel(count);
        const lvlInfo = STREAK_LEVELS[lvl] || STREAK_LEVELS[1];

        if (countTextEl) countTextEl.textContent = `${count} / 30 days`;
        if (pctTextEl) pctTextEl.textContent = `${pct}%`;
        if (levelBadgeEl) levelBadgeEl.textContent = `Level ${lvl} · ${lvlInfo.title}`;
        if (progressFillEl) progressFillEl.style.width = `${pct}%`;
        if (progressBarEl) progressBarEl.setAttribute("aria-valuenow", String(count));

        weekCountBadges.forEach(({ week, el }) => {
            const doneInWeek = week.days.filter((d) => completedSet.has(d)).length;
            el.textContent = `${doneInWeek} / ${week.days.length} done`;
        });

        if (milestoneBannerEl) {
            if (count >= 21 && count < 30) {
                milestoneBannerEl.textContent = "21-Day Milestone Unlocked! Three weeks of showing up puts you in the final stage-ready sprint.";
                milestoneBannerEl.hidden = false;
            } else if (count >= 14 && count < 21) {
                milestoneBannerEl.textContent = "14-Day Milestone Unlocked! Nearly halfway—consistent daily reps turn stage nerves into ease.";
                milestoneBannerEl.hidden = false;
            } else if (count >= 7 && count < 14) {
                milestoneBannerEl.textContent = "7-Day Milestone Unlocked! A full week of speaking practice—keep building momentum!";
                milestoneBannerEl.hidden = false;
            } else {
                milestoneBannerEl.hidden = true;
            }
        }

        if (completePanelEl) {
            completePanelEl.hidden = count !== 30;
        }

        if (allowConfetti && prevCount < 30 && count === 30) {
            triggerConfetti(confettiEl, prefersReducedMotion);
        }
        prevCount = count;
    };

    const buildTaskCard = (task) => {
        const isDone = completedSet.has(task.day);
        const card = document.createElement("article");
        card.className = `challenge-card${isDone ? " is-completed" : ""}`;
        card.dataset.day = String(task.day);

        const topRow = document.createElement("div");
        topRow.className = "challenge-card-top";

        const phaseChip = document.createElement("span");
        phaseChip.className = "challenge-phase-chip";
        phaseChip.textContent = task.phase;

        const timeChip = document.createElement("span");
        timeChip.className = "challenge-time-chip";
        timeChip.textContent = task.time;

        topRow.append(phaseChip, timeChip);

        const label = document.createElement("label");
        label.className = "challenge-check-label";
        label.setAttribute("for", `challenge-day-${task.day}`);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "challenge-checkbox";
        checkbox.id = `challenge-day-${task.day}`;
        checkbox.checked = isDone;

        const titleWrap = document.createElement("span");
        titleWrap.className = "challenge-title-wrap";

        const dayNumSpan = document.createElement("span");
        dayNumSpan.className = "challenge-day-num";
        dayNumSpan.textContent = `Day ${task.day}`;

        const titleSpan = document.createElement("span");
        titleSpan.className = "challenge-task-title";
        titleSpan.textContent = task.title;

        titleWrap.append(dayNumSpan, titleSpan);
        label.append(checkbox, titleWrap);

        const descP = document.createElement("p");
        descP.className = "challenge-task-desc";
        descP.textContent = task.howTo;
        if (task.linkHref && task.linkText) {
            descP.append(" ");
            const link = document.createElement("a");
            link.href = task.linkHref;
            link.className = "challenge-inline-link";
            link.textContent = task.linkText;
            descP.appendChild(link);
        }

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                completedSet.add(task.day);
                card.classList.add("is-completed");
            } else {
                completedSet.delete(task.day);
                card.classList.remove("is-completed");
            }
            saveCompleted(completedSet);
            renderStatus({ allowConfetti: true });
        });

        card.append(topRow, label, descP);
        return card;
    };

    // Render 4 collapsible week accordions (Week 1 open by default)
    weeksWrap.innerHTML = "";
    const taskByDay = new Map(CHALLENGE_TASKS.map((t) => [t.day, t]));

    CHALLENGE_WEEKS.forEach((week) => {
        const weekEl = document.createElement("div");
        weekEl.className = `challenge-week${week.defaultOpen ? " is-open" : ""}`;
        weekEl.id = `challenge-${week.id}`;

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "challenge-week-trigger";
        trigger.setAttribute("aria-expanded", String(week.defaultOpen));
        trigger.setAttribute("aria-controls", `challenge-body-${week.id}`);

        const titleSpan = document.createElement("span");
        titleSpan.className = "challenge-week-title";
        titleSpan.textContent = week.title;

        const metaSpan = document.createElement("span");
        metaSpan.className = "challenge-week-meta";

        const countSpan = document.createElement("span");
        countSpan.className = "challenge-week-count";
        weekCountBadges.push({ week, el: countSpan });

        const chevSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chevSvg.setAttribute("class", "challenge-week-chev");
        chevSvg.setAttribute("viewBox", "0 0 24 24");
        chevSvg.setAttribute("fill", "none");
        chevSvg.setAttribute("stroke", "currentColor");
        chevSvg.setAttribute("stroke-width", "2.4");
        chevSvg.setAttribute("stroke-linecap", "round");
        chevSvg.setAttribute("stroke-linejoin", "round");
        chevSvg.setAttribute("aria-hidden", "true");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", "m6 9 6 6 6-6");
        chevSvg.appendChild(path);

        metaSpan.append(countSpan, chevSvg);
        trigger.append(titleSpan, metaSpan);

        const body = document.createElement("div");
        body.className = "challenge-week-body";
        body.id = `challenge-body-${week.id}`;
        body.hidden = !week.defaultOpen;

        const grid = document.createElement("div");
        grid.className = "challenge-grid";
        week.days.forEach((dayNum) => {
            const task = taskByDay.get(dayNum);
            if (task) grid.appendChild(buildTaskCard(task));
        });

        body.appendChild(grid);
        trigger.addEventListener("click", () => {
            const open = trigger.getAttribute("aria-expanded") === "true";
            trigger.setAttribute("aria-expanded", String(!open));
            body.hidden = open;
            weekEl.classList.toggle("is-open", !open);
        });

        weekEl.append(trigger, body);
        weeksWrap.appendChild(weekEl);
    });

    copyBtn?.addEventListener("click", () => {
        const lvl = mapDaysToStreakLevel(completedSet.size);
        const lvlTitle = STREAK_LEVELS[lvl]?.title || "Verifiable Milestone Certificate";
        const summary = `I completed ${completedSet.size}/30 days of InteractUp's 30-Day Confidence Challenge (${lvlTitle})! You don't have to be great to start, but you have to start to be great.`;
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(summary).catch(() => {});
        }
        showToast("Achievement summary copied to clipboard!");
    });

    resetBtn?.addEventListener("click", () => {
        if (resetConfirmEl) resetConfirmEl.hidden = false;
    });

    resetNoBtn?.addEventListener("click", () => {
        if (resetConfirmEl) resetConfirmEl.hidden = true;
        resetBtn?.focus();
    });

    resetYesBtn?.addEventListener("click", () => {
        completedSet.clear();
        saveCompleted(completedSet);
        weeksWrap.querySelectorAll(".challenge-card").forEach((card) => {
            card.classList.remove("is-completed");
            const cb = card.querySelector(".challenge-checkbox");
            if (cb) cb.checked = false;
        });
        if (resetConfirmEl) resetConfirmEl.hidden = true;
        renderStatus({ allowConfetti: false });
        showToast("Challenge progress cleared on this device.");
    });

    renderStatus({ allowConfetti: false });
}

/* --------------------------------------------------------------------------
   20. Interactive Zone 5-Tool Tabs (State-Preserving DOM Display Switch)
   -------------------------------------------------------------------------- */
function initExperienceTabs() {
    const tablist = document.querySelector(".exp-tablist");
    const indicator = document.getElementById("exp-tab-indicator");
    const tabs = Array.from(document.querySelectorAll(".exp-tab"));
    const panels = Array.from(document.querySelectorAll(".exp-tabpanel"));
    if (!tablist || !tabs.length || !panels.length) return;

    const positionIndicator = (activeTab) => {
        if (!indicator || !activeTab) return;
        indicator.style.width = `${activeTab.offsetWidth}px`;
        indicator.style.height = `${activeTab.offsetHeight}px`;
        indicator.style.transform = `translate3d(${activeTab.offsetLeft - 6}px, ${activeTab.offsetTop - 6}px, 0)`;
    };

    const activateTab = (tab) => {
        if (!tab) return;
        const targetId = tab.getAttribute("aria-controls");
        tabs.forEach((t) => {
            const selected = t === tab;
            t.classList.toggle("active", selected);
            t.setAttribute("aria-selected", String(selected));
            t.tabIndex = selected ? 0 : -1;
        });

        panels.forEach((panel) => {
            const isTarget = panel.id === targetId;
            panel.hidden = !isTarget;
            panel.classList.toggle("active", isTarget);
            panel.classList.remove("is-entering");
            if (isTarget) {
                void panel.offsetWidth;
                panel.classList.add("is-entering");
            }
        });

        requestAnimationFrame(() => positionIndicator(tab));
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => activateTab(tab));
        tab.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "Home" || event.key === "End") {
                event.preventDefault();
                let nextIdx = index;
                if (event.key === "ArrowRight") nextIdx = (index + 1) % tabs.length;
                else if (event.key === "ArrowLeft") nextIdx = (index - 1 + tabs.length) % tabs.length;
                else if (event.key === "Home") nextIdx = 0;
                else if (event.key === "End") nextIdx = tabs.length - 1;
                const next = tabs[nextIdx];
                activateTab(next);
                next.focus();
            }
        });
    });

    const targetToTabMap = {
        "speaker-booth": "exp-tab-booth",
        "exp-panel-booth": "exp-tab-booth",
        "script-analyzer": "exp-tab-analyzer",
        "exp-panel-analyzer": "exp-tab-analyzer",
        "circle-quiz": "exp-tab-quiz",
        "exp-panel-quiz": "exp-tab-quiz",
        "streak-ladder": "exp-tab-streak",
        "cert-verifier": "exp-tab-streak",
        "exp-panel-streak": "exp-tab-streak",
        "flashcards": "exp-tab-flashcards",
        "exp-panel-flashcards": "exp-tab-flashcards"
    };

    const syncTabFromId = (rawId) => {
        const cleanId = (rawId || "").replace(/^#/, "");
        const tabId = targetToTabMap[cleanId];
        if (!tabId) return false;
        const tabBtn = document.getElementById(tabId);
        if (tabBtn) activateTab(tabBtn);
        return true;
    };

    document.addEventListener("click", (event) => {
        const anchor = event.target.closest('a[href^="#"]');
        if (!anchor) return;
        const hash = anchor.getAttribute("href");
        if (hash && syncTabFromId(hash)) {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });

    window.addEventListener("hashchange", () => syncTabFromId(location.hash));
    if (location.hash) syncTabFromId(location.hash);

    const initial = tabs.find((t) => t.classList.contains("active")) || tabs[0];
    requestAnimationFrame(() => positionIndicator(initial));
    window.addEventListener("resize", () => {
        const current = tabs.find((t) => t.classList.contains("active")) || tabs[0];
        positionIndicator(current);
    });
}

/* --------------------------------------------------------------------------
   21. Notifications Bar & Header Bell (Single Source: #announcements-grid)
   -------------------------------------------------------------------------- */
const ANNOUNCE_DISMISSED_KEY = "interactup-announce-bar-dismissed";
const NOTIF_READ_KEY = "interactup-notif-read";

function initNotifications(prefersReducedMotion) {
    const bar = document.getElementById("announcement-bar");
    const barText = document.getElementById("announce-bar-text");
    const barView = document.getElementById("announce-bar-view");
    const barClose = document.getElementById("announce-bar-close");

    const wrapper = document.getElementById("notif-wrapper");
    const bellBtn = document.getElementById("notif-bell-btn");
    const badgeEl = document.getElementById("notif-badge");
    const dropdown = document.getElementById("notif-dropdown");
    const listEl = document.getElementById("notif-list");
    const markReadBtn = document.getElementById("notif-mark-read");

    const sourceCards = Array.from(document.querySelectorAll("#announcements-grid .announcement-card"));
    const announcements = sourceCards.map((card, index) => ({
        index,
        card,
        title: card.querySelector("h3")?.textContent?.trim() || "Announcement",
        category: card.querySelector(".announce-cat")?.textContent?.trim() || "Update",
        status: card.querySelector(".announce-status")?.textContent?.trim() || ""
    }));

    // B1: Top Announcement Bar
    if (bar && announcements.length > 0) {
        let dismissed = false;
        try {
            dismissed = localStorage.getItem(ANNOUNCE_DISMISSED_KEY) === "1";
        } catch {}

        if (dismissed) {
            bar.hidden = true;
            document.documentElement.setAttribute("data-announce-dismissed", "true");
        } else if (barText) {
            const first = announcements[0];
            barText.textContent = `${first.title}${first.status ? ` — ${first.status}` : ""}`;
        }

        barClose?.addEventListener("click", () => {
            bar.hidden = true;
            document.documentElement.setAttribute("data-announce-dismissed", "true");
            try {
                localStorage.setItem(ANNOUNCE_DISMISSED_KEY, "1");
            } catch {}
        });

        barView?.addEventListener("click", (event) => {
            event.preventDefault();
            document.getElementById("announcements")?.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });
    }

    // B2: Notification Bell & Dropdown
    if (!wrapper || !bellBtn || !dropdown || !listEl) return;

    let isRead = false;
    try {
        isRead = localStorage.getItem(NOTIF_READ_KEY) === "1";
    } catch {}

    const renderReadState = () => {
        const unreadCount = isRead ? 0 : announcements.length;
        if (badgeEl) {
            badgeEl.textContent = String(unreadCount);
            badgeEl.hidden = unreadCount === 0;
        }
        bellBtn.setAttribute("aria-label", `Notifications (${unreadCount} unread)`);
        listEl.querySelectorAll(".notif-item-btn").forEach((btn) => {
            btn.classList.toggle("is-unread", !isRead);
        });
    };

    const setOpen = (open) => {
        dropdown.hidden = !open;
        bellBtn.setAttribute("aria-expanded", String(open));
    };

    listEl.innerHTML = "";
    announcements.forEach((item) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "notif-item-btn";

        const top = document.createElement("span");
        top.className = "notif-item-top";

        const cat = document.createElement("span");
        cat.className = "notif-item-cat";
        cat.textContent = item.category;

        const status = document.createElement("span");
        status.className = "notif-item-status";
        status.textContent = item.status;

        top.append(cat, status);

        const title = document.createElement("span");
        title.className = "notif-item-title";
        title.textContent = item.title;

        btn.append(top, title);
        btn.addEventListener("click", () => {
            setOpen(false);
            const allFilterBtn = document.querySelector('#announcements .filter-btn[data-filter="all"]');
            if (item.card.hidden && allFilterBtn) {
                allFilterBtn.click();
            }
            const targetSection = document.getElementById("announcements");
            targetSection?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            sourceCards.forEach((c) => c.classList.remove("is-carousel-active"));
            item.card.classList.add("is-carousel-active");
        });

        li.appendChild(btn);
        listEl.appendChild(li);
    });

    renderReadState();

    bellBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        setOpen(dropdown.hidden);
    });

    markReadBtn?.addEventListener("click", () => {
        isRead = true;
        try {
            localStorage.setItem(NOTIF_READ_KEY, "1");
        } catch {}
        renderReadState();
    });

    document.addEventListener("click", (event) => {
        if (!dropdown.hidden && !wrapper.contains(event.target)) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !dropdown.hidden) {
            event.stopPropagation();
            setOpen(false);
            bellBtn.focus();
        }
    });
}

/* --------------------------------------------------------------------------
   22. Scrollable Tab & Filter Bars (Fade Hints + Active Auto-Scroll)
   -------------------------------------------------------------------------- */
function initScrollableTabBars(prefersReducedMotion) {
    const tracks = Array.from(
        document.querySelectorAll(".exp-tablist, .path-tablist, .streak-levels, .tenure-tabs, .filter-group")
    );
    if (!tracks.length) return;

    const updateTrackFade = (track) => {
        const overflow = track.scrollWidth > track.clientWidth + 2;
        if (!overflow) {
            track.classList.remove("can-scroll-left", "can-scroll-right");
            return;
        }
        const canLeft = track.scrollLeft > 4;
        const canRight = track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
        track.classList.toggle("can-scroll-left", canLeft);
        track.classList.toggle("can-scroll-right", canRight);
    };

    const scrollBtnIntoView = (track, btn) => {
        if (track.scrollWidth <= track.clientWidth + 2) return;
        const targetLeft = btn.offsetLeft - (track.clientWidth - btn.offsetWidth) / 2;
        track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    };

    tracks.forEach((track) => {
        track.classList.add("tab-scroll-track");
        updateTrackFade(track);
        track.addEventListener("scroll", () => updateTrackFade(track), { passive: true });
        track.addEventListener("click", (event) => {
            const btn = event.target.closest("button");
            if (!btn) return;
            scrollBtnIntoView(track, btn);
            setTimeout(() => updateTrackFade(track), 280);
        });
        track.addEventListener("keyup", (event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "Home" || event.key === "End") {
                const btn = document.activeElement?.closest("button");
                if (btn && track.contains(btn)) {
                    scrollBtnIntoView(track, btn);
                }
            }
        });
    });

    window.addEventListener("resize", () => {
        tracks.forEach(updateTrackFade);
    });
}
