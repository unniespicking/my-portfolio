"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";

/* ——— Hero: public/hero.mp4 없으면 대표 영상으로 /videos/k1.mp4 사용 ——— */
const HERO_VIDEO_SRC = "/videos/k1.mp4";

/* ——— 그리드: public/videos/ 안 실제 파일명(k1.mp4, k2.mp4 …)에 맞춤 ——— */
const VIDEO_ITEMS: { id: string; src: string; title: string; size: "s" | "m" | "l" }[] = [
  { id: "k1", src: "/videos/k1.mp4", title: "Dreamscape", size: "l" },
  { id: "k2", src: "/videos/k2.mp4", title: "Neon Pulse", size: "s" },
  { id: "k4", src: "/videos/k4.mp4", title: "Ocean Mind", size: "m" },
  { id: "k5", src: "/videos/k5.mp4", title: "Floating", size: "s" },
  { id: "k6", src: "/videos/k6.mp4", title: "Ethereal", size: "m" },
  { id: "k7", src: "/videos/k7.mp4", title: "Synth", size: "l" },
  { id: "k8", src: "/videos/k8.mp4", title: "Dawn", size: "s" },
  { id: "k9", src: "/videos/k9.mp4", title: "Void", size: "m" },
  { id: "k10", src: "/videos/k10.mp4", title: "Reverie", size: "m" },
  { id: "k11", src: "/videos/k11.mp4", title: "Drift", size: "s" },
  { id: "k12", src: "/videos/k12.mp4", title: "Flow", size: "m" },
  { id: "k13", src: "/videos/k13.mp4", title: "Pulse", size: "l" },
  { id: "k14", src: "/videos/k14.mp4", title: "Echo", size: "s" },
  { id: "k15", src: "/videos/k15.mp4", title: "Mirage", size: "m" },
  { id: "k16", src: "/videos/k16.mp4", title: "Horizon", size: "m" },
];

function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { stiffness: 80, damping: 20 };
  const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-24, 24]), spring);
  const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-24, 24]), spring);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / rect.width);
      mouseY.set((e.clientY - centerY) / rect.height);
    },
    [mouseX, mouseY]
  );

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* 풀스크린 배경 비디오 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a12] via-[#050505] to-[#0d0d1a]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO_SRC}
        />
        <div className="absolute inset-0 bg-[#050505]/60" />
      </div>

      {/* 마우스 패럴랙스로 미세 이동하는 오버레이 */}
      <motion.div
        style={{ x, y }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/50" />
      </motion.div>

      {/* Auracurates — 좌상단 감각적 브랜드 마크 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute left-6 top-8 z-20 sm:left-10 sm:top-10 md:left-12 md:top-12"
      >
        <span
          className="font-serif text-sm tracking-[0.35em] text-white/90 uppercase sm:text-base md:tracking-[0.4em]"
          style={{ fontFamily: "var(--font-elegant-serif)" }}
        >
          Auracurates
        </span>
      </motion.div>

      {/* 타이틀 + Explore · 제휴 버튼 */}
      <div className="relative z-10 flex flex-col items-center gap-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-light tracking-tight text-white sm:text-7xl md:text-8xl"
          style={{ fontFamily: "var(--font-elegant-serif)" }}
        >
          AI Video Creator
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-md text-[var(--foreground-muted)] text-lg tracking-wide"
        >
          Where technology meets artistry
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.a
            href="#work"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/05 px-8 py-4 text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <span className="font-medium tracking-wide">Explore</span>
            <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
          </motion.a>
          <motion.a
            href="mailto:unniepicking@gmail.com"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/05 px-8 py-4 text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/10"
            aria-label="제휴 문의"
          >
            <Mail className="h-5 w-5" />
            <span className="font-medium tracking-wide">Partnership</span>
          </motion.a>
        </div>
      </div>

      {/* 하단 스크롤 힌트 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-8 w-px bg-white/40"
        />
      </motion.div>
    </section>
  );
}

function VideoCard({
  item,
  index,
}: {
  item: (typeof VIDEO_ITEMS)[number];
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 });

  const handleCardMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / rect.width);
      mouseY.set((e.clientY - centerY) / rect.height);
    },
    [mouseX, mouseY]
  );

  const sizeClasses = {
    s: "col-span-1 row-span-1 min-h-[220px]",
    m: "col-span-1 row-span-2 min-h-[360px]",
    l: "col-span-2 row-span-2 min-h-[380px]",
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        setHovered(true);
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setHovered(false);
        mouseX.set(0);
        mouseY.set(0);
        videoRef.current?.pause();
      }}
      onMouseMove={handleCardMouseMove}
      whileHover={{ scale: 1.02 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`group relative overflow-hidden rounded-2xl ${sizeClasses[item.size]} cursor-pointer`}
    >
      <video
        ref={videoRef}
        src={item.src}
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* 글래스모피즘 오버레이 (호버 시 강조) */}
      <motion.div
        className="absolute inset-0 border border-white/10 backdrop-blur-0 transition-[backdrop-filter,border-color] duration-300 group-hover:backdrop-blur-[2px]"
        initial={false}
        animate={{
          boxShadow: hovered
            ? "0 0 30px rgba(160,200,255,0.35), inset 0 0 30px rgba(160,200,255,0.05)"
            : "0 0 0 transparent",
          borderColor: hovered ? "rgba(160,200,255,0.25)" : "rgba(255,255,255,0.1)",
        }}
        transition={{ duration: 0.35 }}
      />
      {/* 3D 틸트 감각을 위한 그라데이션 */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span
          className="font-serif text-lg text-white drop-shadow-md"
          style={{ fontFamily: "var(--font-elegant-serif)" }}
        >
          {item.title}
        </span>
      </div>
    </motion.article>
  );
}

function VideoGridSection() {
  return (
    <section
      id="work"
      className="relative min-h-screen w-full bg-[#050505] px-4 py-24 sm:px-6 md:px-8 lg:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl"
      >
        <h2
          className="mb-16 font-serif text-3xl font-light tracking-tight text-white sm:text-4xl"
          style={{ fontFamily: "var(--font-elegant-serif)" }}
        >
          Selected Works
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {VIDEO_ITEMS.map((item, i) => (
            <VideoCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <HeroSection />
      <VideoGridSection />
    </div>
  );
}
