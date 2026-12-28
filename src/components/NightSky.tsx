import { useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme";

const MAX_STARS = 320;
/** One star for this many square pixels of screen. */
const AREA_PER_STAR = 6500;
/** Lets stars leave the screen completely before they wrap around. */
const EDGE = 12;

/** Positions are fractions of the screen, so they work at any size. */
const stars = Array.from({ length: MAX_STARS }, () => {
  // Cubing makes most stars small and only a few large.
  const size = Math.random() ** 3;
  return {
    x: Math.random(),
    y: Math.random(),
    radius: 0.6 + size * 1.2,
    glows: size > 0.45,
    brightness: 0.45 + Math.random() * 0.3 + size * 0.25,
    // Pixels per second. Larger stars look closer, so they move faster.
    speed: 3 + size * 7,
    twinkleSpeed: 0.5 + Math.random() * 1.5,
    twinkleStart: Math.random() * Math.PI * 2,
  };
});

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** One falling star. Positions are fractions of the screen, distances are pixels. */
const createFallingStar = (startsAt: number) => {
  const toLeft = Math.random() < 0.5;
  const slope = between(0.35, 0.75);
  return {
    startsAt,
    // Starts on one side and falls towards the other, so it stays on screen.
    x: toLeft ? between(0.45, 1) : between(0, 0.55),
    y: between(0.08, 0.5),
    angle: toLeft ? Math.PI - slope : slope,
    distance: between(260, 480),
    tail: between(110, 190),
    seconds: between(0.8, 1.3),
  };
};

const CLOUD_WIDTH = 384;
const CLOUD_HEIGHT = 160;
/**
 * The same cloud image drawn twice, so the shapes change as they drift.
 * Higher opacities make the text in front too hard to read.
 */
const cloudLayers = [
  { size: 1.3, speed: 7, start: 0, opacity: 0.15 },
  { size: 1.9, speed: 12, start: 500, opacity: 0.1 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/** Thin, streaky clouds, drawn once. The left and right edges join up. */
const createClouds = (color: string) => {
  const clouds = document.createElement("canvas");
  clouds.width = CLOUD_WIDTH;
  clouds.height = CLOUD_HEIGHT;
  const ctx = clouds.getContext("2d");
  if (!ctx) return clouds;

  const grid = Array.from({ length: 64 * 64 }, () => Math.random());
  /** Smooth random values that repeat every `period` columns. */
  const noise = (x: number, y: number, period: number) => {
    const column = Math.floor(x);
    const row = Math.floor(y);
    const at = (dx: number, dy: number) =>
      grid[((row + dy) & 63) * 64 + ((column + dx) % period)];
    const fx = smooth(x - column);
    const fy = smooth(y - row);
    const top = at(0, 0) + (at(1, 0) - at(0, 0)) * fx;
    const bottom = at(0, 1) + (at(1, 1) - at(0, 1)) * fx;
    return top + (bottom - top) * fy;
  };

  const image = ctx.createImageData(CLOUD_WIDTH, CLOUD_HEIGHT);
  for (let py = 0; py < CLOUD_HEIGHT; py++) {
    const v = py / CLOUD_HEIGHT;
    const fade = smooth(1 - v);
    for (let px = 0; px < CLOUD_WIDTH; px++) {
      const u = px / CLOUD_WIDTH;
      // Bend the rows so the streaks curve instead of lying flat.
      const bend = v + 0.12 * Math.sin(u * Math.PI * 2) + 0.2 * noise(u * 4, v * 3, 4);
      let density = 0;
      for (let octave = 0; octave < 4; octave++) {
        const detail = 2 ** octave;
        density +=
          noise(u * 4 * detail, bend * 7 * detail + octave * 17, 4 * detail) /
          (2 * detail);
      }
      const alpha = smooth(clamp((density - 0.42) / 0.36)) * fade;
      image.data[(py * CLOUD_WIDTH + px) * 4 + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);

  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, CLOUD_WIDTH, CLOUD_HEIGHT);
  return clouds;
};

/** A soft round glow, drawn once and reused for every large star. */
const createGlow = (color: string) => {
  const glow = document.createElement("canvas");
  glow.width = glow.height = 64;
  const ctx = glow.getContext("2d");
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 64, 64);
    // Keep the colour and fade only its opacity towards the edge.
    const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, "rgb(0 0 0 / 1)");
    fade.addColorStop(0.3, "rgb(0 0 0 / 0.35)");
    fade.addColorStop(1, "rgb(0 0 0 / 0)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 64, 64);
  }
  return glow;
};

const Sky = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const color = getComputedStyle(canvas).color;
    const glow = createGlow(color);
    const clouds = ctx.createPattern(createClouds(color), "repeat-x");
    let width = 0;
    let height = 0;
    let frame = 0;
    let fallingStar = createFallingStar(performance.now() / 1000 + 2);

    const drawClouds = (seconds: number) => {
      if (!clouds) return;
      const cloudHeight = height * 0.6;
      ctx.fillStyle = clouds;
      for (const { size, speed, start, opacity } of cloudLayers) {
        // At least 1000px wide, so the streaks stay long on phones.
        const scaleX = (Math.max(width, 1000) * size) / CLOUD_WIDTH;
        const moved = (start + seconds * speed) % (CLOUD_WIDTH * scaleX);
        clouds.setTransform(
          new DOMMatrix([scaleX, 0, 0, cloudHeight / CLOUD_HEIGHT, moved, 0]),
        );
        ctx.globalAlpha = opacity;
        ctx.fillRect(0, 0, width, cloudHeight);
      }
    };

    const drawFallingStar = (seconds: number) => {
      const { startsAt, x, y, angle, distance, tail } = fallingStar;
      const progress = (seconds - startsAt) / fallingStar.seconds;
      if (progress < 0) return;
      if (progress >= 1) {
        fallingStar = createFallingStar(seconds + between(3, 8));
        return;
      }

      const travelled = distance * progress;
      const length = Math.min(tail, travelled);
      ctx.save();
      ctx.translate(x * width, y * height);
      ctx.rotate(angle);
      ctx.globalAlpha = Math.sin(progress * Math.PI);
      // The left half of the glow, stretched, makes a tail that fades out.
      ctx.drawImage(glow, 0, 0, 32, 64, travelled - length, -1.5, length, 3);
      ctx.drawImage(glow, travelled - 5, -5, 10, 10);
      ctx.restore();
    };

    const draw = (seconds: number) => {
      ctx.clearRect(0, 0, width, height);
      drawClouds(seconds);
      ctx.fillStyle = color;
      const spanX = width + EDGE * 2;
      const spanY = height + EDGE * 2;
      const count = Math.min(
        MAX_STARS,
        Math.round((width * height) / AREA_PER_STAR),
      );

      for (const star of stars.slice(0, count)) {
        const moved = star.speed * seconds;
        const x = ((star.x * spanX + moved) % spanX) - EDGE;
        const y = ((star.y * spanY + moved * 0.35) % spanY) - EDGE;
        const twinkle =
          0.7 + 0.3 * Math.sin(seconds * star.twinkleSpeed + star.twinkleStart);

        ctx.globalAlpha = star.brightness * twinkle;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.glows) {
          const reach = star.radius * 4;
          ctx.globalAlpha *= 0.5;
          ctx.drawImage(glow, x - reach, y - reach, reach * 2, reach * 2);
        }
      }

      if (!reducedMotion.matches) drawFallingStar(seconds);
    };

    const animate = (time: number) => {
      draw(time / 1000);
      frame = requestAnimationFrame(animate);
    };

    /** Runs the animation, or draws one still frame if motion is reduced. */
    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) draw(0);
      else frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      start();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  // `lvh` keeps the height steady when a mobile browser hides its address bar.
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full bg-linear-to-b from-ground to-sky text-ink"
    />
  );
};

/** A night sky behind the page, with drifting clouds, stars and falling stars. Dark theme only. */
const StarField = () => (useTheme() === "dark" ? <Sky /> : null);

export default StarField;
