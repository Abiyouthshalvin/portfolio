import { useCallback, useEffect, useRef, useState } from "react";

/* theme: light by default, remembers the choice */
const THEME_KEY = "theme";
const readTheme = () => { try { return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light"; } catch { return "light"; } };
if (typeof document !== "undefined") document.documentElement.dataset.theme = readTheme();
function useTheme() {
  const [theme, setTheme] = useState(readTheme);
  const toggle = useCallback(() => {
    setTheme((t) => {
      const n = t === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = n;
      try { localStorage.setItem(THEME_KEY, n); } catch { /* storage blocked: still works for this visit */ }
      return n;
    });
  }, []);
  return [theme, toggle];
}
import {
  AnimatePresence, MotionConfig, motion, motionValue, useInView,
  useMotionValueEvent, useScroll, useTransform,
} from "framer-motion";
import "./index.css";

const RESUME = "/Abiyouth_Shalvin_Resume.pdf";
const PHOTO = "/photo.png";

const LINKS = {
  email: "abiyouthshalvin@gmail.com",
  github: "https://github.com/Abiyouthshalvin",
  linkedin: "https://www.linkedin.com/in/abiyouth-shalvin-333014334",
};

// live = website link, code = GitHub link. Leave "" to hide a button.
const PROJECTS = [
  {
    title: "Sanishsoft Company Website",
    text: "Responsive corporate website for a Chennai web design and development company, built during my role at Adot Publishing Services. Multi-page site covering services, products, blog, FAQ, careers and contact, with enquiry forms, call and WhatsApp buttons, testimonials and scroll animations.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "jQuery", "WordPress"],
    live: "https://sanishsoft.com/",
    code: "",
  },
  {
    title: "SayuTech Business Website",
    text: "Responsive business website for a Chennai web design and development company. Service and project showcase with client logos, testimonials, local SEO landing pages and an enquiry form for free quotes.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP"],
    live: "https://www.sayutech.com/web-design-company-in-chennai.php",
    code: "",
  },
  {
    title: "Chennai Company Website",
    text: "Responsive business website for a Chennai company offering web design, advertising and SMS marketing services. Service pages, client showcase, learning center blog and a business directory section, built on WordPress.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript"],
    live: "https://www.chennaicompany.com/",
    code: "",
  },
  {
    title: "Movie Ticket Booking Application",
    text: "Full-stack booking platform with movie browsing, showtime selection and a 4-step booking flow with seat selection and real-time seat availability. Admin and User accounts secured with JWT and role-based permissions.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    live: "https://movie-ticket-booking-abiyouth.vercel.app/",
    code: "https://github.com/Abiyouthshalvin/Movie-Ticket-Booking",
  },
  {
    title: "E-commerce Application",
    text: "Full-stack store with product search, filtering, sorting, cart and order management, plus order history, wishlist and inventory tracking. Admin and Customer roles, Amazon Payment Services, and a MySQL database using joins, foreign keys and stored procedures.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    live: "",
    code: "",
  },
  {
    title: "Hospital Token Management System",
    text: "Full-stack hospital queue system with Staff, Doctor and Admin logins secured with JWT and role-based access. Per-doctor token generation, a live doctor queue dashboard (call next, done, skip) and a public waiting-room display. Admin panel to manage users and reset passwords, with a MongoDB database.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    live: "https://token-system-umber.vercel.app",
    code: "https://github.com/Abiyouthshalvin/Token-System",
  },
];

PROJECTS.forEach((p) => { p.slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); });

/* Optional case-study story. Fill in any of the three in your own words and that section appears on the project's page.
   Leave "" to hide it (nothing is made up for you). */
const STORY = {
  "Sanishsoft Company Website": { problem: "", build: "", result: "" },
  "SayuTech Business Website": { problem: "", build: "", result: "" },
  "Chennai Company Website": { problem: "", build: "", result: "" },
  "Movie Ticket Booking Application": { problem: "", build: "", result: "" },
  "E-commerce Application": { problem: "", build: "", result: "" },
  "Hospital Token Management System": { problem: "", build: "", result: "" },
};

const EXPERIENCE = [
  {
    role: "React JS Developer",
    company: "Adot Publishing Service",
    place: "Chennai, India",
    period: "September 2025 – October 2026",
    points: [
      "Developed and maintained 10+ responsive web pages using React.js, JavaScript (ES6+), HTML5, CSS3 and Bootstrap.",
      "Built 25+ reusable React components and dynamic UI functionality to improve code maintainability.",
      "Integrated RESTful APIs and handled asynchronous data, including loading, error and success states.",
      "Diagnosed and resolved 20+ UI and functional bugs per month, improving usability and cross-browser compatibility.",
      "Implemented responsive layouts for a consistent experience on desktop, tablet and mobile.",
      "Managed code and collaborated with the team using Git and GitHub.",
    ],
    stack: ["React.js", "JavaScript", "Bootstrap", "REST APIs", "Git"],
  },
];


/* Optional: drop a real screenshot in /public/projects/ and set its path here, e.g. "/projects/movie.png".
   Empty = an illustrated preview is drawn instead. */
const SHOTS = {
  "Sanishsoft Company Website": { kind: "site", img: "" },
  "SayuTech Business Website": { kind: "site", img: "" },
  "Chennai Company Website": { kind: "site", img: "" },
  "Movie Ticket Booking Application": { kind: "cinema", img: "" },
  "E-commerce Application": { kind: "shop", img: "" },
  "Hospital Token Management System": { kind: "queue", img: "" },
};

const SKILL_GROUPS = [
  { title: "Frontend", glyph: "</>", hue: "blue", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Redux", "Bootstrap", "jQuery"] },
  { title: "Backend", glyph: "{ }", hue: "violet", items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
  { title: "Database", glyph: "DB", hue: "cyan", items: ["MongoDB", "MySQL"] },
  { title: "Tools", glyph: "$_", hue: "blue", items: ["Git", "GitHub", "VS Code", "MongoDB Compass"] },
  { title: "Also working with", glyph: "+", hue: "violet", items: ["TypeScript", "Material UI", "SQL", "Responsive Design", "Role-Based Access", "Stored Procedures"] },
];

const MERN = [
  { k: "M", name: "MongoDB", text: "Collections, queries and validated documents." },
  { k: "E", name: "Express.js", text: "REST APIs, middleware and JWT-protected routes." },
  { k: "R", name: "React.js", text: "Hooks, reusable components and responsive UI." },
  { k: "N", name: "Node.js", text: "Server logic, role-based access and deployment." },
];

const NAV = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["experience", "Experience"], ["projects", "Projects"], ["contact", "Contact"],
];
const SECTION_IDS = ["home", "about", "skills", "experience", "projects", "process", "contact"];
const EASE = [0.16, 1, 0.3, 1];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (p, a, b) => clamp((p - a) / (b - a));

/* ================= shared hooks ================= */
function useMedia(q) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}
const useReduced = () => useMedia("(prefers-reduced-motion: reduce)");
const useCompact = () => useMedia("(max-width: 820px), (pointer: coarse)");

/* One smoothed pointer for the whole site. Mouse on desktop, touch position on phones. */
const mx = motionValue(0), my = motionValue(0);      // -1..1, eased
const pxv = motionValue(-999), pyv = motionValue(-999); // pixels, eased
const target = { x: 0, y: 0, px: -999, py: -999, seen: false };
let pointerOn = false;
function startPointer() {
  if (pointerOn || typeof window === "undefined") return;
  pointerOn = true;
  const set = (x, y) => {
    if (!target.seen) { target.seen = true; pxv.set(x); pyv.set(y); }
    target.px = x; target.py = y;
    target.x = (x / window.innerWidth) * 2 - 1;
    target.y = (y / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", (e) => set(e.clientX, e.clientY), { passive: true });
  window.addEventListener("touchmove", (e) => { const t = e.touches[0]; if (t) set(t.clientX, t.clientY); }, { passive: true });
  window.addEventListener("touchstart", (e) => { const t = e.touches[0]; if (t) set(t.clientX, t.clientY); }, { passive: true });
  const tick = () => {
    mx.set(mx.get() + (target.x - mx.get()) * 0.07);
    my.set(my.get() + (target.y - my.get()) * 0.07);
    if (target.seen) {
      pxv.set(pxv.get() + (target.px - pxv.get()) * 0.16);
      pyv.set(pyv.get() + (target.py - pyv.get()) * 0.16);
    }
    requestAnimationFrame(tick);
  };
  tick();
}


/* ================= small building blocks ================= */
function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const compact = useCompact();
  const move = (e) => {
    if (compact) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };
  const leave = () => { ref.current.style.transform = ""; };
  return <span ref={ref} className="mag" onPointerMove={move} onPointerLeave={leave}>{children}</span>;
}

function Tilt({ children, className = "", max = 9, zoom = 1.04, active = true }) {
  const ref = useRef(null);
  const compact = useCompact();
  const move = (e) => {
    if (compact || !active) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - y) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const s = ref.current.style;
    s.setProperty("--rx", "0deg"); s.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className={`tilt ${className}`} style={{ "--z": zoom }} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

/* Line-by-line reveal: measures the real wrapped lines and staggers them. */
function Lines({ text, as: Tag = "p", className = "", delay = 0, play, stagger = 0.1 }) {
  const ref = useRef(null);
  const [lines, setLines] = useState(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      let top = null, n = -1;
      const out = [...el.querySelectorAll(".lr-m")].map((w) => {
        if (top === null || Math.abs(w.offsetTop - top) > 4) { top = w.offsetTop; n++; }
        return n;
      });
      setLines((p) => (p && p.join() === out.join() ? p : out));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [text]);
  const on = play === undefined ? seen : play;
  return (
    <Tag ref={ref} className={`lr ${on ? "on" : ""} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="lr-m" aria-hidden="true">
            <span className="lr-w" style={{ transitionDelay: `${delay + (lines ? lines[i] : 0) * stagger}s` }}>{w}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/* Headings where every line is written out explicitly. */
function HeadLines({ lines, as: Tag = "h2", className = "", delay = 0, now }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const on = now === undefined ? seen : now;
  return (
    <Tag ref={ref} className={`hl ${on ? "on" : ""} ${className}`}>
      {lines.map((l, i) => (
        <span className="hl-m" key={i}>
          <span className="hl-l" style={{ transitionDelay: `${delay + i * 0.12}s` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReduced();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!seen || reduce) { if (reduce) setV(to); return; }
    let raf, t0;
    const step = (t) => {
      t0 = t0 ?? t;
      const k = clamp((t - t0) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, reduce]);
  return <span ref={ref}>{v}{suffix}</span>;
}

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 44 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8% 0px" },
  transition: { duration: 0.85, delay: i * 0.08, ease: EASE },
});

function Eyebrow({ n, children }) {
  return <p className="eyebrow"><span>{n}</span><i />{children}</p>;
}

/* drag / swipe for the carousels (mouse + touch), no listeners on the cards themselves */
function useDrag(onStep, threshold = 60) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);
  const moved = useRef(false);
  const stepRef = useRef(onStep);
  stepRef.current = onStep;
  useEffect(() => {
    if (!dragging) return;
    const move = (e) => {
      const d = e.clientX - start.current;
      if (Math.abs(d) > 6) moved.current = true;
      setDx(d);
    };
    const up = (e) => {
      const d = e.clientX - start.current;
      if (Math.abs(d) > threshold) stepRef.current(d < 0 ? 1 : -1);
      setDragging(false); setDx(0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [dragging, threshold]);
  const bind = {
    onPointerDown: (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      start.current = e.clientX; moved.current = false; setDragging(true);
    },
    onClickCapture: (e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } },
  };
  return { dx, dragging, bind };
}




function ProgressBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="progress" style={{ scaleX: scrollYProgress }} />;
}





/* ================= LIQUID FIELD: soft metaballs that melt towards the pointer ================= */
function LiquidField() {
  const ref = useRef(null);
  const reduce = useReduced();
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const S = 5; // render at 1/5 size, the browser smooths it up: cheap and soft
    let W = 0, H = 0, img = null, raf = 0, live = true, last = 0, rgb = [188, 200, 255], themeKey = "";
    const ptr = { x: 0.72, y: 0.45, tx: 0.72, ty: 0.45 };
    const balls = [
      { r: 0.3, fx: 0.00021, fy: 0.00017, px: 0.2, py: 1.3, cx: 0.72, cy: 0.5, ax: 0.1, ay: 0.12 },
      { r: 0.2, fx: 0.00033, fy: 0.00025, px: 2.1, py: 0.4, cx: 0.55, cy: 0.38, ax: 0.14, ay: 0.1 },
      { r: 0.17, fx: 0.00029, fy: 0.00037, px: 4.0, py: 2.2, cx: 0.86, cy: 0.62, ax: 0.08, ay: 0.14 },
      { r: 0.12, fx: 0.00041, fy: 0.00031, px: 1.1, py: 5.0, cx: 0.64, cy: 0.7, ax: 0.12, ay: 0.08 },
    ];
    const resize = () => {
      const r = c.getBoundingClientRect();
      W = Math.max(8, Math.round(r.width / S)); H = Math.max(8, Math.round(r.height / S));
      c.width = W; c.height = H; img = ctx.createImageData(W, H);
    };
    const readColour = () => {
      const key = document.documentElement.dataset.theme || "light";
      if (key === themeKey) return;
      themeKey = key;
      const v = getComputedStyle(c).getPropertyValue("--blob-rgb").trim().split(/\s+/).map(Number);
      if (v.length === 3 && v.every((n) => !Number.isNaN(n))) rgb = v;
    };
    const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const draw = (now) => {
      readColour();
      ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;
      const R = Math.min(W, H * 1.5);
      const pts = balls.map((b) => ({ x: (b.cx + Math.sin(now * b.fx + b.px) * b.ax) * W, y: (b.cy + Math.cos(now * b.fy + b.py) * b.ay) * H, r: b.r * R }));
      pts.push({ x: ptr.x * W, y: ptr.y * H, r: 0.16 * R });
      const d = img.data;
      let i = 0;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++, i += 4) {
          let f = 0;
          for (let k = 0; k < pts.length; k++) { const p = pts[k], dx = x - p.x, dy = y - p.y; f += (p.r * p.r) / (dx * dx + dy * dy + 1); }
          const core = ss(0.9, 1.05, f), halo = ss(0.45, 0.9, f) * 0.32;
          const al = core + (1 - core) * halo;
          d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2]; d[i + 3] = al * 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!live || now - last < 32) return;
      last = now; draw(now);
    };
    const onMove = (e) => {
      const r = c.getBoundingClientRect();
      ptr.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ptr.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };
    resize(); draw(0);
    window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([en]) => { live = en.isIntersecting; }, { threshold: 0 });
    io.observe(c);
    if (!reduce) { window.addEventListener("pointermove", onMove, { passive: true }); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); };
  }, [reduce]);
  return <canvas ref={ref} className="liquid" aria-hidden="true" />;
}

/* The name ripples like liquid when the pointer or the scroll moves fast (SVG displacement, only while moving). */
function useLiquidText(titleRef) {
  const turb = useRef(null), disp = useRef(null);
  const reduce = useReduced();
  useEffect(() => {
    if (reduce) return;
    const el = titleRef.current;
    let raf = 0, energy = 0, lx = 0, ly = 0, ls = window.scrollY, on = false, t0 = performance.now();
    const onMove = (e) => { energy = Math.min(1, energy + Math.hypot(e.clientX - lx, e.clientY - ly) / 220); lx = e.clientX; ly = e.clientY; };
    window.addEventListener("pointermove", onMove, { passive: true });
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const sy = window.scrollY; energy = Math.min(1, energy + Math.abs(sy - ls) / 140); ls = sy;
      energy *= 0.94;
      const want = energy > 0.04 && sy < window.innerHeight * 1.1;
      if (want !== on) { on = want; el.style.filter = on ? "url(#liquid)" : "none"; }
      if (on && disp.current && turb.current) {
        disp.current.setAttribute("scale", String(Math.round(energy * 30)));
        const t = (now - t0) / 1000;
        turb.current.setAttribute("baseFrequency", `${(0.006 + Math.sin(t * 0.7) * 0.002).toFixed(4)} ${(0.018 + Math.cos(t * 0.9) * 0.004).toFixed(4)}`);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); el.style.filter = "none"; };
  }, [reduce, titleRef]);
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="liquid" x="-6%" y="-12%" width="112%" height="124%" colorInterpolationFilters="sRGB">
        <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/* ================= HERO ================= */
function Hero({ ready = true }) {
  const ref = useRef(null);
  const title = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress: sp } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(sp, [0, 1], reduce ? [0, 0] : [0, -110]);
  const o = useTransform(sp, [0, 0.75], reduce ? [1, 1] : [1, 0]);
  const [go, setGo] = useState(false);
  useEffect(() => { if (!ready) return; const t = setTimeout(() => setGo(true), 80); return () => clearTimeout(t); }, [ready]);
  const filter = useLiquidText(title);
  useWeightField(title);
  return (
    <section id="home" ref={ref} className="hx">
      <LiquidField />
      {filter}
      <motion.div className="hx-in wrap" style={{ y, opacity: o }}>
        <div className="hx-top">
          <span>Portfolio, 2026</span>
          <span className="hx-open"><i className="led" /> Open to React JS &amp; MERN roles</span>
          <span>Dubai, UAE</span>
        </div>
        <h1 ref={title} className="hx-name" aria-label="Abiyouth Shalvin">
          <HeadLines as="span" now={go} lines={[<WLetters key="a" text="Abiyouth" />]} delay={0.15} className="hx-l1" />
          <HeadLines as="span" now={go} lines={[<WLetters key="s" text="Shalvin" />]} delay={0.32} className="hx-l2" />
        </h1>
        <div className="hx-bot">
          <motion.p className="hx-role" initial={{ opacity: 0, y: 18 }} animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }} transition={{ delay: 0.8, duration: 0.8, ease: EASE }}>
            Software Developer<br />MERN Stack Developer
          </motion.p>
          <Lines className="hx-p" delay={0.95} play={go}
            text="I build complete, working web products with MongoDB, Express.js, React.js and Node.js. Responsive interfaces, clean REST APIs and secure JWT authentication, shipped from the first sketch to a live deploy." />
          <motion.div className="hx-cta" initial={{ opacity: 0, y: 18 }} animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }} transition={{ delay: 1.25, duration: 0.8, ease: EASE }}>
            <a className="btn primary" href="#projects"><span>View projects</span><b aria-hidden="true">↘</b></a>
            <a className="btn ghost" href={RESUME} download="Abiyouth_Shalvin_Resume.pdf"><span>Résumé</span><b aria-hidden="true">↓</b></a>
          </motion.div>
        </div>
      </motion.div>
      <a className="hx-scroll" href="#about" aria-label="Scroll down to About"><span>Scroll</span><i /></a>
    </section>
  );
}

/* ================= SECTION WRAPPER: liquid wave edge + one-by-one reveal ================= */
const WAVE_A = "M0 120 C 330 8 1110 8 1440 120 L1440 121 L0 121 Z";
const WAVE_B = "M0 120 C 330 120 1110 120 1440 120 L1440 121 L0 121 Z";
function Reveal({ children, tone = "bg" }) {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const d = useTransform(p, [0, 1], reduce ? [WAVE_B, WAVE_B] : [WAVE_A, WAVE_B]);
  return (
    <div ref={ref} className="rv">
      <svg className="rv-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><motion.path d={d} /></svg>
      {children}
    </div>
  );
}

/* ================= TOP BAR + FULL-SCREEN MENU ================= */
const pad2 = (n) => String(n).padStart(2, "0");
function useClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => { try { setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dubai" }).format(new Date())); } catch { setT(""); } };
    f(); const i = setInterval(f, 20000); return () => clearInterval(i);
  }, []);
  return t;
}
const CURTAIN_FLAT = "M0 0 H100 V0 Q50 0 0 0 Z";
const CURTAIN_MID = "M0 0 H100 V62 Q50 96 0 62 Z";
const CURTAIN_FULL = "M0 0 H100 V100 Q50 100 0 100 Z";
const curtain = {
  c: { d: CURTAIN_FLAT, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } },
  o: { d: [CURTAIN_FLAT, CURTAIN_MID, CURTAIN_FULL], transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], times: [0, 0.55, 1] } },
};
function Menu({ onClose, clock }) {
  return (
    <motion.div className="menu2" initial="c" animate="o" exit="c" role="dialog" aria-label="Menu" variants={{ c: { transition: { duration: 0.6 } }, o: {} }}>
      <svg className="m2-curtain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><motion.path variants={curtain} /></svg>
      <div className="m2-in wrap">
        <nav className="m2-links" aria-label="Primary">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={onClose}>
              <motion.span className="m2-row" variants={{ c: { y: "105%" }, o: { y: 0, transition: { delay: 0.45 + i * 0.07, duration: 0.8, ease: EASE } } }}>
                <small>{pad2(i + 1)}</small><span className="m2-t">{label}</span>
              </motion.span>
            </a>
          ))}
        </nav>
        <motion.div className="m2-side" variants={{ c: { opacity: 0 }, o: { opacity: 1, transition: { delay: 0.9, duration: 0.6 } } }}>
          <p><small>Say hello</small><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
          <p><small>Elsewhere</small><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={RESUME} download="Abiyouth_Shalvin_Resume.pdf">Résumé ↓</a></p>
          <p><small>Local time</small><span>Dubai, UAE {clock && `· ${clock}`}</span></p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const clock = useClock();
  const last = useRef(0);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 30);
      setHidden(y > last.current && y > 260);
      last.current = y;
      const line = y + window.innerHeight * 0.4;
      let cur = "home";
      SECTION_IDS.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top + y <= line) cur = id; });
      setActive(cur === "process" ? "projects" : cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  const idx = Math.max(0, NAV.findIndex(([id]) => id === active));
  return (
    <>
      <header className={`topbar ${solid ? "solid" : ""} ${hidden && !open ? "hide" : ""} ${open ? "menu-open" : ""}`}>
        <a className="tb-logo" href="#home" onClick={() => setOpen(false)} aria-label="Abiyouth Shalvin, home"><b>Abiyouth Shalvin</b><sup>®</sup></a>
        <p className="tb-mid" aria-hidden="true"><span>{pad2(idx + 1)}</span><i />{NAV[idx][1]}</p>
        <div className="tb-r">
          <span className="tb-clock">Dubai {clock}</span>
          <button className="tswitch" role="switch" aria-checked={theme === "dark"} onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
            <span className="ts-knob">
              {theme === "dark"
                ? <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" /></svg>
                : <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>}
            </span>
          </button>
          <button className="tb-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            <span>{open ? "Close" : "Menu"}</span><i /><i />
          </button>
        </div>
      </header>
      <AnimatePresence>{open && <Menu onClose={() => setOpen(false)} clock={clock} />}</AnimatePresence>
    </>
  );
}

/* ================= FIRST LOADING ANIMATION =================
   dot > letters fall out of it > name morphs into PORTFOLIO > subtitle > site */
const INTRO_FROM = ["A", "B", "I", "Y", "O", "U", "T", "H", ""];
const INTRO_TO = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];
const STEP_AT = [0, 500, 1100, 2100, 2600, 3700, 5200, 5900]; // ms, one entry per step

function Intro({ onDone }) {
  const [s, setS] = useState(0);
  const [chars, setChars] = useState(INTRO_FROM);
  const [geo, setGeo] = useState(null);
  const word = useRef(null);

  // step timeline
  useEffect(() => {
    const timers = STEP_AT.slice(1).map((t, i) => setTimeout(() => setS(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);
  useEffect(() => { if (s >= 7) onDone(); }, [s, onDone]);

  // measure where each letter sits so it can start from the dot
  useEffect(() => {
    const measure = () => {
      const w = word.current;
      if (!w) return;
      const wr = w.getBoundingClientRect(), mid = wr.left + wr.width / 2;
      setGeo([...w.querySelectorAll(".ch")].map((el) => { const r = el.getBoundingClientRect(); return Math.round(mid - (r.left + r.width / 2)); }));
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // morph the name into PORTFOLIO, one letter at a time
  useEffect(() => {
    if (s !== 4) return;
    const timers = INTRO_TO.map((ch, i) => setTimeout(() => setChars((c) => c.map((x, j) => (j === i ? ch : x))), i * 105));
    return () => timers.forEach(clearTimeout);
  }, [s]);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && onDone();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onDone]);

  const rot = (i, k) => `${((i * 67 + k * 41) % 150) - 75}deg`;
  return (
    <div className={`intro ${s >= 6 ? "out" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="intro-glow" />

      <div className="intro-main">
        <div className="intro-group">
          <div className="intro-word" ref={word}>
            {chars.map((ch, i) => (
              <span key={`${i}-${ch}`}
                className={`ch ${s >= 3 ? "on" : ""} ${s >= 2 && s < 3 && geo ? "fall" : ""} ${s >= 4 && ch !== INTRO_FROM[i] ? "flip" : ""} ${ch === "" ? "empty" : ""}`}
                style={{ "--sx": `${geo ? geo[i] || 0 : 0}px`, "--i": i, "--r0": rot(i, 1), "--r1": rot(i, 2) }}>
                {ch}
              </span>
            ))}
            <i className={`i-dot ${s >= 3 ? "gone" : ""}`} />
            <i className={`i-stem ${s >= 1 ? "show" : ""} ${s >= 2 ? "tumble" : ""}`} />
          </div>
          <p className={`intro-sub ${s >= 5 ? "on" : ""}`}>MERN Stack <em>Developer</em></p>
        </div>
      </div>

      <button className="intro-skip" onClick={onDone}>Skip intro <span aria-hidden="true">→</span></button>
    </div>
  );
}
const introWanted = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (/[?&]intro\b/.test(window.location.search)) return true;
    return !sessionStorage.getItem("intro-seen");
  } catch { return true; }
};




/* ================= SIDEWAYS TEXT ================= */
function Sideways() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(p, [0, 1], reduce ? [0, 0] : ["8%", "-38%"]);
  const b = useTransform(p, [0, 1], reduce ? [0, 0] : ["-45%", "5%"]);
  const c = useTransform(p, [0, 1], reduce ? [0, 0] : ["6%", "-30%"]);
  const row = (t, x, cls) => (
    <motion.div className={`sw-row ${cls}`} style={{ x }}>
      {[0, 1, 2].map((k) => <span key={k}>{t}<i /></span>)}
    </motion.div>
  );
  return (
    <section className="sideways" ref={ref} aria-label="Full stack developer, building digital experiences, creative developer">
      {row("FULL STACK DEVELOPER", a, "")}
      {row("BUILDING DIGITAL EXPERIENCES", b, "out")}
      {row("CREATIVE DEVELOPER", c, "")}
    </section>
  );
}

/* ================= ABOUT: pinned heading + line reveal ================= */
const ABOUT_STAGES = [
  { n: "01", t: "Who I am", s: "MERN developer · Dubai" },
  { n: "02", t: "My path", s: "Experience · education · numbers" },
  { n: "03", t: "How I build", s: "The stack behind every project" },
];

function About() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress: sp } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [stage, setStage] = useState(0);
  useMotionValueEvent(sp, "change", (v) => setStage(Math.min(2, Math.floor(v * 3))));
  const bgX = useTransform(sp, [0, 1], reduce ? [0, 0] : [260, -1100]);
  const fill = useTransform(sp, [0, 1], [0, 1]);
  const S = ABOUT_STAGES[stage];
  return (
    <section id="about" ref={ref} className="about">
      <motion.div className="bg-word" style={{ x: bgX }} aria-hidden="true">DEVELOPER · DEVELOPER</motion.div>
      <div className="wrap pin-grid">
        <div className="pin-left">
          <div className="pin-in">
            <Eyebrow n="01">About</Eyebrow>
            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, y: 46, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -34, filter: "blur(8px)" }} transition={{ duration: 0.55, ease: EASE }}>
                <h2 className="pin-h"><span className="grad">{S.t}</span></h2>
                <p className="pin-s">{S.s}</p>
              </motion.div>
            </AnimatePresence>
            <div className="pin-track" aria-hidden="true">
              <motion.i style={{ scaleY: fill }} />
              {ABOUT_STAGES.map((a, i) => <b key={a.n} className={i <= stage ? "on" : ""} style={{ top: `${i * 50}%` }}>{a.n}</b>)}
            </div>
          </div>
        </div>

        <div className="pin-right">
          <div className="pin-block b1">
            <Lines as="p" className="lead" text="MERN Stack Developer who turns ideas into complete, working products." />
            <FillText className="body" text="I build responsive full-stack apps with MongoDB, Express.js, React.js and Node.js, plus MySQL, with clean REST APIs and secure authentication. I care about the details users feel: fast pages, clear states and layouts that hold up on every screen." />
            <FillText className="body" text="I completed a Diploma and a B.E. in Computer Science, then a MERN stack course at Naresh IT in Hyderabad. From September 2025 to October 2026 I built React interfaces at Adot Publishing Service in Chennai, and I am now based in Dubai." />
            <motion.div {...reveal(1)}>
              <LiquidPhoto src={PHOTO} alt="Portrait of Abiyouth Shalvin" />
            </motion.div>
          </div>

          <div className="pin-block b2">
            <div className="stats">
              {[[1, "+", "Year of experience"], [10, "+", "Responsive pages built"], [25, "+", "React components"], [PROJECTS.length, "", "Projects shipped"]].map(([n, s, l], i) => (
                <motion.div key={l} className="glass stat" {...reveal(i)}>
                  <b><CountUp to={n} suffix={s} /></b><span>{l}</span>
                </motion.div>
              ))}
            </div>
            <ol className="path">
              {[["2019 – 2022", "Diploma in Computer Science", "Morning Star Polytechnic College, Nagercoil"],
                ["2022 – 2025", "B.E. Computer Science Engineering", "Jeppiaar Engineering College, Chennai"],
                ["Apr – Aug 2025", "MERN Stack Course", "Naresh IT, Hyderabad"],
                ["Sep 2025 – Oct 2026", "React JS Developer", "Adot Publishing Service, Chennai"]].map(([y, t, s], i) => (
                <motion.li key={t} className="glass" {...reveal(i)}>
                  <span>{y}</span><div><b>{t}</b><small>{s}</small></div>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="pin-block b3">
            <div className="mern">
              {MERN.map((m, i) => (
                <motion.div key={m.k} {...reveal(i)}>
                  <Tilt className="glass mern-card" max={11}>
                    <b>{m.k}</b><h3>{m.name}</h3><p>{m.text}</p>
                  </Tilt>
                </motion.div>
              ))}
            </div>
            <motion.div className="open glass" {...reveal(1)}>
              <p><i className="led" /> Open to React JS and MERN developer roles</p>
              <Magnetic><a className="btn primary" href="#contact">Say hello <span aria-hidden="true">→</span></a></Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SKILLS: card arc carousel ================= */
function SkillCard({ g, active }) {
  const max = 7, r = 26, C = 2 * Math.PI * r;
  return (
    <div className={`glass skill-card hue-${g.hue} ${active ? "is-active" : ""}`}>
      <div className="sk-top">
        <span className="sk-glyph">{g.glyph}</span>
        <svg className="sk-ring" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r={r} className="trk" />
          <circle cx="32" cy="32" r={r} className="val" style={{ strokeDasharray: C, strokeDashoffset: active ? C * (1 - g.items.length / max) : C }} />
          <text x="32" y="37" textAnchor="middle">{g.items.length}</text>
        </svg>
      </div>
      <h3>{g.title}</h3>
      <ul>
        {g.items.map((it, i) => <li key={it} style={{ "--d": `${i * 0.12}s` }}>{it}</li>)}
      </ul>
    </div>
  );
}

function ArcCarousel({ items }) {
  const [idx, setIdx] = useState(1);
  const n = items.length;
  const go = (d) => setIdx((i) => clamp(i + d, 0, n - 1));
  const { dx, dragging, bind } = useDrag(go, 50);
  const compact = useCompact();
  const R = compact ? 380 : 560, TH = compact ? 30 : 25;
  const gap = compact ? 190 : 250;
  const onKey = (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } };
  return (
    <div className="arc" role="group" aria-roledescription="carousel" aria-label="Skill groups">
      <div className={`arc-view ${dragging ? "drag" : ""}`} tabIndex={0} onKeyDown={onKey} {...bind}>
        <div className="arc-stage">
          {items.map((g, i) => {
            const o = i - idx - dx / gap, a = Math.abs(o);
            const rad = (o * TH * Math.PI) / 180;
            const x = R * Math.sin(rad), z = R * (Math.cos(rad) - 1);
            const s = 1.06 - Math.min(a, 1) * 0.2;
            return (
              <div key={g.title} className="arc-card" aria-hidden={Math.round(a) !== 0}
                style={{ transform: `translate3d(${x}px, ${a * a * 8}px, ${z}px) rotateY(${-o * TH}deg) scale(${s})`, opacity: clamp(1 - a * 0.3, 0, 1), zIndex: 100 - Math.round(a * 10), pointerEvents: a > 2.2 ? "none" : "auto" }}
                onClick={() => setIdx(i)}>
                <SkillCard g={g} active={Math.round(a) === 0} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="car-ctl">
        <button className="arrow" aria-label="Previous skill group" onClick={() => go(-1)} disabled={idx === 0}>←</button>
        <div className="dots">{items.map((g, i) => <button key={g.title} className={i === idx ? "on" : ""} aria-label={`Show ${g.title}`} onClick={() => setIdx(i)} />)}</div>
        <button className="arrow" aria-label="Next skill group" onClick={() => go(1)} disabled={idx === n - 1}>→</button>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="sec skills">
      <div className="wrap">
        <Eyebrow n="02">Technical skills</Eyebrow>
        <HeadLines className="sec-h" lines={["Tools I reach for", "every single day."]} />
        <Lines className="sec-p" text="Drag, swipe or use the arrows. Each card is one part of the stack, from the screen a user touches to the database behind it." />
      </div>
      <ArcCarousel items={SKILL_GROUPS} />
    </section>
  );
}

/* ================= EXPERIENCE: stacking cards ================= */
function StackCard({ i, n, p, children }) {
  const reduce = useReduced();
  const last = i === n - 1;
  const scale = useTransform(p, [i / n, 1], reduce || last ? [1, 1] : [1, 1 - (n - 1 - i) * 0.05 - 0.03]);
  const dim = useTransform(p, [(i + 0.35) / n, 1], reduce || last ? [0, 0] : [0, 0.6]);
  return (
    <motion.div className="stack-item" style={{ "--i": i, scale }}>
      <div className="glass stack-card">{children}</div>
      <motion.span className="stack-dim" style={{ opacity: dim }} aria-hidden="true" />
    </motion.div>
  );
}

function Experience() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const job = EXPERIENCE[0];
  const cards = [
    <>
      <div className="sc-head"><span className="sc-n">01</span><span className="sc-tag">Work experience</span></div>
      <h3>{job.role}</h3>
      <p className="sc-sub">{job.company} · {job.place}</p>
      <p className="sc-when">{job.period}</p>
      <div className="badges">{job.stack.map((s) => <span key={s}>{s}</span>)}</div>
    </>,
    <>
      <div className="sc-head"><span className="sc-n">02</span><span className="sc-tag">What I delivered</span></div>
      <ul className="sc-list">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>
    </>,
    <>
      <div className="sc-head"><span className="sc-n">03</span><span className="sc-tag">Education</span></div>
      <ul className="edu">
        {[["B.E. Computer Science Engineering", "Jeppiaar Engineering College, Chennai", "2022 – 2025"],
          ["Diploma in Computer Science", "Morning Star Polytechnic College, Nagercoil", "2019 – 2022"],
          ["MERN Stack Course", "Naresh IT, Hyderabad", "Apr – Aug 2025"]].map(([t, s, y]) => (
          <li key={t}><span>{y}</span><div><b>{t}</b><small>{s}</small></div></li>
        ))}
      </ul>
    </>,
  ];
  return (
    <section id="experience" className="sec experience">
      <div className="wrap">
        <Eyebrow n="03">Experience &amp; education</Eyebrow>
        <HeadLines className="sec-h" lines={["Where I have", "built and learned."]} />
      </div>
      <div className="wrap stack" ref={ref}>
        {cards.map((c, i) => <StackCard key={i} i={i} n={cards.length} p={p}>{c}</StackCard>)}
      </div>
    </section>
  );
}

/* ================= PROJECTS: focus-frame slider + 3D zoom cards ================= */
function Mock({ kind }) {
  if (kind === "cinema") return (
    <div className="mock cinema">
      <div className="mk-bar"><i /><i /><i /></div>
      <div className="mk-screen" />
      <div className="seats">{Array.from({ length: 40 }, (_, i) => <i key={i} className={[11, 12, 13, 22, 23].includes(i) ? "sel" : [4, 5, 17, 18, 30, 31, 32].includes(i) ? "taken" : ""} />)}</div>
    </div>
  );
  if (kind === "shop") return (
    <div className="mock shop">
      <div className="mk-bar"><i /><i /><i /></div>
      <div className="mk-search" />
      <div className="tiles">{Array.from({ length: 6 }, (_, i) => <div key={i}><span /><b /><em /></div>)}</div>
    </div>
  );
  if (kind === "queue") return (
    <div className="mock queue">
      <div className="mk-bar"><i /><i /><i /></div>
      <div className="now"><small>NOW SERVING</small><b>A-024</b></div>
      <div className="next"><span>A-025</span><span>A-026</span><span>A-027</span></div>
    </div>
  );
  return (
    <div className="mock site">
      <div className="mk-bar"><i /><i /><i /></div>
      <div className="mk-hero"><b /><b /><em /></div>
      <div className="mk-cards"><i /><i /><i /></div>
    </div>
  );
}

function ProjectCard({ p, active }) {
  const shot = SHOTS[p.title] || { kind: "site", img: "" };
  return (
    <Tilt className="p3d" active={active} max={8} zoom={1.045}>
      <div className="glass p-card">
        <div className="p-shot">
          {shot.img ? <img src={shot.img} alt={`${p.title} preview`} loading="lazy" /> : <Mock kind={shot.kind} />}
          <span className="p-tag">{shot.img ? "Screenshot" : "Preview"}</span>
        </div>
        <h3>{p.title}</h3>
        <Lines className="p-text" text={p.text} play={active} stagger={0.07} />
        <div className="badges">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="p-links">
          {p.live && <a className="btn primary sm" href={p.live} target="_blank" rel="noreferrer" tabIndex={active ? 0 : -1}>Live demo ↗</a>}
          {p.code && <a className="btn glass sm" href={p.code} target="_blank" rel="noreferrer" tabIndex={active ? 0 : -1}>GitHub ↗</a>}
          <a className="btn ghost sm" href={`#/project/${p.slug}`} tabIndex={active ? 0 : -1}>Case study →</a>
        </div>
      </div>
      <span className="p-floor" aria-hidden="true" />
    </Tilt>
  );
}

/* ===== project index: hover a row and a rippling preview follows the pointer ===== */
function ProjectIndex() {
  const theme = useThemeName();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const [hov, setHov] = useState(-1);
  const last = useRef(0);
  const pv = useRef(null);
  const energy = useRef(0);
  const P = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  if (hov >= 0) last.current = hov;
  useEffect(() => {
    if (!fine || hov < 0) return undefined;
    let raf = 0;
    const loop = () => {
      const q = P.current, dx = q.tx - q.x, dy = q.ty - q.y;
      q.x += dx * 0.14; q.y += dy * 0.14;
      energy.current = Math.min(1, Math.hypot(dx, dy) / 90);
      if (pv.current) pv.current.style.transform = `translate3d(${q.x}px, ${q.y}px, 0) translate(-50%, -50%) rotate(${clamp(dx / 45, -1, 1) * 7}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [fine, hov >= 0]);
  const art = makeArt(PROJECTS[last.current], last.current, theme);
  const enter = (i, e) => { const q = P.current; if (hov < 0) { q.x = q.tx = e.clientX; q.y = q.ty = e.clientY; } setHov(i); };
  const move = (e) => { P.current.tx = e.clientX; P.current.ty = e.clientY; };
  return (
    <div className="wrap pi">
      <p className="eyebrow"><span>All</span><i />Project index</p>
      <ul className="pi-list" onPointerMove={fine ? move : undefined} onPointerLeave={() => setHov(-1)}>
        {PROJECTS.map((p, i) => (
          <li key={p.slug}>
            <a className={`pi-row ${hov === i ? "on" : ""}`} href={`#/project/${p.slug}`} onPointerEnter={fine ? (e) => enter(i, e) : undefined} onFocus={() => setHov(i)} onBlur={() => setHov(-1)}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <b>{p.title}</b>
              <em>{p.stack.slice(0, 3).join(" · ")}</em>
              <i aria-hidden="true">↗</i>
            </a>
          </li>
        ))}
      </ul>
      {fine && (
        <div ref={pv} className={`fp ${hov >= 0 ? "on" : ""}`} aria-hidden="true">
          <LiquidCanvas source={SHOTS[PROJECTS[last.current].title]?.img || art} className="fp-cv" energyRef={energy} active={hov >= 0} />
        </div>
      )}
    </div>
  );
}

/* ===== projects: pinned section that slides sideways as you scroll (native swipe on phones / short screens) ===== */
function Projects() {
  const n = PROJECTS.length;
  const reduce = useReduced();
  const small = useMedia("(max-width: 900px), (pointer: coarse), (max-height: 700px)");
  const native = small || reduce;
  const pin = useRef(null), track = useRef(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    if (native) return undefined;
    const m = () => { const t = track.current; if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth)); };
    m();
    const ro = new ResizeObserver(m);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", m);
    document.fonts?.ready.then(m);
    const t = setTimeout(m, 600);
    return () => { ro.disconnect(); window.removeEventListener("resize", m); clearTimeout(t); };
  }, [native]);
  const { scrollYProgress: p } = useScroll({ target: pin, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const bar = useTransform(p, [0, 1], [0, 1]);
  const head = (
    <div className="wrap hs-head">
      <Eyebrow n="04">Featured projects</Eyebrow>
      <HeadLines className="sec-h sm" lines={["Things I have", "shipped."]} />
    </div>
  );
  return (
    <section id="projects" className="sec projects">
      {native ? (
        <>
          {head}
          <div className="hs-native" role="group" aria-label="Featured projects">
            {PROJECTS.map((pr) => <div className="hs-card" key={pr.slug}><ProjectCard p={pr} active /></div>)}
          </div>
        </>
      ) : (
        <div ref={pin} className="hs-pin" style={{ height: `calc(100svh + ${dist}px)` }}>
          <div className="hs-sticky">
            {head}
            <motion.div ref={track} className="hs-track" style={{ x }}>
              {PROJECTS.map((pr) => <div className="hs-card" key={pr.slug}><ProjectCard p={pr} active /></div>)}
            </motion.div>
            <div className="hs-bar" aria-hidden="true"><motion.i style={{ scaleX: bar }} /><span>Scroll →</span></div>
          </div>
        </div>
      )}
      <ProjectIndex />
    </section>
  );
}

/* ================= DEVELOPMENT PROCESS: scroll-triggered demo ================= */
const STEPS = [
  { k: "01", t: "UI/UX Design", d: "Wireframes, spacing and a colour system before any code." },
  { k: "02", t: "Frontend Development", d: "Reusable React components with state and responsive layouts." },
  { k: "03", t: "API Integration", d: "Fetch calls with loading, error and success states." },
  { k: "04", t: "Backend Development", d: "Express routes, middleware and JWT-protected endpoints." },
  { k: "05", t: "Database Connection", d: "MongoDB collections, queries and validated documents." },
  { k: "06", t: "Testing and Deployment", d: "Check, build and ship: Vercel for the UI, Render for the API." },
];
const LOGS = [
  ["$ sketch layout", "✓ tokens: colour, type, spacing"],
  ["$ npm run dev", "VITE ready · localhost:5173"],
  ["GET /api/movies", "→ 200 OK · JSON"],
  ["verifyJWT ✓", "role: user · next()"],
  ["MongoDB connected", "✓ collection: movies"],
  ["$ vite build", "✓ live on Vercel + Render"],
];
const CODE_FE = `function MovieCard({ movie }) {
  const [booked, setBooked] = useState(false);

  return (
    <article className="card">
      <h3>{movie.title}</h3>
      <button onClick={() => setBooked(true)}>
        {booked ? "Booked ✓" : "Book seats"}
      </button>
    </article>
  );
}`;
const CODE_API = `const res = await fetch("/api/movies", {
  headers: { Authorization: \`Bearer \${token}\` },
});
if (!res.ok) throw new Error("Request failed");
const movies = await res.json();`;
const CODE_BE = `router.get("/movies", verifyJWT, async (req, res) => {
  const movies = await db
    .collection("movies")
    .find()
    .toArray();
  res.json(movies);
});`;
const CODE_DB = `const client = new MongoClient(process.env.MONGO_URI);
await client.connect();
const db = client.db("cinema");
// collections: users, movies, bookings`;

const KW = new Set(["const", "let", "await", "async", "return", "function", "import", "from", "new", "if", "throw"]);
function Code({ text }) {
  const parts = text.split(/(\/\/.*$|`[^`]*`|"[^"]*"|\b\d+\b|<\/?[A-Za-z][\w.]*|\b[A-Za-z_]+\b)/m).filter((x) => x !== "");
  return (
    <pre className="code"><code>
      {parts.map((s, i) => {
        let c = "";
        if (s.startsWith("//")) c = "cm";
        else if (/^["`]/.test(s)) c = "st";
        else if (KW.has(s)) c = "kw";
        else if (/^<\/?[A-Za-z]/.test(s)) c = "tg";
        else if (/^\d+$/.test(s)) c = "nm";
        else if (/^[A-Z]/.test(s)) c = "cl";
        return c ? <span key={i} className={c}>{s}</span> : s;
      })}
      <span className="caret" />
    </code></pre>
  );
}
const typed = (t, p) => t.slice(0, Math.floor(t.length * clamp(p)));

function StageDesign({ p }) {
  const fill = ramp(p, 0.45, 0.8);
  return (
    <div className="st st-design">
      <div className={`wf ${fill > 0.02 ? "filled" : ""}`} style={{ "--f": fill }}>
        <div className="wf-nav" style={{ opacity: ramp(p, 0, 0.12) }}><i /><span /><span /><span /></div>
        <div className="wf-hero" style={{ opacity: ramp(p, 0.1, 0.25) }}><b /><b /><em /></div>
        <div className="wf-cards">{[0, 1, 2].map((i) => <div key={i} style={{ opacity: ramp(p, 0.22 + i * 0.07, 0.38 + i * 0.07) }} />)}</div>
      </div>
      <div className="tokens" style={{ opacity: ramp(p, 0.5, 0.75) }}>
        <span style={{ background: "#2563EB" }} /><span style={{ background: "#7C3AED" }} /><span style={{ background: "#60A5FA" }} />
        <b>Aa</b><small>Type · spacing · colour</small>
      </div>
    </div>
  );
}
function StageFront({ p }) {
  const done = p > 0.9;
  return (
    <div className="st st-front">
      <Code text={typed(CODE_FE, p / 0.75)} />
      <div className="live" style={{ opacity: ramp(p, 0.7, 0.85), transform: `translateY(${(1 - ramp(p, 0.7, 0.85)) * 16}px)` }}>
        <small>Rendered output</small>
        <div className="live-card"><h4>Interstellar</h4><span className={done ? "ok" : ""}>{done ? "Booked ✓" : "Book seats"}</span></div>
      </div>
    </div>
  );
}
function StageApi({ p }) {
  const req = ramp(p, 0.12, 0.5), res = ramp(p, 0.55, 0.9);
  return (
    <div className="st st-api">
      <Code text={typed(CODE_API, p / 0.5)} />
      <div className="wire">
        <div className="node"><b>React</b><small>:5173</small></div>
        <div className="line">
          <i />
          {req > 0 && req < 1 && <span className="pkt req" style={{ left: `${req * 100}%` }}>GET</span>}
          {res > 0 && res < 1 && <span className="pkt res" style={{ left: `${(1 - res) * 100}%` }}>200</span>}
        </div>
        <div className="node alt"><b>Express</b><small>:5000</small></div>
      </div>
      <pre className="json" style={{ opacity: ramp(p, 0.8, 0.95) }}>{`[{ "title": "Interstellar", "seats": 48 }]`}</pre>
    </div>
  );
}
function StageBack({ p }) {
  const chain = ["Request", "CORS", "verifyJWT", "Route", "Response"];
  const at = Math.floor(ramp(p, 0.3, 0.95) * chain.length);
  return (
    <div className="st st-back">
      <Code text={typed(CODE_BE, p / 0.6)} />
      <div className="chain">{chain.map((c, i) => <span key={c} className={i < at ? "on" : ""}>{c}</span>)}</div>
    </div>
  );
}
function StageDb({ p }) {
  const on = p > 0.45;
  return (
    <div className="st st-db">
      <Code text={typed(CODE_DB, p / 0.5)} />
      <div className="dbstat"><i className={on ? "on" : ""} /> {on ? "connected to MongoDB" : "connecting…"}</div>
      <div className="docs">
        {["users", "movies", "bookings"].map((c, i) => (
          <div key={c} className="coll" style={{ opacity: ramp(p, 0.5 + i * 0.1, 0.65 + i * 0.1), transform: `translateY(${(1 - ramp(p, 0.5 + i * 0.1, 0.65 + i * 0.1)) * 18}px)` }}>
            <b>{c}</b><span>{"{ _id, … }"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function StageDeploy({ p }) {
  const list = ["Test API routes and auth", "Check layouts on mobile and desktop", "Run the production build", "Deploy the UI to Vercel", "Deploy the API to Render"];
  const done = Math.floor(ramp(p, 0.05, 0.85) * list.length + 0.001);
  return (
    <div className="st st-deploy">
      <ul>{list.map((l, i) => <li key={l} className={i < done ? "ok" : ""}><i>{i < done ? "✓" : ""}</i>{l}</li>)}</ul>
      <div className="bar"><i style={{ width: `${ramp(p, 0.05, 0.9) * 100}%` }} /></div>
      <div className={`live-badge ${p > 0.93 ? "on" : ""}`}><i /> Live</div>
    </div>
  );
}
const STAGES = [StageDesign, StageFront, StageApi, StageBack, StageDb, StageDeploy];

function Process() {
  const ref = useRef(null);
  const { scrollYProgress: sp } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [st, setSt] = useState({ i: 0, p: 0 });
  useMotionValueEvent(sp, "change", (v) => {
    const t = clamp(v, 0, 0.9999) * STEPS.length;
    const i = Math.floor(t), p = Math.round((t - i) * 50) / 50;
    setSt((o) => (o.i === i && o.p === p ? o : { i, p }));
  });
  const Stage = STAGES[st.i];
  const fillW = useTransform(sp, [0, 1], ["0%", "100%"]);
  const log = LOGS[st.i];
  return (
    <section id="process" ref={ref} className="process" style={{ "--n": STEPS.length }}>
      <div className="proc-sticky">
        <div className="wrap proc-grid">
          <div className="proc-left">
            <Eyebrow n="05">Development process</Eyebrow>
            <HeadLines className="sec-h sm" lines={["From idea", "to live."]} />
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.k} className={i === st.i ? "on" : i < st.i ? "past" : ""}>
                  <span>{s.k}</span>
                  <div><b>{s.t}</b><small>{s.d}</small></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="proc-right">
            <div className="pipe" aria-hidden="true">
              <i className="pipe-line"><motion.b style={{ width: fillW }} /></i>
              {STEPS.map((s, i) => <span key={s.k} className={i <= st.i ? "on" : ""} style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }} />)}
            </div>
            <div className="win glass" role="img" aria-label={`Step ${st.i + 1}: ${STEPS[st.i].t}`}>
              <div className="win-bar"><i /><i /><i /><span>{STEPS[st.i].t}</span></div>
              <AnimatePresence mode="wait">
                <motion.div key={st.i} className="win-body" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                  <Stage p={st.p} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="fw fw-term glass" aria-hidden="true"><small>terminal</small><p>{log[0]}</p><p className="g">{log[1]}</p></div>
            <div className="fw fw-step glass" aria-hidden="true"><small>step</small><b>{STEPS[st.i].k}<em>/06</em></b></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT ================= */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const check = (name, v) => {
  v = v.trim();
  if (name === "name" && !v) return "Enter your name so I know who to reply to.";
  if (name === "email" && !v) return "Enter your email so I can reply.";
  if (name === "email" && !EMAIL_RE.test(v)) return "Check your email. It should look like name@example.com.";
  if (name === "message" && !v) return "Write a short message so I know how to help.";
  return "";
};

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };
  const onBlur = (e) => setErrors((p) => ({ ...p, [e.target.name]: check(e.target.name, e.target.value) }));

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    ["name", "email", "message"].forEach((k) => (next[k] = check(k, form[k])));
    setErrors(next);
    if (Object.values(next).some(Boolean)) { setStatus({ type: "error", text: "Fix the marked fields, then send again." }); return; }
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (!endpoint) { setStatus({ type: "error", text: `The form is not available right now. Email me at ${LINKS.email}.` }); return; }
    try {
      setSending(true); setStatus({ type: "", text: "" });
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error("fail");
      setStatus({ type: "success", text: "Message sent. I will reply soon." });
      setForm({ name: "", email: "", message: "", website: "" }); setErrors({});
    } catch {
      setStatus({ type: "error", text: `Your message did not send. Try again, or email me at ${LINKS.email}.` });
    } finally { setSending(false); }
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${name}`}>{label}</label>
      {props.area
        ? <textarea id={`f-${name}`} name={name} rows="4" value={form[name]} onChange={onChange} onBlur={onBlur} aria-invalid={!!errors[name]} />
        : <input id={`f-${name}`} name={name} type={props.type || "text"} autoComplete={props.ac} value={form[name]} onChange={onChange} onBlur={onBlur} aria-invalid={!!errors[name]} />}
      <AnimatePresence>
        {errors[name] && <motion.p className="field-error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>{errors[name]}</motion.p>}
      </AnimatePresence>
    </div>
  );

  return (
    <form className="form glass" onSubmit={submit} noValidate>
      <input name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0 }} />
      {field("name", "Name", { ac: "name" })}
      {field("email", "Email", { type: "email", ac: "email" })}
      {field("message", "Message", { area: true })}
      <Magnetic><button className="btn primary" type="submit" aria-busy={sending}>{sending ? "Sending message" : "Send message"}</button></Magnetic>
      <p className={`status ${status.type}`} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}

function Contact() {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--cx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };
  return (
    <section id="contact" ref={ref} className="sec contact" onPointerMove={move}>
      <div className="wrap">
        <Eyebrow n="06">Contact</Eyebrow>
        <HeadLines className="sec-h big" lines={["Let's build", "something."]} />
        <div className="contact-grid">
          <div>
            <Lines className="sec-p" text="Open to React JS and MERN developer roles. Send a message or reach me here." />
            <ul className="links">
              <motion.li {...reveal(0)}><span>Email</span><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></motion.li>
              <motion.li {...reveal(1)}><span>GitHub</span><a href={LINKS.github} target="_blank" rel="noreferrer">Abiyouthshalvin ↗</a></motion.li>
              <motion.li {...reveal(2)}><span>LinkedIn</span><a href={LINKS.linkedin} target="_blank" rel="noreferrer">abiyouth-shalvin ↗</a></motion.li>
              <motion.li {...reveal(3)}><span>Location</span><b>Dubai, UAE</b></motion.li>
            </ul>
            <div className="c-btns">
              <Magnetic><a className="btn primary" href={`mailto:${LINKS.email}`}>Email me</a></Magnetic>
              <Magnetic><a className="btn glass" href={RESUME} download="Abiyouth_Shalvin_Resume.pdf">Download resume ↓</a></Magnetic>
            </div>
          </div>
          <motion.div {...reveal(1)}><ContactForm /></motion.div>
        </div>
      </div>
    </section>
  );
}

/* ================= THEME NAME (for canvases that need to know) ================= */
function useThemeName() {
  const [t, setT] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    const mo = new MutationObserver(() => setT(document.documentElement.dataset.theme || "light"));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return t;
}

/* ================= LIQUID CANVAS: WebGL image with a water ripple =================
   source: an image URL or a <canvas>. hover mode (default): ripples spread from the pointer.
   energyRef + active: ripples driven by an external 0..1 value (used by the floating preview). */
const GL_VERT = "attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }";
const GL_FRAG = `precision mediump float;
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uScale; uniform vec2 uMouse; uniform float uStr; uniform float uTime; uniform float uAspect;
void main(){
  vec2 uv = vUv; vec2 d = uv - uMouse; d.x *= uAspect; float r = length(d);
  float wave = sin(r * 34.0 - uTime * 5.5) * exp(-r * 3.0) * uStr;
  vec2 dir = d / (r + 0.0001);
  vec2 off = dir * wave * 0.045; off.x /= uAspect;
  off += vec2(sin(uv.y * 10.0 + uTime * 2.0), cos(uv.x * 10.0 + uTime * 2.3)) * 0.005 * uStr;
  vec2 q = (uv + off - 0.5) * uScale + 0.5;
  vec2 ca = dir * 0.008 * uStr; ca.x /= uAspect;
  vec4 c = texture2D(uTex, q);
  gl_FragColor = vec4(texture2D(uTex, q + ca).r, c.g, texture2D(uTex, q - ca).b, 1.0);
}`;

function LiquidCanvas({ source, className = "", alt = "", energyRef = null, active = false }) {
  const cv = useRef(null);
  const fb = useRef(null);
  const S = useRef(null);
  const [fallback, setFallback] = useState(false);
  const reduce = useReduced();

  useEffect(() => {
    const c = cv.current;
    const gl = c.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) { setFallback(true); return undefined; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, GL_VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, GL_FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { setFallback(true); return undefined; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const u = { tex: U("uTex"), scale: U("uScale"), mouse: U("uMouse"), str: U("uStr"), time: U("uTime"), aspect: U("uAspect") };
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const st = { gl, ia: 1, has: false, mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, str: 0, hover: false, speed: 0, raf: 0, active: false, t0: performance.now() };
    S.current = st;
    const draw = () => {
      if (!st.has) return;
      const w = c.width, h = c.height, ca = w / h;
      const sc = ca > st.ia ? [1, st.ia / ca] : [ca / st.ia, 1];
      gl.uniform1i(u.tex, 0);
      gl.uniform2f(u.scale, sc[0], sc[1]);
      gl.uniform2f(u.mouse, st.mx, st.my);
      gl.uniform1f(u.str, st.str);
      gl.uniform1f(u.time, (performance.now() - st.t0) / 1000);
      gl.uniform1f(u.aspect, ca);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = () => {
      st.raf = 0;
      const e = energyRef ? energyRef.current : 0;
      const target = st.hover ? 0.55 + Math.min(0.9, st.speed) : st.active ? 0.25 + Math.min(1, e) * 0.9 : 0;
      st.str += (target - st.str) * 0.12;
      st.mx += (st.tx - st.mx) * 0.2; st.my += (st.ty - st.my) * 0.2;
      st.speed *= 0.9;
      draw();
      if (st.hover || st.active || st.str > 0.004) st.raf = requestAnimationFrame(frame);
    };
    st.kick = () => { if (!st.raf) st.raf = requestAnimationFrame(frame); };
    st.draw = draw;
    st.upload = (src) => {
      const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
      if (!w || !h) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      st.ia = w / h; st.has = true; draw();
    };
    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      c.width = Math.max(2, Math.round(r.width * dpr)); c.height = Math.max(2, Math.round(r.height * dpr));
      gl.viewport(0, 0, c.width, c.height); draw();
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(c);
    const move = (e) => {
      const r = c.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width, ny = 1 - (e.clientY - r.top) / r.height;
      st.speed = Math.min(1, st.speed + Math.hypot(nx - st.tx, ny - st.ty) * 6);
      st.tx = nx; st.ty = ny; st.hover = true; st.kick();
    };
    const leave = () => { st.hover = false; st.kick(); };
    if (!reduce) { c.addEventListener("pointermove", move); c.addEventListener("pointerleave", leave); }
    return () => { ro.disconnect(); c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); cancelAnimationFrame(st.raf); S.current = null; };
  }, [reduce, energyRef]);

  useEffect(() => { const st = S.current; if (st) { st.active = active && !reduce; if (st.active) st.kick(); } }, [active, reduce]);

  useEffect(() => {
    let dead = false;
    const apply = (src) => {
      const st = S.current;
      if (st) st.upload(src);
      else if (fb.current) { // 2D fallback: draw "cover"
        const c = fb.current, g = c.getContext("2d"), w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
        const r = c.getBoundingClientRect(); c.width = r.width; c.height = r.height;
        const s = Math.max(c.width / w, c.height / h);
        g.drawImage(src, (c.width - w * s) / 2, (c.height - h * s) / 2, w * s, h * s);
      }
    };
    if (typeof source === "string") {
      const im = new Image(); if (/^https?:\/\//.test(source) && !source.startsWith(location.origin)) im.crossOrigin = "anonymous";
      im.onload = () => { if (!dead) apply(im); };
      im.src = source;
    } else if (source) apply(source);
    return () => { dead = true; };
  }, [source, fallback]);

  if (fallback) return <canvas ref={fb} className={className} role="img" aria-label={alt} />;
  return <canvas ref={cv} className={className} role="img" aria-label={alt} />;
}

/* A drawn "poster" for a project (used until you add a real screenshot in SHOTS). */
const artCache = new Map();
function makeArt(p, i, theme) {
  const key = `${p.slug}-${theme}`;
  if (artCache.has(key)) return artCache.get(key);
  const W = 900, H = 580;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const dark = theme === "dark";
  const bg = dark ? "#0A0A0A" : "#F7F7F7", ink = dark ? "#FFFFFF" : "#000000", mute = dark ? "#A3A3A3" : "#555555", acc = dark ? "#6F86FF" : "#1D3BFF", line = dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.18)";
  const serif = '"Instrument Serif", Georgia, serif', mono = '"JetBrains Mono", ui-monospace, monospace';
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = line; g.fillRect(0, 56, W, 2);
  g.lineWidth = 2.5; g.strokeStyle = mute;
  [0, 1, 2].forEach((k) => { g.beginPath(); g.arc(36 + k * 24, 29, 7, 0, Math.PI * 2); g.stroke(); });
  let host = "local project"; try { if (p.live) host = new URL(p.live).host; } catch { /* keep default */ }
  g.fillStyle = mute; g.font = `500 18px ${mono}`; g.textBaseline = "middle"; g.fillText(host, 140, 29);
  g.textAlign = "right"; g.font = `italic 400 330px ${serif}`; g.textBaseline = "alphabetic";
  g.strokeStyle = acc; g.lineWidth = 3; g.globalAlpha = 0.55; g.strokeText(String(i + 1).padStart(2, "0"), W - 36, H - 40); g.globalAlpha = 1;
  g.textAlign = "left"; g.fillStyle = ink; g.font = `400 70px ${serif}`;
  const words = p.title.split(" "), lines = []; let cur = "";
  words.forEach((w) => { const t = cur ? `${cur} ${w}` : w; if (g.measureText(t).width > W - 120 && cur) { lines.push(cur); cur = w; } else cur = t; });
  lines.push(cur);
  lines.slice(0, 3).forEach((l, k) => g.fillText(l, 56, 170 + k * 74));
  const ty = 170 + Math.min(lines.length, 3) * 74;
  g.fillStyle = acc; g.fillRect(56, ty - 22, 72, 7);
  g.font = `500 19px ${mono}`; g.textBaseline = "middle";
  let x = 56, y = H - 120;
  p.stack.slice(0, 6).forEach((s) => {
    const w = g.measureText(s).width + 32;
    if (x + w > W - 56) { x = 56; y += 50; }
    g.strokeStyle = line; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x, y - 19, w, 38, 19) : g.rect(x, y - 19, w, 38); g.stroke();
    g.fillStyle = ink; g.fillText(s, x + 16, y + 1); x += w + 10;
  });
  artCache.set(key, c);
  return c;
}

/* ================= PHOTO in a melting blob + ripple ================= */
function LiquidPhoto({ src, alt }) {
  const ref = useRef(null);
  const reduce = useReduced();
  const coarse = useMedia("(pointer: coarse)");
  useEffect(() => {
    if (reduce || coarse) return undefined;
    const el = ref.current;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0, live = false;
    const io = new IntersectionObserver(([en]) => { live = en.isIntersecting; if (live && !raf) raf = requestAnimationFrame(loop); });
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.5), -1, 1);
    };
    function loop() {
      raf = 0;
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      el.style.setProperty("--bx", `${(x * 26).toFixed(2)}px`);
      el.style.setProperty("--by", `${(y * 20).toFixed(2)}px`);
      el.style.setProperty("--br", `${(x * 4).toFixed(2)}deg`);
      if (live) raf = requestAnimationFrame(loop);
    }
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [reduce, coarse]);
  return (
    <div ref={ref} className="blob-wrap">
      <div className="blob">
        <LiquidCanvas source={src} alt={alt} className="blob-cv" />
      </div>
    </div>
  );
}

/* ================= TEXT THAT FILLS AS YOU SCROLL ================= */
function FillWord({ p, a, b, children }) {
  const o = useTransform(p, [a, b], [0.16, 1]);
  return <><motion.span className="ff-w" style={{ opacity: o }} aria-hidden="true">{children}</motion.span>{" "}</>;
}
function FillText({ text, className = "" }) {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.92", "end 0.5"] });
  const words = text.split(" "), n = words.length;
  if (reduce) return <p className={`ff ${className}`}>{text}</p>;
  return (
    <p ref={ref} className={`ff ${className}`} aria-label={text}>
      {words.map((w, i) => <FillWord key={i} p={p} a={(i / n) * 0.82} b={(i / n) * 0.82 + 0.18}>{w}</FillWord>)}
    </p>
  );
}

/* ================= HERO NAME: letters get heavier near the pointer ================= */
function WLetters({ text }) {
  return <span className="wl-wrap" aria-hidden="true">{[...text].map((ch, i) => <span className="wl" key={i}>{ch}</span>)}</span>;
}
function useWeightField(titleRef) {
  const reduce = useReduced();
  const coarse = useMedia("(pointer: coarse)");
  useEffect(() => {
    if (reduce || coarse) return undefined;
    const root = titleRef.current;
    let raf = 0, px = -9999, py = -9999, cache = [], vals = [], alive = false;
    const measure = () => {
      cache = [...root.querySelectorAll(".wl")].map((el) => { const r = el.getBoundingClientRect(); return { el, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; });
      if (vals.length !== cache.length) vals = cache.map(() => 0);
    };
    const loop = () => {
      raf = 0; let any = false;
      const sy = window.scrollY;
      if (sy > window.innerHeight) { alive = false; return; }
      cache.forEach((c, i) => {
        const d = Math.hypot(px - c.cx, py - (c.cy - (sy - (c.sy0 ?? sy))));
        const want = clamp(1 - d / 420);
        vals[i] += (want * want - vals[i]) * 0.14;
        if (vals[i] > 0.003) any = true; else vals[i] = 0;
        c.el.style.setProperty("--w", vals[i].toFixed(3));
      });
      if (any || px > -9000) { raf = requestAnimationFrame(loop); alive = true; } else alive = false;
    };
    const onMove = (e) => { if (window.scrollY > window.innerHeight) return; px = e.clientX; py = e.clientY; if (!raf) { measure(); cache.forEach((c) => { c.sy0 = window.scrollY; }); raf = requestAnimationFrame(loop); } };
    const onLeave = () => { px = -9999; py = -9999; };
    measure();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); window.removeEventListener("resize", measure); };
  }, [reduce, coarse, titleRef]);
}

/* ================= PAGE TRANSITIONS: liquid curtain between sections / pages ================= */
const bus = { go: null };
const jumpTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: y, behavior: "instant" });
};
const COV = ["M0 0 H100 V0 Q50 0 0 0 Z", "M0 0 H100 V62 Q50 96 0 62 Z", "M0 0 H100 V100 Q50 100 0 100 Z"];
const UNC = ["M0 0 Q50 0 100 0 V100 H0 Z", "M0 62 Q50 96 100 62 V100 H0 Z", "M0 100 Q50 100 100 100 V100 H0 Z"];
function PageCurtain() {
  const [phase, setPhase] = useState("idle");
  const job = useRef(null);
  useEffect(() => {
    bus.go = (fn) => { if (job.current) return; job.current = fn; setPhase("cover"); };
    return () => { bus.go = null; };
  }, []);
  if (phase === "idle") return null;
  const ease = [0.76, 0, 0.24, 1];
  return (
    <svg className="pg-curtain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {phase === "cover" && (
        <motion.path key="c" initial={{ d: COV[0] }} animate={{ d: COV }} transition={{ duration: 0.7, ease, times: [0, 0.55, 1] }}
          onAnimationComplete={() => { const f = job.current; job.current = null; if (f) f(); setPhase("reveal"); }} />
      )}
      {phase === "reveal" && (
        <motion.path key="r" initial={{ d: UNC[0] }} animate={{ d: UNC }} transition={{ duration: 0.75, delay: 0.1, ease, times: [0, 0.45, 1] }}
          onAnimationComplete={() => setPhase("idle")} />
      )}
    </svg>
  );
}

/* ================= SMOOTH SCROLL (inertia). Set SMOOTH_SCROLL to false to use the browser's normal scrolling. ================= */
const SMOOTH_SCROLL = true;
function useSmoothScroll() {
  const reduce = useReduced();
  const coarse = useMedia("(pointer: coarse)");
  useEffect(() => {
    if (!SMOOTH_SCROLL || reduce || coarse) return undefined;
    let target = window.scrollY, cur = target, raf = 0, running = false;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const tick = () => {
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.5) { cur = target; running = false; }
      window.scrollTo({ top: cur, behavior: "instant" });
      raf = running ? requestAnimationFrame(tick) : 0;
    };
    const inScrollable = (el) => {
      while (el && el !== document.body && el !== document.documentElement) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
        el = el.parentElement;
      }
      return false;
    };
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (document.body.style.overflow === "hidden") return;
      if (inScrollable(e.target)) return;
      e.preventDefault();
      if (!running) { target = window.scrollY; cur = target; }
      const dy = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = clamp(target + dy, 0, max());
      if (!running) { running = true; raf = requestAnimationFrame(tick); }
    };
    const onScroll = () => { if (!running) { target = window.scrollY; cur = target; } };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("wheel", onWheel); window.removeEventListener("scroll", onScroll); };
  }, [reduce, coarse]);
}

/* ================= CASE STUDY PAGE ================= */
function CaseStudy({ slug, go }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i];
  const theme = useThemeName();
  const root = useRef(null);
  const energy = useRef(0);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    root.current?.focus();
    const esc = (e) => e.key === "Escape" && go("#/close");
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [go]);
  if (!p) return null;
  const n = PROJECTS.length, next = PROJECTS[(i + 1) % n], story = STORY[p.title] || {};
  const shot = SHOTS[p.title] || {};
  const points = p.text.split(/(?<=\.)\s+/).filter(Boolean);
  const kind = p.stack.some((s) => /node|express|mongo|mysql|php/i.test(s)) && p.stack.some((s) => /react/i.test(s)) ? "Full-stack application" : p.stack.some((s) => /php|node/i.test(s)) ? "Web application" : "Website";
  const art = shot.img || makeArt(p, i, theme);
  return (
    <div className="case" ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`${p.title} case study`}>
      <div className="case-bar">
        <a href="#/close" className="case-back">← Back to portfolio</a>
        <span>Case study {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <a href="#/close" className="case-x" aria-label="Close case study">Close ✕</a>
      </div>
      <article className="wrap case-in">
        <p className="eyebrow"><span>{String(i + 1).padStart(2, "0")}</span><i />{kind}</p>
        <h1 className="case-h">{p.title}</h1>
        <dl className="case-meta">
          <div><dt>Type</dt><dd>{kind}</dd></div>
          <div><dt>Built with</dt><dd>{p.stack.slice(0, 3).join(", ")}{p.stack.length > 3 ? ` +${p.stack.length - 3}` : ""}</dd></div>
          <div><dt>Links</dt><dd>{[p.live && "Live site", p.code && "Source code"].filter(Boolean).join(" · ") || "Not public"}</dd></div>
        </dl>
        <div className="case-art"><LiquidCanvas source={art} alt={`${p.title} preview`} className="case-cv" energyRef={energy} /></div>
        <div className="case-grid">
          <section><h2>Overview</h2><p className="case-p">{p.text}</p></section>
          <section><h2>Highlights</h2><ul className="case-ul">{points.map((t) => <li key={t}>{t}</li>)}</ul></section>
          {story.problem && <section><h2>The problem</h2><p className="case-p">{story.problem}</p></section>}
          {story.build && <section><h2>How I built it</h2><p className="case-p">{story.build}</p></section>}
          {story.result && <section><h2>The result</h2><p className="case-p">{story.result}</p></section>}
          <section><h2>Built with</h2><div className="badges">{p.stack.map((s) => <span key={s}>{s}</span>)}</div></section>
        </div>
        <div className="case-links">
          {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noreferrer"><span>Open live site</span><b aria-hidden="true">↗</b></a>}
          {p.code && <a className="btn ghost" href={p.code} target="_blank" rel="noreferrer"><span>View source</span><b aria-hidden="true">↗</b></a>}
        </div>
        <a className="case-next" href={`#/project/${next.slug}`}><small>Next project</small><span>{next.title} →</span></a>
      </article>
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(introWanted);
  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem("intro-seen", "1"); } catch { /* ignore */ }
    setIntro(false);
  }, []);
  useEffect(() => { startPointer(); }, []);
  useSmoothScroll();
  const reduceMotion = useReduced();
  const readSlug = () => { const m = window.location.hash.match(/^#\/project\/([\w-]+)/); return m && PROJECTS.some((p) => p.slug === m[1]) ? m[1] : null; };
  const [slug, setSlug] = useState(readSlug);
  useEffect(() => { const pop = () => setSlug(readSlug()); window.addEventListener("popstate", pop); return () => window.removeEventListener("popstate", pop); }, []);
  const run = useCallback((to) => {
    if (to.startsWith("#/project/")) { window.history.pushState({}, "", to); setSlug(to.slice(10)); return; }
    if (window.location.hash.startsWith("#/project/")) window.history.pushState({}, "", window.location.pathname + window.location.search);
    setSlug(null);
    if (to !== "#/close") jumpTo(to.slice(1));
  }, []);
  const go = useCallback((to) => { if (reduceMotion || !bus.go) run(to); else bus.go(() => run(to)); }, [run, reduceMotion]);
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href^='#']");
      if (!a) return;
      const h = a.getAttribute("href");
      if (!h || h === "#") return;
      e.preventDefault();
      go(h);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go]);
  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [intro]);
  return (
    <MotionConfig reducedMotion="user">
      {intro && <Intro onDone={finishIntro} />}
      <PageCurtain />
      {slug && <CaseStudy key={slug} slug={slug} go={go} />}
      <ProgressBar />
      <Nav />
      <main>
        <Hero ready={!intro} />
        <Sideways />
        <Reveal tone="bg"><About /></Reveal>
        <Reveal tone="bg"><Skills /></Reveal>
        <Reveal tone="bg"><Experience /></Reveal>
        <Reveal tone="bg"><Projects /></Reveal>
        <Reveal tone="bg"><Process /></Reveal>
        <Reveal tone="bg"><Contact /></Reveal>
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <span><i className="led" /> © 2026 Abiyouth Shalvin</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </MotionConfig>
  );
}