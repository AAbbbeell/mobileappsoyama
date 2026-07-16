import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PhoneMockup({
  children,
  color = "#6C63FF",
  accent = "#8B7FFF",
  className = "",
}: {
  children?: ReactNode;
  color?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto ${className}`} style={{ width: 260 }}>
      <div className="absolute -inset-10 -z-10 rounded-full opacity-60 blur-3xl" style={{ background: `radial-gradient(circle, ${color}55, transparent 70%)` }} />
      <div
        className="relative rounded-[46px] p-2 shadow-elegant"
        style={{ background: "linear-gradient(160deg, #2a2a35, #0a0a10)" }}
      >
        <div className="relative overflow-hidden rounded-[38px]" style={{ background: `linear-gradient(160deg, ${color}, ${accent})`, height: 520 }}>
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black/80" />
          {/* content */}
          {children ?? <DefaultScreen color={color} />}
        </div>
      </div>
    </div>
  );
}

function DefaultScreen({ color }: { color: string }) {
  return (
    <div className="flex h-full flex-col p-5 pt-12">
      <div className="flex items-center justify-between text-white/90">
        <div>
          <p className="text-xs opacity-70">Good morning</p>
          <p className="font-display text-lg font-semibold">Hello, Abel</p>
        </div>
        <div className="h-9 w-9 rounded-full bg-white/20" />
      </div>
      <div className="mt-5 rounded-2xl bg-white/15 p-4 backdrop-blur">
        <p className="text-xs text-white/80">Balance</p>
        <p className="font-display text-2xl font-bold text-white">$12,480.00</p>
        <div className="mt-3 flex gap-2">
          <div className="h-2 flex-1 rounded-full bg-white/40" />
          <div className="h-2 flex-1 rounded-full bg-white/20" />
          <div className="h-2 flex-1 rounded-full bg-white/20" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {["Send", "Pay", "Save", "More"].map((label) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <div className="h-11 w-11 rounded-2xl bg-white/20" />
            <p className="text-[10px] text-white/80">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex-1 rounded-2xl bg-white/10 p-3 backdrop-blur">
        <p className="text-xs font-semibold text-white/90">Recent</p>
        <div className="mt-2 space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 rounded-xl bg-white/10 p-2"
            >
              <div className="h-7 w-7 rounded-full" style={{ background: color }} />
              <div className="flex-1">
                <div className="h-1.5 w-16 rounded bg-white/60" />
                <div className="mt-1 h-1 w-10 rounded bg-white/30" />
              </div>
              <div className="h-1.5 w-8 rounded bg-white/40" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
