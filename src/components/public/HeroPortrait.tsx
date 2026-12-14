"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { Skyline, StarPattern } from "./QatarMotifs";

/** Photo-first hero visual: an arch with a geometric pattern and skyline, the speaker cut-out rising in front, and a name tag.
 *  Everything enters in sequence (arch, photo, tag), then the photo floats gently and follows the pointer slightly.
 *  With reduced motion it renders statically. The image itself is passed in as children so it stays a server-rendered next/image. */
export function HeroPortrait({ children, name, role }: { children: ReactNode; name: string; role: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 }), sy = useSpring(my, { stiffness: 120, damping: 20 });
  const archX = useTransform(sx, (v) => v * -8), archY = useTransform(sy, (v) => v * -5);
  const personX = useTransform(sx, (v) => v * 10), personY = useTransform(sy, (v) => v * 6);
  const chipX = useTransform(sx, (v) => v * 16), chipY = useTransform(sy, (v) => v * 10);

  const arch = (
    <div className="absolute inset-x-[4%] bottom-0 top-[14%] overflow-hidden rounded-b-2xl rounded-t-full bg-white/10 ring-1 ring-white/25">
      <StarPattern className="absolute inset-0 h-full w-full text-white/20" />
      <Skyline className="absolute inset-x-0 bottom-0 h-[32%] w-full text-white/25" />
    </div>
  );
  const chip = (
    <div className="absolute bottom-6 left-0 rounded-xl bg-white px-4 py-2 text-charcoal shadow-lg">
      <p className="text-sm font-semibold">{name}</p>
      <p className="text-xs text-charcoal/70">{role}</p>
    </div>
  );

  if (reduce) {
    return (
      <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
        {arch}
        <div className="absolute inset-0">{children}</div>
        {chip}
      </div>
    );
  }

  const ease = [0.16, 1, 0.3, 1] as const;
  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-md"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.div className="absolute inset-0" style={{ x: archX, y: archY }}>
        <motion.div className="absolute inset-0" initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }}>{arch}</motion.div>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ x: personX, y: personY }}>
        <motion.div className="absolute inset-0" initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.75, ease }}>
          <motion.div className="absolute inset-0" animate={{ y: [0, -8, 0] }} transition={{ duration: 7, delay: 2.2, repeat: Infinity, ease: "easeInOut" }}>{children}</motion.div>
        </motion.div>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ x: chipX, y: chipY }}>
        <motion.div className="absolute inset-0" initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2, ease }}>{chip}</motion.div>
      </motion.div>
    </div>
  );
}
