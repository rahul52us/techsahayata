import { Check, Image as ImageIcon, Sparkles, Video, Wand2, Zap } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type RefObject } from "react";
import SectionHeading from "../common/SectionHeading";

const sceneMain = "/assets/scene-main.jpg";
const cardCat = "/assets/card-cat.jpg";
const cardSkater = "/assets/card-skater.jpg";
const cardDragon = "/assets/card-dragon.jpg";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type Phase = "typing" | "rendering" | "done";
type Mode = "video" | "image";
type Pointer = { x: number; y: number; active: boolean };

const SCENES = [
  {
    src: sceneMain,
    alt: "Cartoon scene of two friends cycling with a puppy",
    prompt: "Two friends are cycling on the street",
    caption: "neighborhood street comes alive with",
    accent: "color",
  },
  {
    src: cardCat,
    alt: "Cartoon cat in a garden",
    prompt: "A sleepy cat naps in a sunny garden",
    caption: "golden light warms the",
    accent: "garden",
  },
  {
    src: cardDragon,
    alt: "Cartoon dragon and princess",
    prompt: "A friendly dragon meets a brave princess",
    caption: "a quiet kingdom wakes up with",
    accent: "magic",
  },
] as const;

const STEPS = ["Paste a script.", "Pick a style.", "Click Generate."];

const CHARACTERS = [
  ["Knight", "A shiny-armored knight with a round helmet"],
  ["Princess", "A confident and athletic princess"],
  ["Dragon", "A big, adorable dragon with expressive eyes"],
] as const;

/* -------------------------------------------------------------------------- */
/*  Live background: drifting network with data packets + cursor links        */
/* -------------------------------------------------------------------------- */

function TechNetworkBackground({
  pointerRef,
  paused,
  reduceMotion,
}: {
  pointerRef: RefObject<Pointer>;
  paused: boolean;
  reduceMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; phase: number };
    type Packet = { a: number; b: number; t: number; speed: number };

    const LINK = 150;
    const CURSOR_LINK = 190;
    const MAX_PACKETS = 10;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let spawnAt = 0;
    let nodes: Node[] = [];
    const edges: [number, number][] = [];
    const packets: Packet[] = [];

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const p = pointerRef.current;

      // Move nodes
      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -10) n.x = w + 10;
          if (n.x > w + 10) n.x = -10;
          if (n.y < -10) n.y = h + 10;
          if (n.y > h + 10) n.y = -10;

          if (p?.active) {
            const dx = p.x - n.x;
            const dy = p.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d < CURSOR_LINK && d > 1) {
              const pull = (1 - d / CURSOR_LINK) * 0.00006 * dt;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
        }
      }

      // Links between nodes
      edges.length = 0;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.3;
            ctx.strokeStyle = `rgba(37,99,235,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
            edges.push([i, j]);
          }
        }
      }

      // Cursor links
      if (p?.active) {
        for (const n of nodes) {
          const d = Math.hypot(p.x - n.x, p.y - n.y);
          if (d < CURSOR_LINK) {
            ctx.strokeStyle = `rgba(14,165,233,${(1 - d / CURSOR_LINK) * 0.6})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
        ctx.strokeStyle = "rgba(14,165,233,0.5)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Nodes
      for (const n of nodes) {
        ctx.fillStyle = n.hub ? "rgba(37,99,235,0.8)" : "rgba(37,99,235,0.5)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          const pulse = (Math.sin(now / 700 + n.phase) + 1) / 2;
          ctx.strokeStyle = `rgba(56,189,248,${0.35 * (1 - pulse)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 2 + pulse * 9, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Data packets travelling along links
      if (!reduceMotion) {
        if (now > spawnAt && packets.length < MAX_PACKETS && edges.length) {
          const [a, b] = edges[Math.floor(Math.random() * edges.length)];
          const flip = Math.random() > 0.5;
          packets.push({
            a: flip ? b : a,
            b: flip ? a : b,
            t: 0,
            speed: 0.0006 + Math.random() * 0.0006,
          });
          spawnAt = now + 350 + Math.random() * 500;
        }

        for (let k = packets.length - 1; k >= 0; k--) {
          const pk = packets[k];
          pk.t += pk.speed * dt;
          if (pk.t >= 1) {
            packets.splice(k, 1);
            continue;
          }
          const na = nodes[pk.a];
          const nb = nodes[pk.b];
          const t0 = Math.max(0, pk.t - 0.14);
          const hx = na.x + (nb.x - na.x) * pk.t;
          const hy = na.y + (nb.y - na.y) * pk.t;
          const tx = na.x + (nb.x - na.x) * t0;
          const ty = na.y + (nb.y - na.y) * t0;

          ctx.lineWidth = 2;
          ctx.strokeStyle = "rgba(14,165,233,0.55)";
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          ctx.shadowColor = "rgba(14,165,233,0.9)";
          ctx.shadowBlur = 10;
          ctx.fillStyle = "rgba(56,189,248,1)";
          ctx.beginPath();
          ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.lineWidth = 1;
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(90, Math.max(26, (w * h) / 18000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.03,
        vy: (Math.random() - 0.5) * 0.03,
        r: 1.2 + Math.random() * 1.1,
        hub: Math.random() < 0.12,
        phase: Math.random() * Math.PI * 2,
      }));
      packets.length = 0;
      if (reduceMotion) draw(0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    if (!reduceMotion && !paused) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [paused, reduceMotion, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Floating side cards                                                       */
/* -------------------------------------------------------------------------- */

function FloatingCard({
  src,
  alt,
  className,
  rotate,
  delay,
  depth,
  rx,
  ry,
}: {
  src: string;
  alt: string;
  className: string;
  rotate: number;
  delay: number;
  depth: number;
  rx: MotionValue<number>;
  ry: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(ry, (v: number) => v * depth);
  const y = useTransform(rx, (v: number) => -v * depth);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: rotate * 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ x, y }}
      className={className}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 5 + delay * 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.07 }}
        className="overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-[0_18px_45px_rgba(37,99,235,0.18)] ring-1 ring-sky-100/80"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          width={512}
          height={640}
        />
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export default function LaptopScreenSection2() {
  const stageRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<Pointer>({ x: 0, y: 0, active: false });
  const reduceMotion = !!useReducedMotion();
  const inView = useInView(stageRef, { amount: 0.1 });

  // Parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rx = useSpring(rawX, { stiffness: 90, damping: 18 });
  const ry = useSpring(rawY, { stiffness: 90, damping: 18 });

  const laptopRotateX = useTransform(rx, (v: number) => 8 - v * 0.5);
  const laptopRotateY = useTransform(ry, (v: number) => -9 + v * 0.7);

  // Screen sheen follows the tilt
  const sheenX = useTransform(ry, (v: number) => 50 + v * 2.5);
  const sheen = useMotionTemplate`radial-gradient(60% 80% at ${sheenX}% 0%, rgba(255,255,255,0.3), transparent 70%)`;

  // Interactive demo state
  const [sceneIdx, setSceneIdx] = useState(0);
  const [typed, setTyped] = useState<string>(SCENES[0].prompt);
  const [phase, setPhase] = useState<Phase>("done");
  const [mode, setMode] = useState<Mode>("video");
  const [activeChar, setActiveChar] = useState(0);
  const idxRef = useRef(0);
  const typedRef = useRef<string>(SCENES[0].prompt);

  const scene = SCENES[sceneIdx];

  useEffect(() => {
    if (reduceMotion || !inView) return;

    let alive = true;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const show = (s: string) => {
      typedRef.current = s;
      setTyped(s);
    };

    (async () => {
      setSceneIdx(idxRef.current);
      setPhase("done");
      show(SCENES[idxRef.current].prompt);

      while (alive) {
        // Hold the finished scene
        await sleep(3400);
        if (!alive) return;

        // Erase current prompt
        const full = typedRef.current;
        for (let n = full.length - 1; n >= 0 && alive; n--) {
          show(full.slice(0, n));
          await sleep(14);
        }
        if (!alive) return;

        // Type the next prompt
        idxRef.current = (idxRef.current + 1) % SCENES.length;
        const next = SCENES[idxRef.current];
        setPhase("typing");
        for (let c = 1; c <= next.prompt.length && alive; c++) {
          show(next.prompt.slice(0, c));
          await sleep(38);
        }
        await sleep(300);
        if (!alive) return;

        // Render
        setPhase("rendering");
        await sleep(1700);
        if (!alive) return;
        setSceneIdx(idxRef.current);
        setPhase("done");
      }
    })();

    return () => {
      alive = false;
    };
  }, [inView, reduceMotion]);

  const onMove = (e: ReactMouseEvent) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    rawY.set(((e.clientX - rect.left) / rect.width - 0.5) * 20);
    rawX.set(((e.clientY - rect.top) / rect.height - 0.5) * 20);
  };

  const onLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex w-full flex-col items-center overflow-hidden bg-transparent px-3 pb-16 pt-14 text-slate-900 sm:min-h-screen sm:px-4 sm:pb-32 sm:pt-20"
    >
      {/* Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37, 99, 235, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.28) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(70% 55% at 50% 35%, black, transparent)",
        }}
      />

      {/* Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.26) 0%, rgba(59, 130, 246, 0.18) 38%, rgba(255, 255, 255, 0) 72%)",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-24 size-[360px] rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.2), transparent 70%)" }}
        animate={reduceMotion ? undefined : { x: [0, 70, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[-6rem] bottom-1/4 size-[400px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.2), transparent 70%)" }}
        animate={reduceMotion ? undefined : { x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Live network */}
      <TechNetworkBackground pointerRef={pointerRef} paused={!inView} reduceMotion={reduceMotion} />

      {/* Header */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center space-y-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/75 px-3 py-1.5 text-xs font-extrabold tracking-tight text-blue-900 shadow-[0_10px_30px_rgba(37,99,235,0.12)] backdrop-blur-md sm:px-4 sm:text-sm"
        >
          <Sparkles className="size-4 text-blue-500" />
          <span className="text-slate-900">Toon</span>
          <span className="bg-gradient-to-r from-blue-500 via-sky-500 to-blue-600 bg-clip-text font-black text-transparent">
            Bee
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="max-w-2xl"
        >
          <SectionHeading
            title="AI-powered storytelling for"
            highlight="cartoon videos"
            theme="dark"
          />
        </motion.div>

        <p className="text-sm font-medium text-gray-400 sm:text-base">
          You don&apos;t create videos. You describe them.
        </p>

        {/* Steps */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-y-2 pt-2"
        >
          {STEPS.map((step, i) => (
            <div key={step} className="flex items-center">
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 py-1.5 pr-3.5 pl-1.5 text-xs font-bold text-slate-800 shadow-[0_10px_25px_rgba(37,99,235,0.14)] backdrop-blur-md"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-sky-500 text-[10px] font-black text-white">
                  {i + 1}
                </span>
                {step}
              </motion.div>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="relative mx-1.5 hidden h-px w-7 overflow-hidden bg-blue-200 sm:block"
                >
                  <motion.span
                    className="absolute inset-y-0 w-3 bg-gradient-to-r from-transparent via-sky-500 to-transparent"
                    animate={reduceMotion ? undefined : { x: [-12, 28] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
                  />
                </span>
              )}
            </div>
          ))}
        </motion.div> */}
      </div>

      {/* Stage */}
      <div
        className="relative z-10 mx-auto mt-14 flex w-full max-w-6xl justify-center sm:mt-28"
        style={{ perspective: "1600px" }}
      >
        <FloatingCard
          src={cardCat}
          alt="Cartoon cat in a garden"
          rotate={-11}
          delay={0.1}
          depth={2.2}
          rx={rx}
          ry={ry}
          className="absolute top-10 -left-2 z-20 hidden w-32 sm:block sm:w-40 md:-left-6 md:w-48"
        />
        <FloatingCard
          src={cardSkater}
          alt="Cartoon boy skating"
          rotate={13}
          delay={0.2}
          depth={2.6}
          rx={rx}
          ry={ry}
          className="absolute -top-10 right-0 z-20 hidden w-32 sm:block sm:w-40 md:-right-4 md:w-48"
        />
        <FloatingCard
          src={cardDragon}
          alt="Cartoon dragon and princess"
          rotate={8}
          delay={0.35}
          depth={3.2}
          rx={rx}
          ry={ry}
          className="absolute -right-2 bottom-0 z-30 hidden w-32 md:block md:w-44"
        />

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            rotateX: laptopRotateX,
            rotateY: laptopRotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative z-10 w-full max-w-3xl"
        >
          {/* Mode panel */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{ z: 70 }}
            className="absolute -top-12 left-2 z-30 hidden rounded-2xl border border-blue-200/80 bg-white/85 p-3 text-left shadow-[0_18px_40px_rgba(37,99,235,0.16)] backdrop-blur-md sm:left-8 sm:block"
          >
            <p className="mb-2 text-xs font-bold text-blue-700">Create Something Amazing</p>
            <div className="flex items-center gap-2">
              {(
                [
                  ["video", "Video", Video],
                  ["image", "Image", ImageIcon],
                ] as const
              ).map(([key, label, Icon]) => {
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    aria-pressed={active}
                    className={`flex min-w-[58px] flex-col items-center rounded-xl border px-3 py-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      active
                        ? "border-blue-300 bg-blue-50 shadow-sm"
                        : "border-sky-100 bg-white hover:border-blue-200 hover:bg-blue-50/60"
                    }`}
                  >
                    <Icon className={`size-4 ${active ? "text-blue-600" : "text-slate-500"}`} />
                    <span
                      className={`mt-1 text-[10px] font-bold ${active ? "text-blue-700" : "text-slate-500"}`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Prompt bubble */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            style={{ z: 90 }}
            className="absolute bottom-10 -left-3 z-30 hidden items-end gap-2 sm:-left-16 sm:flex"
          >
            <div className="flex min-h-[3.25rem] w-[230px] items-center rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_18px_40px_rgba(37,99,235,0.16)] backdrop-blur-md sm:w-[250px]">
              <p className="text-xs font-semibold leading-snug text-slate-800 sm:text-sm">
                {typed}
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 animate-pulse bg-blue-500"
                />
              </p>
            </div>
            <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-sky-500 text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)]">
              {phase === "rendering" && (
                <span className="absolute inset-0 animate-ping rounded-xl bg-sky-400/50" />
              )}
              <Wand2 className="relative size-4" />
            </div>
          </motion.div>

          {/* Laptop lid */}
          <div className="relative mx-auto rounded-t-[1.1rem] border-2 border-b-0 border-slate-700 bg-[linear-gradient(180deg,#0f2042_0%,#081229_100%)] p-1.5 shadow-[0_28px_55px_rgba(15,23,42,0.32)] sm:rounded-t-[1.6rem] sm:p-2.5">
            <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/20" />
            <div className="relative flex aspect-16/10 w-full flex-col overflow-hidden rounded-xl border border-blue-100 bg-slate-50">
              {/* Toolbar */}
              <div className="relative border-b border-blue-100 bg-white/90">
                <div className="flex items-center justify-between px-3 py-1.5 text-[10px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block size-2 rounded-full bg-red-400" />
                    <span className="inline-block size-2 rounded-full bg-blue-400" />
                    <span className="inline-block size-2 rounded-full bg-sky-400" />
                  </div>

                  <div className="hidden items-center gap-1.5 font-semibold text-slate-600 sm:flex">
                    {phase === "typing" && <span>Writing prompt…</span>}
                    {phase === "rendering" && (
                      <>
                        <span className="inline-block size-2.5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
                        <span>{mode === "video" ? "Rendering frames…" : "Rendering image…"}</span>
                      </>
                    )}
                    {phase === "done" && (
                      <>
                        <Check className="size-3 text-sky-600" />
                        <span>{mode === "video" ? "Ready · MP4" : "Ready · PNG"}</span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 rounded bg-blue-50 px-2 py-0.5 font-mono text-blue-700">
                      <Zap className="size-3" /> 4,511
                    </span>
                    <span className="flex size-4 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-sky-500 text-[9px] font-bold text-white">
                      P
                    </span>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-100/70">
                  <motion.div
                    key={phase}
                    initial={{ width: phase === "done" ? "100%" : "0%" }}
                    animate={{ width: phase === "typing" ? "0%" : "100%" }}
                    transition={{ duration: phase === "rendering" ? 1.6 : 0.2, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-blue-500 to-sky-400"
                  />
                </div>
              </div>

              {/* Canvas area */}
              <div className="relative w-full flex-1 overflow-hidden bg-slate-100">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={sceneIdx}
                    src={scene.src}
                    alt={scene.alt}
                    width={1280}
                    height={800}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: sheen }} />

                {/* Render overlay */}
                <AnimatePresence>
                  {phase === "rendering" && (
                    <motion.div
                      key="render"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 overflow-hidden bg-slate-900/25 backdrop-blur-[3px]"
                    >
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, rgba(125,211,252,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.5) 1px, transparent 1px)",
                          backgroundSize: "28px 28px",
                        }}
                      />
                      <motion.div
                        className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-sky-300/50 to-transparent"
                        animate={{ top: ["-15%", "105%"] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-3 flex justify-center px-2">
                  <motion.div
                    key={sceneIdx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: phase === "rendering" ? 0 : 1, y: 0 }}
                    transition={{ duration: 0.4, delay: phase === "rendering" ? 0 : 0.35 }}
                    className="rounded-full border border-white/70 bg-white/90 px-4 py-1.5 text-[10px] whitespace-nowrap text-slate-800 shadow-[0_14px_35px_rgba(37,99,235,0.16)] backdrop-blur-md sm:text-xs"
                  >
                    {scene.caption}{" "}
                    <span className="rounded bg-gradient-to-r from-blue-500 to-sky-500 px-1 font-bold text-white">
                      {scene.accent}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Characters */}
              <div className="grid grid-cols-3 gap-2 border-t border-blue-100 bg-white/90 p-2 text-[10px]">
                {CHARACTERS.map(([name, desc], i) => {
                  const active = activeChar === i;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setActiveChar(i)}
                      aria-pressed={active}
                      className={`rounded border p-1.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-blue-500 ${
                        active
                          ? "border-blue-400 bg-white shadow-[0_6px_16px_rgba(37,99,235,0.18)]"
                          : "border-sky-100 bg-blue-50/60 hover:border-blue-300 hover:bg-white"
                      }`}
                    >
                      <p className="flex items-center gap-1 font-bold text-slate-800">
                        <span
                          className={`size-1.5 rounded-full transition-colors ${active ? "bg-sky-500" : "bg-slate-300"}`}
                        />
                        {name}
                      </p>
                      <p className="truncate text-[8px] text-slate-500">{desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Laptop base */}
          <div className="relative -left-[5%] flex w-[110%] justify-center rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-400/80 pb-1 shadow-[0_25px_45px_rgba(15,23,42,0.22)]">
            <div className="h-4 w-full rounded-b-2xl bg-gradient-to-b from-slate-400 to-slate-500/70 sm:h-5" />
            <div className="absolute top-0 h-1.5 w-24 rounded-b-lg bg-white/40" />
          </div>
          <div
            aria-hidden
            className="mx-auto h-16 w-3/4 rounded-[50%] blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(56,189,248,0.2) 40%, rgba(255,255,255,0) 72%)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}