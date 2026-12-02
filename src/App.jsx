import React, { useState, useEffect, useRef, useMemo, useId } from 'react';
import {
  Search,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  User,
  Building2,
  FileText,
  Plus,
  Download,
  ShieldCheck,
  Check,
  X,
  Calendar,
  Wallet,
  Star,
  ArrowRight,
  SlidersHorizontal,
  PlayCircle,
  Sparkles,
  TrendingUp,
  Award,
  Layers,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  FileSpreadsheet,
  MessageSquareOff,
  HelpCircle,
  Pencil,
  Trash2,
  Upload,
  Lock,
  Unlock,
  CreditCard,
  Copy,
  Bell
} from 'lucide-react';

// ============================================================================
// 1. SINGLE-SOURCE CSS VARIABLES (:root) & GLOBAL 60FPS MATTE FROSTED GLASS STYLES
// ============================================================================
const GlobalLightThemeStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap');

    :root {
      --bg: #F3F7FF;
      --bg-soft: #EBF2FF;
      --surface: rgba(255, 255, 255, 0.72);
      --surface-strong: rgba(255, 255, 255, 0.86);
      --surface-input: rgba(244, 248, 255, 0.78);
      --border: rgba(255, 255, 255, 0.88);
      --border-subtle: rgba(203, 220, 252, 0.65);
      --primary: #1D6FE8;
      --primary-dark: #1555B8;
      --primary-light: rgba(220, 232, 253, 0.75);
      --text: #091326;
      --text-muted: #334463;
      --gradient-accent: linear-gradient(92deg, #1E90FF 0%, #246BFD 52%, #3949FF 100%);
      --shadow-card:
        0 24px 64px rgba(32, 84, 198, 0.10),
        0 4px 16px rgba(32, 84, 198, 0.04),
        inset 0 1.5px 2px rgba(255, 255, 255, 0.95);
      --shadow-card-hover:
        0 30px 76px rgba(32, 84, 198, 0.16),
        0 8px 24px rgba(32, 84, 198, 0.07),
        inset 0 1.5px 3px rgba(255, 255, 255, 1);
      --shadow-btn: 0 12px 28px rgba(36, 107, 253, 0.30);
    }

    * {
      box-sizing: border-box;
    }

    html {
      margin: 0;
      padding: 0;
      background-color: var(--bg);
      overflow-x: hidden;
      overflow-y: auto;
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      padding: 0;
      width: 100%;
      min-height: 100%;
      background-color: var(--bg);
      color: var(--text-muted);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      font-weight: 500;
      -webkit-font-smoothing: antialiased;
      overflow: visible;
    }

    #root {
      width: 100%;
      overflow-x: clip;
    }

    h1, h2, h3, h4, .heading-tight {
      color: var(--text);
      font-weight: 700;
      letter-spacing: -0.03em;
    }

    p, span, label, input, select, textarea, button {
      letter-spacing: -0.01em;
    }

    .font-mono-metric {
      font-family: 'JetBrains Mono', monospace;
      font-variant-numeric: tabular-nums;
    }

    .text-accent-primary {
      color: var(--primary);
    }

    /* Ambient Clarity-Engine Cobalt Blue, Periwinkle & Warm Ivory Mesh Canvas */
    .navos-ambient-canvas {
      background:
        radial-gradient(circle at 15% 18%, rgba(26, 86, 219, 0.28) 0%, rgba(26, 86, 219, 0) 46%),
        radial-gradient(circle at 84% 22%, rgba(59, 130, 246, 0.26) 0%, rgba(59, 130, 246, 0) 48%),
        radial-gradient(circle at 72% 58%, rgba(255, 244, 228, 0.85) 0%, rgba(255, 244, 228, 0) 45%),
        radial-gradient(circle at 24% 76%, rgba(37, 99, 235, 0.24) 0%, rgba(37, 99, 235, 0) 52%),
        linear-gradient(135deg, #DCE9FF 0%, #EAF2FF 38%, #F4F6FB 70%, #E2ECFF 100%);
      background-attachment: fixed;
    }

    /* Pastel Sky, Cobalt Glow & Acrylic Hero Mist */
    .hero-pastel-sky {
      background:
        radial-gradient(circle at 22% 62%, rgba(24, 90, 219, 0.26) 0%, rgba(24, 90, 219, 0) 48%),
        radial-gradient(circle at 78% 68%, rgba(255, 243, 224, 0.78) 0%, rgba(255, 243, 224, 0) 46%),
        radial-gradient(circle at 50% 24%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 55%);
    }

    /* Smooth Section Gradient Blending (Translucent so Acrylic Backdrop Shines Through) */
    .section-blend-soft {
      background:
        radial-gradient(circle at 72% 50%, rgba(29, 111, 232, 0.22) 0%, rgba(29, 111, 232, 0) 52%),
        radial-gradient(circle at 28% 60%, rgba(255, 246, 232, 0.75) 0%, rgba(255, 246, 232, 0) 50%);
    }

    /* Tactile Matte Frosted Glass Boxes (High-Contrast Text & Frosted Depth) */
    .harian-surface-card {
      position: relative;
      background: linear-gradient(
        145deg,
        rgba(255, 255, 255, 0.82) 0%,
        rgba(246, 250, 255, 0.64) 50%,
        rgba(235, 243, 255, 0.78) 100%
      );
      backdrop-filter: blur(44px) saturate(210%);
      -webkit-backdrop-filter: blur(44px) saturate(210%);
      border: 1.5px solid rgba(255, 255, 255, 0.94);
      outline: 1px solid rgba(15, 27, 51, 0.06);
      border-radius: 30px;
      box-shadow:
        0 30px 72px -14px rgba(15, 27, 51, 0.16),
        0 12px 28px -8px rgba(29, 111, 232, 0.12),
        inset 0 2px 3px rgba(255, 255, 255, 1),
        inset 0 -1.5px 2px rgba(29, 111, 232, 0.08);
      transition:
        transform 0.42s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.32s ease,
        box-shadow 0.42s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: transform, opacity;
    }

    .harian-role-frosted-card {
      position: relative;
      background:
        radial-gradient(circle at 12% 10%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0) 55%),
        linear-gradient(
          155deg,
          rgba(255, 255, 255, 0.84) 0%,
          rgba(244, 249, 255, 0.66) 52%,
          rgba(230, 240, 255, 0.80) 100%
        );
      backdrop-filter: blur(48px) saturate(215%);
      -webkit-backdrop-filter: blur(48px) saturate(215%);
      border: 1.5px solid rgba(255, 255, 255, 0.96);
      outline: 1px solid rgba(15, 27, 51, 0.07);
      border-radius: 30px;
      box-shadow:
        0 34px 80px -16px rgba(15, 27, 51, 0.20),
        0 14px 32px -8px rgba(29, 111, 232, 0.14),
        inset 0 2px 4px rgba(255, 255, 255, 1),
        inset 0 -2px 4px rgba(29, 111, 232, 0.10);
      transition:
        transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
        box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.3s ease;
      overflow: hidden;
      will-change: transform, opacity;
    }

    .harian-role-frosted-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: radial-gradient(rgba(15, 27, 51, 0.035) 1px, transparent 0);
      background-size: 12px 12px;
      pointer-events: none;
    }

    .harian-role-frosted-card:hover {
      transform: translate3d(0, -8px, 0) scale(1.012);
      border-color: #FFFFFF;
      box-shadow:
        0 42px 92px -14px rgba(15, 27, 51, 0.24),
        0 18px 38px -8px rgba(29, 111, 232, 0.20),
        inset 0 2.5px 5px rgba(255, 255, 255, 1);
    }

    .harian-blog-card {
      position: relative;
      background:
        radial-gradient(circle at 14% 12%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 52%),
        linear-gradient(
          145deg,
          rgba(255, 255, 255, 0.82) 0%,
          rgba(245, 249, 255, 0.64) 54%,
          rgba(234, 243, 255, 0.78) 100%
        );
      backdrop-filter: blur(44px) saturate(205%);
      -webkit-backdrop-filter: blur(44px) saturate(205%);
      border: 1.5px solid rgba(255, 255, 255, 0.94);
      outline: 1px solid rgba(15, 27, 51, 0.06);
      border-radius: 28px;
      box-shadow:
        0 28px 68px -14px rgba(15, 27, 51, 0.16),
        0 10px 24px -6px rgba(29, 111, 232, 0.10),
        inset 0 2px 3px rgba(255, 255, 255, 0.98),
        inset 0 -1.5px 2px rgba(29, 111, 232, 0.08);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease, box-shadow 0.35s ease;
      will-change: transform;
    }

    .harian-blog-card:hover {
      transform: translate3d(0, -6px, 0);
      border-color: #FFFFFF;
      box-shadow:
        0 36px 84px -12px rgba(15, 27, 51, 0.22),
        0 14px 30px -6px rgba(29, 111, 232, 0.15),
        inset 0 2px 4px rgba(255, 255, 255, 1);
    }

    /* Frosted Matte Input Fields (Translucent Acrylic) */
    .frosted-input {
      background: rgba(255, 255, 255, 0.48) !important;
      backdrop-filter: blur(18px) saturate(170%);
      -webkit-backdrop-filter: blur(18px) saturate(170%);
      border: 1px solid rgba(255, 255, 255, 0.78) !important;
      color: var(--text) !important;
      box-shadow: inset 0 1px 2px rgba(15, 27, 51, 0.04), 0 1px 0 rgba(255, 255, 255, 0.85);
      transition: all 0.2s ease;
    }

    .frosted-input:focus {
      background: rgba(255, 255, 255, 0.74) !important;
      border-color: var(--primary) !important;
      box-shadow: 0 0 0 4px rgba(29, 111, 232, 0.14);
    }

    /* Floating Frosted Chat Bubble (Acrylic Pill) */
    .navos-chat-bubble {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0.36) 100%);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.86);
      box-shadow: 0 14px 34px rgba(20, 64, 160, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.92);
      border-radius: 16px;
      color: var(--text);
    }

    /* Primary & Secondary Pill Buttons */
    .btn-pill-primary {
      background: var(--gradient-accent);
      color: #FFFFFF;
      border-radius: 14px;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.28);
      box-shadow: var(--shadow-btn), inset 0 1px 1px rgba(255, 255, 255, 0.35);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, opacity 0.22s ease;
      will-change: transform;
    }

    .btn-pill-primary:hover {
      transform: translate3d(0, -2px, 0);
      box-shadow: 0 16px 34px rgba(36, 107, 253, 0.38), inset 0 1px 2px rgba(255, 255, 255, 0.45);
    }

    .btn-pill-secondary {
      background: rgba(255, 255, 255, 0.76);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      color: var(--text);
      border: 1.5px solid rgba(255, 255, 255, 0.92);
      outline: 1px solid rgba(190, 212, 250, 0.45);
      border-radius: 14px;
      font-weight: 700;
      box-shadow: 0 8px 24px rgba(32, 84, 198, 0.06);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, background-color 0.22s ease, color 0.22s ease;
      will-change: transform;
    }

    .btn-pill-secondary:hover {
      transform: translate3d(0, -2px, 0);
      background: rgba(255, 255, 255, 0.94);
      color: var(--primary);
    }

    .btn-pill-navy {
      background: linear-gradient(135deg, #16284C 0%, #0F1B33 100%);
      color: #FFFFFF;
      border-radius: 14px;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.18);
      box-shadow: 0 12px 28px rgba(15, 27, 51, 0.18);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease;
      will-change: transform;
    }

    .btn-pill-navy:hover {
      transform: translate3d(0, -2px, 0);
      background: var(--gradient-accent);
    }

    /* Sticky Matte Frosted White Navbar */
    .sticky-glass-nav {
      background: rgba(255, 255, 255, 0.68);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.85);
      box-shadow: 0 8px 32px rgba(32, 84, 198, 0.05);
      transition: padding 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    }

    .nav-link-animated {
      position: relative;
      color: var(--text-muted);
      font-weight: 600;
      transition: color 0.2s ease;
    }

    .nav-link-animated:hover,
    .nav-link-animated.active {
      color: var(--primary);
    }

    .nav-link-animated::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -4px;
      width: 100%;
      height: 2px;
      background: var(--primary);
      border-radius: 2px;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    /* CreateUI-Style Animated Vertical Step Indicator (Translucent Frosted Acrylic) */
    .createui-stepper-card {
      background:
        radial-gradient(circle at 15% 12%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 55%),
        linear-gradient(
          145deg,
          rgba(255, 255, 255, 0.82) 0%,
          rgba(244, 249, 255, 0.64) 52%,
          rgba(234, 243, 255, 0.78) 100%
        );
      backdrop-filter: blur(46px) saturate(210%);
      -webkit-backdrop-filter: blur(46px) saturate(210%);
      border: 1.5px solid rgba(255, 255, 255, 0.94);
      outline: 1px solid rgba(15, 27, 51, 0.06);
      border-radius: 32px;
      box-shadow:
        0 32px 78px -14px rgba(15, 27, 51, 0.18),
        0 10px 26px -6px rgba(29, 111, 232, 0.10),
        inset 0 2px 3px rgba(255, 255, 255, 0.98),
        inset 0 -1.5px 2px rgba(29, 111, 232, 0.08);
      position: relative;
      overflow: hidden;
    }

    .createui-step-node {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition:
        background-color 0.25s cubic-bezier(0.22, 1, 0.36, 1),
        border-radius 0.25s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
        box-shadow 0.25s ease;
      will-change: transform, background-color, border-radius;
    }

    .createui-step-node.is-completed {
      background-color: #16A34A;
      color: #FFFFFF;
      border-radius: 9999px;
      transform: scale(1);
      box-shadow: 0 6px 16px rgba(22, 163, 74, 0.25);
    }

    .createui-step-node.is-active {
      background-color: var(--primary);
      color: #FFFFFF;
      border-radius: 9px;
      transform: scale(1.04);
      box-shadow:
        0 0 0 4px rgba(29, 111, 232, 0.16),
        0 8px 18px rgba(29, 111, 232, 0.28);
    }

    .createui-step-node.is-upcoming {
      background-color: rgba(216, 227, 246, 0.72);
      color: #94A3B8;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.85);
      transform: scale(0.94);
    }

    .createui-connector-track {
      width: 2px;
      background-color: rgba(203, 218, 245, 0.65);
      border-radius: 999px;
      overflow: hidden;
      position: relative;
    }

    .createui-connector-fill {
      width: 100%;
      border-radius: 999px;
      transition: height 0.32s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
    }

    /* GPU-Only View Switch Transition */
    .view-transition-enter {
      animation: viewEnter 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      will-change: transform, opacity, filter;
    }

    @keyframes viewEnter {
      from {
        opacity: 0;
        filter: blur(8px);
        transform: translate3d(0, 20px, 0) scale(0.985);
      }
      to {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0) scale(1);
      }
    }

    /* Bidirectional Smooth Scroll Transitions (Scroll Down & Scroll Up) */
    .scroll-reveal-section {
      opacity: 0;
      filter: blur(10px);
      transform: translate3d(0, 56px, 0) scale(0.955);
      transition:
        opacity 0.78s cubic-bezier(0.16, 1, 0.3, 1),
        filter 0.78s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.78s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: transform, opacity, filter;
    }

    /* When scrolled past and exiting at the top (so scrolling back UP animates smoothly from top) */
    .scroll-reveal-section.is-above {
      opacity: 0;
      filter: blur(8px);
      transform: translate3d(0, -48px, 0) scale(0.965);
    }

    .scroll-reveal-section.is-inview {
      opacity: 1;
      filter: blur(0px);
      transform: translate3d(0, 0, 0) scale(1);
    }

    .scroll-reveal-card {
      opacity: 0;
      filter: blur(8px);
      transform: translate3d(0, 44px, 0) scale(0.945);
      transition:
        opacity 0.74s cubic-bezier(0.16, 1, 0.3, 1),
        filter 0.74s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.74s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.28s ease,
        box-shadow 0.28s ease;
      transition-delay: var(--stagger-delay, 0ms);
      will-change: transform, opacity, filter;
    }

    .scroll-reveal-card.is-above {
      opacity: 0;
      filter: blur(6px);
      transform: translate3d(0, -36px, 0) scale(0.955);
    }

    .scroll-reveal-card.is-inview {
      opacity: 1;
      filter: blur(0px);
      transform: translate3d(0, 0, 0) scale(1);
    }

    .hero-scroll-layer {
      transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s linear, filter 0.16s linear;
      will-change: transform, opacity, filter;
    }

    /* ==========================================================================
       INITIAL WEBSITE OPEN ANIMATION (STAGGERED FROSTED ENTRANCE CHOREOGRAPHY)
       ========================================================================== */
    .initial-boot-splash {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: flex;
       flex-direction: column;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.94) 0%, rgba(232, 241, 255, 0.88) 60%, rgba(216, 232, 255, 0.92) 100%);
      backdrop-filter: blur(36px) saturate(190%);
      -webkit-backdrop-filter: blur(36px) saturate(190%);
      animation: splashCurtainOut 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.52s forwards;
      pointer-events: none;
    }

    .initial-boot-logo-pill {
      padding: 18px 34px;
      border-radius: 28px;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(240, 247, 255, 0.72) 100%);
      border: 1.5px solid rgba(255, 255, 255, 0.98);
      box-shadow:
        0 28px 68px -12px rgba(29, 111, 232, 0.22),
        inset 0 2px 4px rgba(255, 255, 255, 1);
      animation: splashLogoPop 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes splashLogoPop {
      0% {
        opacity: 0;
        filter: blur(12px);
        transform: translate3d(0, 18px, 0) scale(0.9);
      }
      100% {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0) scale(1);
      }
    }

    @keyframes splashCurtainOut {
      0% {
        opacity: 1;
        filter: blur(0px);
        transform: scale(1);
      }
      100% {
        opacity: 0;
        filter: blur(14px);
        transform: scale(1.035);
        visibility: hidden;
      }
    }

    .initial-nav-drop {
      opacity: 0;
      animation: initialNavSlideDown 0.78s cubic-bezier(0.16, 1, 0.3, 1) 0.32s forwards;
      will-change: transform, opacity, filter;
    }

    @keyframes initialNavSlideDown {
      0% {
        opacity: 0;
        filter: blur(8px);
        transform: translate3d(0, -28px, 0);
      }
      100% {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0);
      }
    }

    .initial-hero-item {
      opacity: 0;
      animation: initialHeroReveal 0.88s cubic-bezier(0.16, 1, 0.3, 1) var(--enter-delay, 0.38s) forwards;
      will-change: transform, opacity, filter;
    }

    @keyframes initialHeroReveal {
      0% {
        opacity: 0;
        filter: blur(14px);
        transform: translate3d(0, 34px, 0) scale(0.955);
      }
      100% {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0) scale(1);
      }
    }

    .initial-role-card-enter {
      opacity: 0;
      animation: initialRoleCardRise 0.92s cubic-bezier(0.16, 1, 0.3, 1) var(--card-enter-delay, 0.62s) forwards;
      will-change: transform, opacity, filter;
    }

    @keyframes initialRoleCardRise {
      0% {
        opacity: 0;
        filter: blur(16px);
        transform: translate3d(0, 52px, 0) scale(0.935);
      }
      100% {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0) scale(1);
      }
    }

    /* Mobile Optimization: Fast GPU-Only Transitions & Lightweight Glass Blur */
    @media (max-width: 768px) {
      .navos-ambient-canvas {
        background-attachment: scroll;
      }

      .harian-surface-card,
      .harian-role-frosted-card,
      .harian-blog-card,
      .createui-stepper-card {
        backdrop-filter: blur(12px) saturate(145%);
        -webkit-backdrop-filter: blur(12px) saturate(145%);
        background: linear-gradient(
          155deg,
          rgba(255, 255, 255, 0.90) 0%,
          rgba(244, 249, 255, 0.82) 100%
        );
        border-radius: 22px;
        box-shadow:
          0 14px 32px -8px rgba(15, 27, 51, 0.12),
          inset 0 1.5px 2px rgba(255, 255, 255, 0.95);
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
      }

      .sticky-glass-nav,
      .navos-chat-bubble,
      .frosted-input,
      .btn-pill-secondary {
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }

      /* Eliminate expensive filter: blur() keyframes & shorten duration on mobile */
      .initial-boot-splash {
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        animation: splashCurtainOutMobile 0.32s cubic-bezier(0.22, 1, 0.36, 1) 0.24s forwards;
      }

      .initial-boot-logo-pill {
        animation: splashLogoPopMobile 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes splashLogoPopMobile {
        from { opacity: 0; transform: translate3d(0, 10px, 0) scale(0.96); }
        to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }

      @keyframes splashCurtainOutMobile {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(1.015); visibility: hidden; }
      }

      .initial-nav-drop {
        animation: initialNavSlideDownMobile 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.14s forwards;
      }

      @keyframes initialNavSlideDownMobile {
        from { opacity: 0; transform: translate3d(0, -14px, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }

      .initial-hero-item,
      .initial-role-card-enter {
        animation: initialFastRiseMobile 0.42s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--enter-delay, var(--card-enter-delay, 0.24s)) * 0.45) forwards;
      }

      @keyframes initialFastRiseMobile {
        from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.98); }
        to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }

      .view-transition-enter {
        animation: viewEnterMobile 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes viewEnterMobile {
        from { opacity: 0; transform: translate3d(0, 10px, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }

      .scroll-reveal-section,
      .scroll-reveal-card {
        filter: none !important;
        transform: translate3d(0, 22px, 0) scale(0.985);
        transition:
          opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        transition-delay: calc(var(--stagger-delay, 0ms) * 0.45);
      }

      .scroll-reveal-section.is-above,
      .scroll-reveal-card.is-above {
        filter: none !important;
        transform: translate3d(0, -18px, 0) scale(0.985);
      }

      .scroll-reveal-section.is-inview,
      .scroll-reveal-card.is-inview {
        filter: none !important;
        transform: translate3d(0, 0, 0) scale(1);
      }
    }

    /* Native Modal Dialog & Accessible Form Utilities (Modern Web Guidance) */
    dialog.harian-native-dialog {
      border: none;
      padding: 0;
      background: transparent;
      max-width: min(94vw, 44rem);
      max-height: 92vh;
      width: 100%;
      margin: auto;
      color: var(--text);
    }

    dialog.harian-native-dialog[open] {
      display: block;
    }

    dialog.harian-native-dialog:modal {
      overscroll-behavior: contain;
    }

    dialog.harian-native-dialog::backdrop {
      background: rgba(15, 27, 51, 0.48);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      overflow: hidden;
      overscroll-behavior: contain;
    }

    .visually-hidden:where(:not(:focus-within, :active)) {
      position: absolute !important;
      clip-path: inset(50%) !important;
      overflow: hidden !important;
      width: 1px !important;
      height: 1px !important;
      margin: -1px !important;
      padding: 0 !important;
      border: 0 !important;
      white-space: nowrap !important;
    }

    :is(input, select, textarea):is(:user-invalid, .field-invalid) {
      border-color: #DC2626 !important;
      background-color: rgba(254, 242, 242, 0.9) !important;
    }

    /* Native Disclosure Accordion for Per-Worker Payouts (US-19) */
    details.harian-worker-disclosure > summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    details.harian-worker-disclosure > summary::-webkit-details-marker {
      display: none;
    }

    details.harian-worker-disclosure > summary .disclosure-chevron {
      rotate: -90deg;
      flex-shrink: 0;
    }

    details.harian-worker-disclosure[open] > summary .disclosure-chevron {
      rotate: 0deg;
    }

    details.harian-worker-disclosure::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }

    details.harian-worker-disclosure:not([open])::details-content {
      block-size: 0;
    }

    @media (prefers-reduced-motion: no-preference) {
      details.harian-worker-disclosure > summary .disclosure-chevron {
        transition: rotate 0.2s ease;
      }

      details.harian-worker-disclosure::details-content {
        transition: block-size 0.28s ease-in-out, content-visibility 0.28s ease-in-out;
        transition-behavior: allow-discrete;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, ::before, ::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
      .scroll-reveal-section,
      .scroll-reveal-card {
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `}</style>
);

// ============================================================================
// 1B. IRIDESCENT 3D SILK RIBBON WAVE & COBALT ACRYLIC BACKDROP
// ============================================================================
const NavosSilkWaveBackdrop = () => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
    {/* Deep Cobalt & Sapphire Orbs + Warm Ivory Glow Behind Acrylic Cards */}
    <div
      className="absolute -top-20 left-[6%] w-[540px] h-[540px] rounded-full opacity-80"
      style={{
        background:
          'radial-gradient(circle, rgba(25, 92, 226, 0.34) 0%, rgba(25, 92, 226, 0) 68%)'
      }}
    />
    <div
      className="absolute top-[18%] right-[4%] w-[620px] h-[620px] rounded-full opacity-85"
      style={{
        background:
          'radial-gradient(circle, rgba(37, 99, 235, 0.32) 0%, rgba(96, 165, 250, 0) 70%)'
      }}
    />
    <div
      className="absolute top-[42%] right-[18%] w-[520px] h-[520px] rounded-full opacity-90"
      style={{
        background:
          'radial-gradient(circle, rgba(255, 241, 218, 0.85) 0%, rgba(255, 241, 218, 0) 68%)'
      }}
    />
    <div
      className="absolute bottom-[-8%] left-[14%] w-[680px] h-[480px] rounded-full opacity-80"
      style={{
        background:
          'radial-gradient(circle, rgba(29, 78, 216, 0.30) 0%, rgba(147, 197, 253, 0) 72%)'
      }}
    />

    {/* Flowing Translucent 3D Silk Wave SVG */}
    <svg
      className="absolute bottom-0 left-0 w-full h-[54vh] min-h-[360px]"
      viewBox="0 0 1440 600"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="navosWaveMain" x1="0%" y1="20%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#9AB8FF" stopOpacity="0.22" />
          <stop offset="42%" stopColor="#5D87FF" stopOpacity="0.52" />
          <stop offset="76%" stopColor="#7DA3FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#DCE8FF" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="navosWaveFrost" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#E6F0FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="navosRimGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#BFD6FF" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Deep Iridescent Blue-Periwinkle Silk Fold */}
      <path
        d="M-80 470 C 210 460, 430 170, 770 210 C 1080 245, 1240 410, 1520 350 L 1520 620 L -80 620 Z"
        fill="url(#navosWaveMain)"
      />

      {/* Secondary Translucent Frosted Ribbon */}
      <path
        d="M-60 530 C 260 490, 510 240, 860 280 C 1140 312, 1290 450, 1520 420 L 1520 620 L -60 620 Z"
        fill="url(#navosWaveFrost)"
      />

      {/* Specular White Glass Highlight Edge Along the Wave Crest */}
      <path
        d="M-80 470 C 210 460, 430 170, 770 210 C 1080 245, 1240 410, 1520 350"
        stroke="url(#navosRimGlow)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M-60 530 C 260 490, 510 240, 860 280 C 1140 312, 1290 450, 1520 420"
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

// ============================================================================
// 2. OFFICIAL "har/an" LOGO SVG (WITH MAGNIFYING GLASS SLASH)
// ============================================================================
const HarianLogo = ({ size = 'md' }) => {
  const dims = {
    sm: { w: 98, h: 34 },
    md: { w: 118, h: 42 },
    lg: { w: 148, h: 52 }
  }[size] || { w: 118, h: 42 };

  return (
    <span className="inline-flex items-center select-none">
      <svg
        width={dims.w}
        height={dims.h}
        viewBox="0 0 232 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <text
          x="2"
          y="76"
          fill="var(--primary)"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: '66px',
            letterSpacing: '-0.045em'
          }}
        >
          har
        </text>
        <path
          d="M111 76 L127 40"
          stroke="var(--primary)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle
          cx="143"
          cy="21"
          r="18.5"
          stroke="var(--primary)"
          strokeWidth="6.5"
          fill="var(--surface)"
        />
        <path
          d="M131.5 16.5 A12.5 12.5 0 0 1 139.5 9.5"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="144.5" cy="9" r="2.2" fill="var(--primary)" />
        <text
          x="133"
          y="76"
          fill="var(--text)"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: '66px',
            letterSpacing: '-0.045em'
          }}
        >
          an
        </text>
      </svg>
    </span>
  );
};

// ============================================================================
// 3. SPRINT 4 PERSISTENCE LAYER, FILE HELPERS, BANK VALIDATION & INITIAL DATA
// ============================================================================
const HARIAN_DB_STORAGE_KEY = 'harian_sprint4_db_v1';
const HARIAN_SESSION_STORAGE_KEY = 'harian_sprint3_session_v1';
const HARIAN_ACCOUNTS_STORAGE_KEY = 'harian_accounts_v1';
// Bump when new dummy records are added: saved data then gets the missing seed records once.
const HARIAN_SEED_VERSION = 3;

// Akun terdaftar (US-01/US-02). Password disimpan sebagai hash SHA-256 dari "email:password".
const DEMO_WORKER_ACCOUNT_ID = 'worker-demo-budi';
const DEMO_HRD_ACCOUNT_ID = 'hrd-demo-karyamaju';
const DEMO_HRD_COMPANY = 'PT Karya Maju';
const DEMO_ACCOUNTS = [
  {
    id: DEMO_WORKER_ACCOUNT_ID,
    email: 'budisantoso@gmail.com',
    role: 'worker',
    // harian123
    passwordHash:
      '5ce2c5f4a7d4d919c09bd1a931c5c24b6f6925e7bfa54301f17f23463bf7988e',
    createdAt: 'Akun demo'
  },
  {
    id: DEMO_HRD_ACCOUNT_ID,
    email: 'hrd@karyamaju.co.id',
    role: 'hrd',
    // harian123
    passwordHash:
      'cce6c0f3681ccad5ee307a39c6cea2b9feb927e2802d7f96723955de0811e769',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-fastlogistics',
    email: 'hrd@fastlogistics.id',
    role: 'hrd',
    // harian123
    passwordHash:
      '49e7117b0e254bd38b1673b2a7d41d7bcfc8fe017900bdec52a97651dd130eeb',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-hotelmulia',
    email: 'hrd@hotelmulia.id',
    role: 'hrd',
    // harian123
    passwordHash:
      '92bee063927201d3f150404cd0e76719eae277347aaf7b2ef5f24bb575c8c497',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-restoranfgh',
    email: 'hrd@restoranfgh.id',
    role: 'hrd',
    // harian123
    passwordHash:
      '7bf76c330d36f62791a2d7464c7e6f088619d41148f2e63146c3699a137767f9',
    createdAt: 'Akun demo'
  }
];

// Seed companies (other than PT Karya Maju) and the demo HRD account that owns their jobs.
const DEMO_COMPANY_ACCOUNTS = [
  {
    accountId: 'hrd-demo-fastlogistics',
    walletBalance: 12375000,
    companyName: 'FastLogistics ID',
    industry: 'Logistik & Gudang',
    picContact: 'Andi Pratama (+62 811-1000-2001)',
    location: 'Bekasi'
  },
  {
    accountId: 'hrd-demo-hotelmulia',
    walletBalance: 6300000,
    companyName: 'Hotel Mulia Senayan',
    industry: 'Perhotelan (Hotel)',
    picContact: 'Sari Dewi (+62 811-1000-2002)',
    location: 'Jakarta Pusat'
  },
  {
    accountId: 'hrd-demo-restoranfgh',
    walletBalance: 5000000,
    companyName: 'Restoran FGH Sudirman',
    industry: 'Restoran & F&B',
    picContact: 'Yoga Saputra (+62 811-1000-2003)',
    location: 'Jakarta Selatan'
  }
];

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
const isValidEmailFormat = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));

const hashPassword = async (email, password) => {
  const data = new TextEncoder().encode(`${normalizeEmail(email)}:${password}`);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const DEMO_ACCOUNT_IDS = new Set(DEMO_ACCOUNTS.map((acc) => acc.id));

const loadPersistedAccounts = () => {
  let stored = [];
  if (typeof window !== 'undefined') {
    try {
      const parsed = JSON.parse(
        window.localStorage.getItem(HARIAN_ACCOUNTS_STORAGE_KEY) || '[]'
      );
      if (Array.isArray(parsed)) stored = parsed;
    } catch {
      stored = [];
    }
  }
  const missingDemo = DEMO_ACCOUNTS.filter(
    (demo) => !stored.some((acc) => acc.id === demo.id)
  );
  return [...missingDemo, ...stored];
};

// Single source of job categories, shared by worker filters/preferences,
// HRD job forms and the HRD "Bidang Industri" field so both sides match.
const JOB_CATEGORIES = [
  { value: 'Logistics & Warehouse', label: 'Logistik & Gudang' },
  { value: 'Event Staff', label: 'Event & Pameran' },
  { value: 'Hospitality', label: 'Perhotelan (Hotel)' },
  { value: 'Food & Beverage', label: 'Restoran & F&B' }
];
const getJobCategoryLabel = (value) =>
  JOB_CATEGORIES.find((c) => c.value === value)?.label || value || '-';
const HRD_INDUSTRY_OPTIONS = JOB_CATEGORIES.map((c) => c.label);
// Older saves stored free-text industries; map the known ones onto the list.
const LEGACY_INDUSTRY_MAP = {
  'Event & Logistik Terpadu': 'Event & Pameran',
  'Logistik & Pergudangan': 'Logistik & Gudang',
  Perhotelan: 'Perhotelan (Hotel)',
  'Food & Beverage': 'Restoran & F&B'
};
const normalizeIndustry = (industry) =>
  LEGACY_INDUSTRY_MAP[industry] || industry || '';
const renderIndustryOptions = (current) => (
  <>
    <option value="">Pilih bidang industri</option>
    {HRD_INDUSTRY_OPTIONS.map((label) => (
      <option key={label} value={label}>
        {label}
      </option>
    ))}
    {current && !HRD_INDUSTRY_OPTIONS.includes(current) && (
      <option value={current}>{current}</option>
    )}
  </>
);

const BANK_PROVIDER_OPTIONS = [
  'BCA',
  'Mandiri',
  'BNI',
  'BRI',
  'BSI',
  'CIMB Niaga',
  'Bank Jago',
  'SeaBank',
  'GoPay',
  'OVO',
  'DANA'
];

const validateBankAccountFields = ({ bankName, accountNumber, accountHolder }) => {
  const cleanBank = String(bankName || '').trim();
  const cleanDigits = String(accountNumber || '').replace(/\s+/g, '');
  const cleanHolder = String(accountHolder || '').trim();
  const errors = {
    bankName: !cleanBank ? 'Pilih nama bank atau e-wallet tujuan pencairan.' : '',
    accountNumber: !cleanDigits
      ? 'Nomor rekening wajib diisi (8–16 digit angka).'
      : !/^\d{8,16}$/.test(cleanDigits)
      ? 'Format nomor rekening tidak valid. Masukkan 8–16 digit angka tanpa spasi atau simbol.'
      : '',
    accountHolder:
      cleanHolder.length < 3
        ? 'Nama pemilik rekening wajib diisi minimal 3 karakter sesuai buku tabungan.'
        : ''
  };
  const valid = !errors.bankName && !errors.accountNumber && !errors.accountHolder;
  return {
    valid,
    errors,
    cleanBank,
    cleanDigits,
    cleanHolder,
    formatted: valid ? `${cleanBank} - ${cleanDigits} (${cleanHolder})` : ''
  };
};

const isValidFormattedBankAccount = (accountString) => {
  const raw = String(accountString || '').trim();
  if (!raw) return false;
  return /^[A-Za-z0-9\s]{2,24}\s*-\s*\d{8,16}\s*\(.{3,}\)$/.test(raw);
};

const computeExperienceMfepScore = (experiences) => {
  const list = Array.isArray(experiences) ? experiences : [];
  if (list.length === 0) return 72;
  const hasRichDesc = list.some(
    (item) => String(item?.description || '').trim().length >= 20
  );
  return Math.min(100, 78 + list.length * 8 + (hasRichDesc ? 4 : 0));
};

const MFEP_FACTORS = [
  { key: 'exp', label: 'Pengalaman Kerja', weight: 40 },
  { key: 'avail', label: 'Kecocokan Jadwal Shift', weight: 30 },
  { key: 'dist', label: 'Jarak Domisili', weight: 20 },
  { key: 'doc', label: 'Kelengkapan Dokumen', weight: 10 }
];

const getMfepBreakdown = (candidate) => {
  const factors = MFEP_FACTORS.map((factor) => {
    const value = Number(candidate?.[factor.key] ?? 0);
    return {
      ...factor,
      value,
      weightedScore: (value * factor.weight) / 100
    };
  });

  return {
    factors,
    totalWeight: factors.reduce((total, factor) => total + factor.weight, 0),
    totalScore: factors.reduce(
      (total, factor) => total + factor.weightedScore,
      0
    )
  };
};

const JOB_RECOMMENDATION_WEIGHTS = {
  experience: 40,
  location: 35,
  applicationHistory: 25
};

const JOB_RECOMMENDATION_STOP_WORDS = new Set([
  'and',
  'atau',
  'dan',
  'dari',
  'di',
  'for',
  'harian',
  'in',
  'ke',
  'kerja',
  'of',
  'pada',
  'shift',
  'the',
  'untuk',
  'barat',
  'jawa',
  'pusat',
  'selatan',
  'timur',
  'utara',
  'with',
  'yang'
]);

const getJobRecommendationTokens = (value) =>
  new Set(
    (String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .match(/[a-z0-9]+/g) || []
    ).filter(
      (token) =>
        token.length > 2 && !JOB_RECOMMENDATION_STOP_WORDS.has(token)
    )
  );

const buildWorkerJobRecommendations = (jobs, applications, workerProfile) => {
  const availableJobs = (Array.isArray(jobs) ? jobs : []).filter(
    (job) => job.status !== 'CLOSED' && job.status !== 'COMPLETED'
  );
  const applicationList = Array.isArray(applications) ? applications : [];
  const appliedJobIds = new Set(
    applicationList
      .filter((application) => application.status !== 'Dibatalkan')
      .map((application) => application.jobId)
  );
  const eligibleJobs = availableJobs.filter(
    (job) => !appliedJobIds.has(job.id)
  );
  const experiences = Array.isArray(workerProfile?.experiences)
    ? workerProfile.experiences
    : [];
  const hasCompleteExperience = experiences.some(
    (experience) =>
      String(experience?.role || '').trim() &&
      String(experience?.company || '').trim() &&
      String(experience?.period || '').trim()
  );
  const hasLocation = Boolean(String(workerProfile?.city || '').trim());
  const missingExperience = !hasCompleteExperience;
  const missingLocation = !hasLocation;

  if (missingExperience || missingLocation) {
    return {
      recommendations: [],
      fallbackJobs: eligibleJobs,
      fallbackReason: 'profile_incomplete',
      missingExperience,
      missingLocation
    };
  }

  const experienceTokens = getJobRecommendationTokens(
    experiences
      .map(
        (experience) =>
          `${experience.role || ''} ${experience.description || ''}`
      )
      .join(' ')
  );
  const locationTokens = getJobRecommendationTokens(workerProfile.city);
  const jobsById = new Map(
    (Array.isArray(jobs) ? jobs : []).map((job) => [job.id, job])
  );
  const applicationCategories = new Set(
    applicationList
      .map(
        (application) =>
          jobsById.get(application.jobId)?.category || application.category
      )
      .filter(Boolean)
  );

  const recommendations = eligibleJobs
    .map((job) => {
      const jobTokens = getJobRecommendationTokens(
        `${job.title || ''} ${job.category || ''}`
      );
      const jobLocationTokens = getJobRecommendationTokens(job.location);
      const matchesExperience = [...jobTokens].some((token) =>
        experienceTokens.has(token)
      );
      const matchesLocation = [...jobLocationTokens].some((token) =>
        locationTokens.has(token)
      );
      const matchesApplicationHistory = applicationCategories.has(job.category);
      const reasons = [];
      let matchScore = 0;

      if (matchesExperience) {
        matchScore += JOB_RECOMMENDATION_WEIGHTS.experience;
        reasons.push(
          `Pengalaman +${JOB_RECOMMENDATION_WEIGHTS.experience}`
        );
      }
      if (matchesLocation) {
        matchScore += JOB_RECOMMENDATION_WEIGHTS.location;
        reasons.push(`Lokasi +${JOB_RECOMMENDATION_WEIGHTS.location}`);
      }
      if (matchesApplicationHistory) {
        matchScore += JOB_RECOMMENDATION_WEIGHTS.applicationHistory;
        reasons.push(
          `Riwayat lamaran +${JOB_RECOMMENDATION_WEIGHTS.applicationHistory}`
        );
      }

      return { ...job, matchScore, reasons };
    })
    .filter((job) => job.matchScore > 0)
    .sort(
      (a, b) =>
        b.matchScore - a.matchScore ||
        String(a.workDate || '').localeCompare(String(b.workDate || '')) ||
        Number(b.rate || 0) - Number(a.rate || 0)
    );

  return {
    recommendations,
    fallbackJobs: eligibleJobs,
    fallbackReason: recommendations.length === 0 ? 'no_match' : null,
    missingExperience,
    missingLocation
  };
};

const getHPlus2DateLabel = () => {
  const dt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
  return dt.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const loadPersistedSession = () => {
  const fallback = {
    authenticatedRole: null,
    accountId: null,
    activeView: 'landing',
    workerSubTab: 'explore',
    hrdSubTab: 'jobs',
    profileStep: 1
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(HARIAN_SESSION_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const accountId =
      typeof parsed.accountId === 'string' &&
      loadPersistedAccounts().some(
        (acc) =>
          acc.id === parsed.accountId && acc.role === parsed.authenticatedRole
      )
        ? parsed.accountId
        : null;
    // A session is only valid when it points at a registered account.
    const role =
      accountId &&
      (parsed.authenticatedRole === 'worker' || parsed.authenticatedRole === 'hrd')
        ? parsed.authenticatedRole
        : null;

    let view = parsed.activeView || 'landing';
    if (role === 'worker') {
      if (view !== 'worker' && view !== 'profile') view = 'worker';
    } else if (role === 'hrd') {
      if (view !== 'hrd' && view !== 'profile') view = 'hrd';
    } else {
      const publicViews = [
        'landing',
        'login',
        'register',
        'onboarding-worker',
        'onboarding-hrd'
      ];
      if (!publicViews.includes(view)) view = 'landing';
    }

    const workerSubTab =
      parsed.workerSubTab === 'applications' ? 'applications' : 'explore';
    const hrdSubTab = [
      'jobs',
      'applicants',
      'mfep',
      'escrow',
      'receipts'
    ].includes(parsed.hrdSubTab)
      ? parsed.hrdSubTab
      : 'jobs';
    const profileStep = parsed.profileStep === 2 ? 2 : 1;

    return {
      authenticatedRole: role,
      accountId: role ? accountId : null,
      activeView: view,
      workerSubTab,
      hrdSubTab,
      profileStep
    };
  } catch {
    return fallback;
  }
};
const RUNTIME_LARGE_FILE_CACHE = new Map();
const ALLOWED_DOC_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'];
const MAX_DOC_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const formatFileSize = (bytes) => {
  const num = Number(bytes || 0);
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
};

const createSeedDoc = (id, docType, fileName, fileSize, mimeType = 'application/pdf') => ({
  id,
  docType,
  fileName,
  fileSize,
  mimeType,
  uploadedAt: 'Terverifikasi Sistem',
  dataUrl: null
});

const buildGeneratedDocumentHtml = (doc, ownerName = 'Kandidat Harian') => {
  const safeOwner = String(ownerName || 'Kandidat Harian').replace(/[<>&"]/g, '');
  const safeName = String(doc?.fileName || 'Dokumen.pdf').replace(/[<>&"]/g, '');
  const safeType = String(doc?.docType || 'Dokumen Persyaratan').replace(/[<>&"]/g, '');
  return [
    '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>' + safeName + '</title>',
    '<style>body{font-family:Inter,Arial,sans-serif;background:#F3F7FF;color:#091326;margin:0;padding:28px}',
    '.sheet{max-width:640px;margin:0 auto;background:#fff;border:1px solid #CBDDFC;border-radius:16px;padding:28px;box-shadow:0 12px 32px rgba(29,111,232,0.08)}',
    '.badge{display:inline-block;padding:4px 10px;border-radius:999px;background:#DCE8FD;color:#1D6FE8;font-size:11px;font-weight:700}',
    'h1{font-size:18px;margin:12px 0 4px}p,li{font-size:13px;line-height:1.6;color:#334463}',
    '.meta{margin-top:16px;padding:14px;border-radius:12px;background:#F5F8FF;border:1px solid #DCE8FD;font-size:12px}</style></head><body>',
    '<div class="sheet"><span class="badge">BERKAS PERSYARATAN HARIAN • ' + safeType.toUpperCase() + '</span>',
    '<h1>' + safeName + '</h1>',
    '<p>Pemilik Berkas: <strong>' + safeOwner + '</strong></p>',
    '<div class="meta"><div><strong>Jenis Dokumen:</strong> ' + safeType + '</div>',
    '<div><strong>Ukuran File:</strong> ' + formatFileSize(doc?.fileSize || 184320) + '</div>',
    '<div><strong>Status Verifikasi:</strong> Format &amp; Ukuran Valid (&le; 5 MB) — Terhubung ke Database Lamaran HRD</div></div>',
    '<p style="margin-top:18px">Dokumen ini tersimpan di ekosistem rekrutmen <strong>har/an</strong> untuk keperluan verifikasi kelayakan kandidat oleh Instansi/HRD.</p>',
    '</div></body></html>'
  ].join('');
};

const validateAndReadUploadFile = (file, docType) =>
  new Promise((resolve) => {
    if (!file) {
      resolve({ ok: false, error: 'Silakan pilih file dokumen terlebih dahulu.' });
      return;
    }
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!ALLOWED_DOC_EXTENSIONS.includes(ext)) {
      resolve({
        ok: false,
        error: `Format file "${file.name}" tidak didukung. Gunakan format PDF, JPG, PNG, DOC, atau DOCX.`
      });
      return;
    }
    if (file.size <= 0) {
      resolve({
        ok: false,
        error: `File "${file.name}" kosong (0 byte). Pilih berkas yang valid.`
      });
      return;
    }
    if (file.size > MAX_DOC_SIZE_BYTES) {
      resolve({
        ok: false,
        error: `Ukuran file "${file.name}" (${formatFileSize(file.size)}) melebihi batas maksimal 5 MB.`
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const docId = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const resultDataUrl = typeof reader.result === 'string' ? reader.result : null;
      if (resultDataUrl) {
        RUNTIME_LARGE_FILE_CACHE.set(docId, resultDataUrl);
      }
      resolve({
        ok: true,
        doc: {
          id: docId,
          docType,
          fileName: file.name,
          fileSize: file.size,
          mimeType: file.type || (ext === 'pdf' ? 'application/pdf' : 'application/octet-stream'),
          uploadedAt: new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
          }) + ' WIB',
          dataUrl: resultDataUrl
        }
      });
    };
    reader.onerror = () => {
      resolve({
        ok: false,
        error: `Gagal membaca berkas "${file.name}". Silakan coba unggah ulang.`
      });
    };
    reader.readAsDataURL(file);
  });

const NativeModalDialog = ({
  open,
  onClose,
  labelledBy,
  allowOutsideClose = true,
  maxWidthClass = 'max-w-xl',
  dialogClassName = '',
  children
}) => {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        try {
          dialog.showModal();
        } catch {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isPointerOutside = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      {...{ closedby: allowOutsideClose ? 'any' : 'closerequest' }}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        if (onClose) onClose();
      }}
      onPointerDown={(e) => {
        if (!allowOutsideClose) return;
        pressedOutsideRef.current = isPointerOutside(e);
      }}
      onPointerUp={(e) => {
        if (!allowOutsideClose) return;
        if (pressedOutsideRef.current && isPointerOutside(e)) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={`harian-native-dialog ${maxWidthClass} ${dialogClassName}`}
    >
      <div className="harian-surface-card w-full p-6 sm:p-7 max-h-[88vh] overflow-y-auto text-left">
        {children}
      </div>
    </dialog>
  );
};

const INITIAL_WORKER_PROFILE = {
  id: 'worker-demo-budi',
  fullName: 'Budi Santoso',
  phone: '+62 812-3456-7890',
  city: 'Bekasi, Jawa Barat',
  bio: 'Pekerja harian cekatan dengan pengalaman operasional gudang, sortir paket logistik, dan pelayanan event dengan kehadiran tepat waktu.',
  bankName: 'BCA',
  accountNumber: '7410889210',
  accountHolder: 'Budi Santoso',
  bankAccount: 'BCA - 7410889210 (Budi Santoso)',
  experiences: [
    {
      id: 'exp-1',
      role: 'Delivery Driver & Warehouse Helper',
      company: 'Speedy Deliveries Inc',
      period: 'Jan 2025 - Des 2025',
      description:
        'Sortir paket logistik harian, pemindaian barcode, dan operasional gudang shift malam.'
    }
  ]
};

const INITIAL_HRD_PROFILE = {
  companyName: 'PT Karya Maju',
  industry: 'Event & Pameran',
  picContact: 'Rina Wijaya (+62 811-2233-4455)',
  location: 'Jakarta & Tangerang',
  description:
    'Instansi penyelenggara pameran nasional dan manajemen operasional gudang terpadu yang berkomitmen pada transparansi upah harian via Payment Gateway.',
  paymentMethod: 'Virtual Account BCA (Escrow HarianPay)'
};

// Empty profiles for newly registered accounts (and the signed-out register form).
const createBlankWorkerProfile = (id = '') => ({
  id,
  fullName: '',
  phone: '',
  city: '',
  bio: '',
  bankName: 'BCA',
  accountNumber: '',
  accountHolder: '',
  bankAccount: '',
  experiences: []
});

const createBlankHrdProfile = () => ({
  companyName: '',
  industry: '',
  picContact: '',
  location: '',
  description: '',
  paymentMethod: 'Virtual Account BCA (Escrow HarianPay)'
});

const getTodayIsoDate = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatWorkDateLabel = (isoDate) => {
  if (!isoDate) return '-';
  const parts = String(isoDate).split('-');
  if (parts.length !== 3) return String(isoDate);
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dt.getTime())) return String(isoDate);
  return dt.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const INITIAL_JOBS = [
  {
    id: 'job-1',
    title: 'Warehouse Packer (Night Shift)',
    company: 'FastLogistics ID',
    location: 'Bekasi',
    rate: 175000,
    workDate: '2026-11-28',
    workTime: '22:00 - 06:00',
    scheduleType: 'Night Shift',
    category: 'Logistics & Warehouse',
    quota: 15,
    applicantsCount: 12,
    escrowHeld: 2625000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Budi Hartono (Supervisor Shift Malam)',
    picPhone: '+62 812-8890-1122',
    dresscode: 'Sepatu tertutup (safety shoes diutamakan), celana panjang rapi.',
    description:
      'Mencari tenaga packer harian cekatan untuk memenuhi lonjakan pesanan kampanye bulanan di gudang utama Bekasi. Melakukan pemindaian barcode dan pelabelan paket sesuai SOP.'
  },
  {
    id: 'job-2',
    title: 'SPG Event Pameran',
    company: 'PT Karya Maju',
    location: 'ICE BSD',
    rate: 250000,
    workDate: '2026-11-29',
    workTime: '09:00 - 17:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 10,
    applicantsCount: 8,
    escrowHeld: 2500000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Coordinator)',
    picPhone: '+62 811-9021-3344',
    dresscode: 'Kemeja putih bersih, celana bahan rapi, sepatu kets bersih.',
    description:
      'Menyambut pengunjung booth pameran elektronik nasional, menjelaskan katalog promo produk, serta membantu registrasi pengunjung di aplikasi acara.'
  },
  {
    id: 'job-3',
    title: 'Banquet Waiter / Waitress',
    company: 'Hotel Mulia Senayan',
    location: 'Jakarta',
    rate: 185000,
    workDate: '2026-11-30',
    workTime: '07:00 - 15:00',
    scheduleType: 'Morning Shift',
    category: 'Hospitality',
    quota: 20,
    applicantsCount: 9,
    escrowHeld: 3700000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Hendra Kusuma (Banquet Captain)',
    picPhone: '+62 813-7788-9900',
    dresscode: 'Kemeja putih lengan panjang, celana kain formal, pantofel.',
    description:
      'Melayani jamuan konferensi nasional di ballroom utama, menata table set-up standar perhotelan bintang lima, dan menjaga kerapihan area prasmanan.'
  },
  {
    id: 'job-4',
    title: 'Kitchen Helper Harian',
    company: 'Restoran FGH Sudirman',
    location: 'Jakarta',
    rate: 150000,
    workDate: '2026-12-01',
    workTime: '10:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Food & Beverage',
    quota: 8,
    applicantsCount: 5,
    escrowHeld: 0,
    escrowStage: 'UNPAID',
    status: 'OPEN',
    picName: 'Chef Antonius',
    picPhone: '+62 815-4433-2211',
    dresscode: 'Kaos polos rapi, apron disediakan di lokasi, sepatu anti-slip.',
    description:
      'Membantu persiapan bahan masakan dapur utama, menjaga sanitasi peralatan masak, dan membantu pengemasan pesanan pesan-antar.'
  },
  {
    id: 'job-5',
    title: 'Crew Bongkar Muat Logistik',
    company: 'PT Karya Maju',
    location: 'Bekasi',
    rate: 190000,
    workDate: '2026-12-02',
    workTime: '08:00 - 16:00',
    scheduleType: 'Morning Shift',
    category: 'Logistics & Warehouse',
    quota: 12,
    applicantsCount: 6,
    escrowHeld: 2280000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Darmawan Putra (Koordinator Gudang)',
    picPhone: '+62 812-7700-8811',
    dresscode: 'Kaos lengan pendek rapi, celana panjang kerja, sepatu tertutup.',
    description:
      'Membantu pemindahan palet barang masuk dari armada ekspedisi, pengecekan jumlah karton, serta penataan rak area staging.'
  },
  {
    id: 'job-6',
    title: 'Usher & Registrasi Seminar Nasional',
    company: 'PT Karya Maju',
    location: 'Jakarta',
    rate: 220000,
    workDate: '2026-12-03',
    workTime: '07:30 - 15:30',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 8,
    applicantsCount: 5,
    escrowHeld: 1760000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Coordinator)',
    picPhone: '+62 811-9021-3344',
    dresscode: 'Blazer gelap atau kemeja putih formal, sepatu pantofel/flat rapi.',
    description:
      'Memandu tamu VIP dan peserta seminar menuju ruang auditorium, melakukan scan QR tiket masuk, dan membagikan seminar kit.'
  },
  {
    id: 'job-7',
    title: 'Kurir Sortir Promo Flash Sale (Arsip)',
    company: 'FastLogistics ID',
    location: 'Bekasi',
    rate: 165000,
    workDate: '2026-11-24',
    workTime: '20:00 - 04:00',
    scheduleType: 'Night Shift',
    category: 'Logistics & Warehouse',
    quota: 6,
    applicantsCount: 6,
    escrowHeld: 0,
    escrowStage: 'REFUNDED_CLOSED',
    status: 'CLOSED',
    picName: 'Budi Hartono (Supervisor Shift Malam)',
    picPhone: '+62 812-8890-1122',
    dresscode: 'Sepatu tertutup dan rompi keselamatan disediakan di lokasi.',
    description:
      'Lowongan promo mingguan yang telah ditutup dan disembunyikan dari pencarian aktif pelamar (contoh status Ditutup untuk uji coba US-08).'
  },
  {
    id: 'job-8',
    title: 'Crew Booth Pameran Otomotif',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'ICE BSD',
    rate: 230000,
    workDate: '2026-12-05',
    workTime: '09:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 6,
    applicantsCount: 2,
    escrowHeld: 1380000,
    escrowDisbursed: 0,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Manager)',
    picPhone: '+62 811-2233-4455',
    dresscode: 'Kemeja hitam rapi, celana panjang hitam, sepatu pantofel.',
    description:
      'Menjaga booth pameran otomotif, menyambut pengunjung, membagikan brosur, dan membantu demo produk bersama tim sales.'
  },
  {
    id: 'job-9',
    title: 'Petugas Ticketing & Gate Konser',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Jakarta',
    rate: 210000,
    workDate: '2026-12-06',
    workTime: '15:00 - 23:00',
    scheduleType: 'Night Shift',
    category: 'Event Staff',
    quota: 10,
    applicantsCount: 2,
    escrowHeld: 0,
    escrowDisbursed: 0,
    escrowStage: 'UNPAID',
    status: 'OPEN',
    picName: 'Fikri Ananda (Koordinator Gate)',
    picPhone: '+62 812-5544-3322',
    dresscode: 'Kaos panitia disediakan, celana jeans gelap, sepatu sneakers.',
    description:
      'Memindai e-ticket pengunjung, mengatur antrean gate masuk, dan membantu pemeriksaan gelang akses area konser.'
  },
  {
    id: 'job-10',
    title: 'Helper Gudang Merchandise Event',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Bekasi',
    rate: 180000,
    workDate: '2026-12-04',
    workTime: '08:00 - 16:00',
    scheduleType: 'Morning Shift',
    category: 'Logistics & Warehouse',
    quota: 5,
    applicantsCount: 1,
    escrowHeld: 900000,
    escrowDisbursed: 0,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Darmawan Putra (Koordinator Gudang)',
    picPhone: '+62 812-7700-8811',
    dresscode: 'Kaos rapi, celana panjang kerja, sepatu tertutup.',
    description:
      'Menghitung stok merchandise event, packing paket goodie bag, dan menyiapkan pengiriman ke lokasi acara.'
  },
  {
    id: 'job-11',
    title: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Jakarta',
    rate: 200000,
    workDate: '2026-11-22',
    workTime: '10:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 2,
    applicantsCount: 2,
    escrowHeld: 0,
    escrowDisbursed: 400000,
    escrowStage: 'PAID_H2',
    status: 'COMPLETED',
    picName: 'Rina Wijaya (Event Manager)',
    picPhone: '+62 811-2233-4455',
    dresscode: 'Kaos hitam, celana panjang, sepatu tertutup.',
    description:
      'Lowongan yang sudah selesai dan gajinya sudah dicairkan (contoh untuk uji coba rating pekerja US-23).'
  }
];

const INITIAL_APPLICATIONS = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Warehouse Packer (Night Shift)',
    company: 'FastLogistics ID',
    rate: 175000,
    status: 'Pending',
    appliedAt: 'Hari ini, 14:20 WIB',
    documents: [
      createSeedDoc('seed-app1-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app1-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  },
  {
    id: 'app-3',
    jobId: 'job-6',
    jobTitle: 'Usher & Registrasi Seminar Nasional',
    company: 'PT Karya Maju',
    rate: 220000,
    status: 'Diterima',
    appliedAt: 'Kemarin, 16:05 WIB',
    documents: [
      createSeedDoc('seed-app3-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app3-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-app3-sk', 'Surat Pendukung', 'Sertifikat_Event_Budi.pdf', 184000)
    ]
  },
  {
    id: 'app-2',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    company: 'Restoran FGH Sudirman',
    rate: 150000,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    documents: [
      createSeedDoc('seed-app2-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app2-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  }
];

const INITIAL_CANDIDATES = [
  {
    id: 'cand-1',
    applicationId: 'app-1',
    jobId: 'job-1',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 90,
    avail: 92,
    dist: 90,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 14:20 WIB',
    notes: 'Berpengalaman sortir paket & siap shift malam.',
    documents: [
      createSeedDoc('seed-c1-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c1-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-c1-sk', 'Surat Pendukung', 'Paklaring_SpeedyDeliveries.pdf', 310000)
    ]
  },
  {
    id: 'cand-2',
    applicationId: null,
    jobId: 'job-1',
    name: 'Gede Bagus Teguh Saka Phalguna',
    email: 'gede.saka@gmail.com',
    phone: '+62 813-9988-7766',
    city: 'Bekasi Barat',
    bankAccount: 'Mandiri - 1370009912345 (Gede Bagus Teguh)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 89,
    avail: 90,
    dist: 86,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 19:10 WIB',
    notes: 'Dokumen KTP & CV lengkap, fisik prima dan siap shift malam.',
    documents: [
      createSeedDoc('seed-c2-cv', 'CV', 'CV_Gede_Bagus_Teguh.pdf', 276000),
      createSeedDoc('seed-c2-ktp', 'KTP', 'KTP_Gede_Bagus.pdf', 164000)
    ]
  },
  {
    id: 'cand-5',
    applicationId: null,
    jobId: 'job-1',
    name: 'Raka Pratama Wijaya',
    email: 'raka.pratama@gmail.com',
    phone: '+62 812-5544-3322',
    city: 'Bekasi Timur',
    bankAccount: '',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 87,
    avail: 94,
    dist: 92,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 17:45 WIB',
    notes: 'Berpengalaman scanner barcode gudang e-commerce (rekening pencairan belum dilengkapi).',
    documents: [
      createSeedDoc('seed-c5-cv', 'CV', 'CV_Raka_Pratama_Logistik.pdf', 231000),
      createSeedDoc('seed-c5-ktp', 'KTP', 'KTP_Raka_Pratama.jpg', 175000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-6',
    applicationId: null,
    jobId: 'job-1',
    name: 'Siti Rahmawati',
    email: 'siti.rahmawati@gmail.com',
    phone: '+62 856-9123-4411',
    city: 'Tambun, Bekasi',
    bankAccount: 'BRI - 0341010445566 (Siti Rahmawati)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 91,
    avail: 88,
    dist: 89,
    doc: 100,
    status: 'Diterima',
    appliedAt: '2 Hari Lalu',
    notes: 'Kelengkapan dokumen sangat baik dan siap jadwal malam.',
    documents: [
      createSeedDoc('seed-c6-cv', 'CV', 'CV_Siti_Rahmawati.pdf', 214000),
      createSeedDoc('seed-c6-ktp', 'KTP', 'KTP_Siti_Rahmawati.jpg', 168000, 'image/jpeg'),
      createSeedDoc('seed-c6-sk', 'Surat Pendukung', 'Surat_Sehat_Siti.pdf', 142000)
    ]
  },
  {
    id: 'cand-3',
    applicationId: null,
    jobId: 'job-2',
    name: 'Ida Bagus Ngurah Sanjaya',
    email: 'ngurah.sanjaya@gmail.com',
    phone: '+62 817-6655-4433',
    city: 'BSD, Tangerang Selatan',
    bankAccount: 'BNI - 0882314455 (Ida Bagus Ngurah)',
    roleTarget: 'SPG Event Pameran',
    exp: 84,
    avail: 86,
    dist: 82,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Kemarin, 11:05 WIB',
    notes: 'Komunikatif, pernah bertugas di pameran ICE BSD.',
    documents: [
      createSeedDoc('seed-c3-cv', 'CV', 'CV_Ngurah_Sanjaya_Event.pdf', 312000),
      createSeedDoc('seed-c3-ktp', 'KTP', 'KTP_Ngurah_Sanjaya.jpg', 205000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-7',
    applicationId: null,
    jobId: 'job-2',
    name: 'Nadia Putri Kusuma',
    email: 'nadia.kusuma@gmail.com',
    phone: '+62 811-7890-2211',
    city: 'Serpong, Tangerang',
    bankAccount: 'BCA - 5271098876 (Nadia Putri Kusuma)',
    roleTarget: 'SPG Event Pameran',
    exp: 93,
    avail: 95,
    dist: 96,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 09:30 WIB',
    notes: 'Berpengalaman sebagai SPG pameran teknologi & fasih presentasi produk.',
    documents: [
      createSeedDoc('seed-c7-cv', 'CV', 'CV_Nadia_Putri_SPG.pdf', 298000),
      createSeedDoc('seed-c7-ktp', 'KTP', 'KTP_Nadia_Putri.jpg', 182000, 'image/jpeg'),
      createSeedDoc('seed-c7-sk', 'Surat Pendukung', 'Portofolio_Event_Nadia.pdf', 415000)
    ]
  },
  {
    id: 'cand-8',
    applicationId: null,
    jobId: 'job-2',
    name: 'Aulia Azzahra',
    email: 'aulia.azzahra@gmail.com',
    phone: '+62 818-4411-9090',
    city: 'Bintaro, Tangerang Selatan',
    bankAccount: 'GoPay - 081844119090 (Aulia Azzahra)',
    roleTarget: 'SPG Event Pameran',
    exp: 88,
    avail: 91,
    dist: 90,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 13:20 WIB',
    notes: 'Ramah, rapi, dan siap bertugas penuh di booth ICE BSD.',
    documents: [
      createSeedDoc('seed-c8-cv', 'CV', 'CV_Aulia_Azzahra.pdf', 260000),
      createSeedDoc('seed-c8-ktp', 'KTP', 'KTP_Aulia_Azzahra.pdf', 171000)
    ]
  },
  {
    id: 'cand-9',
    applicationId: null,
    jobId: 'job-2',
    name: 'Fajar Nugroho',
    email: 'fajar.nugroho@gmail.com',
    phone: '+62 852-3311-7788',
    city: 'Depok, Jawa Barat',
    bankAccount: 'DANA - 085233117788 (Fajar Nugroho)',
    roleTarget: 'SPG Event Pameran',
    exp: 68,
    avail: 70,
    dist: 65,
    doc: 80,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    notes: 'Jadwal tidak sesuai shift penuh pameran.',
    documents: [
      createSeedDoc('seed-c9-cv', 'CV', 'CV_Fajar_Nugroho.pdf', 198000)
    ]
  },
  {
    id: 'cand-4',
    applicationId: null,
    jobId: 'job-3',
    name: 'Dwito Fajar Septianto',
    email: 'dwito.fajar@gmail.com',
    phone: '+62 857-2211-3399',
    city: 'Jakarta Pusat',
    bankAccount: 'Mandiri - 122000881234 (Dwito Fajar)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 78,
    avail: 82,
    dist: 79,
    doc: 88,
    status: 'Pending',
    appliedAt: '2 Hari Lalu',
    notes: 'Memiliki pengalaman table service perhotelan.',
    documents: [
      createSeedDoc('seed-c4-cv', 'CV', 'CV_Dwito_Fajar_Hospitality.pdf', 229000),
      createSeedDoc('seed-c4-ktp', 'KTP', 'KTP_Dwito_Fajar.pdf', 178000)
    ]
  },
  {
    id: 'cand-10',
    applicationId: null,
    jobId: 'job-3',
    name: 'Dimas Arya Saputra',
    email: 'dimas.arya@gmail.com',
    phone: '+62 813-4567-8899',
    city: 'Jakarta Selatan',
    bankAccount: 'BCA - 6080112233 (Dimas Arya Saputra)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 90,
    avail: 89,
    dist: 93,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 15:40 WIB',
    notes: 'Lulusan perhotelan, menguasai standar fine dining & banquet.',
    documents: [
      createSeedDoc('seed-c10-cv', 'CV', 'CV_Dimas_Arya_Banquet.pdf', 284000),
      createSeedDoc('seed-c10-ktp', 'KTP', 'KTP_Dimas_Arya.jpg', 190000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-11',
    applicationId: 'app-3',
    jobId: 'job-6',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Usher & Registrasi Seminar Nasional',
    exp: 90,
    avail: 94,
    dist: 88,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 16:05 WIB',
    notes: 'Kandidat diterima untuk posisi usher registrasi seminar nasional.',
    documents: [
      createSeedDoc('seed-c11-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c11-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-c11-sk', 'Surat Pendukung', 'Sertifikat_Event_Budi.pdf', 184000)
    ]
  },
  {
    id: 'cand-12',
    applicationId: 'app-2',
    jobId: 'job-4',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 90,
    avail: 80,
    dist: 75,
    doc: 95,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    notes: 'Kuota shift dapur pada jadwal tersebut sudah terisi kandidat lain.',
    documents: [
      createSeedDoc('seed-c12-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c12-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-13',
    applicationId: null,
    jobId: 'job-4',
    name: 'Rina Marlina',
    email: 'rina.marlina@gmail.com',
    phone: '+62 813-2211-7788',
    city: 'Jakarta Selatan',
    bankAccount: 'Mandiri - 1270011223344 (Rina Marlina)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 88,
    avail: 92,
    dist: 95,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 08:40 WIB',
    notes: 'Berpengalaman sebagai helper dapur katering dan restoran cepat saji.',
    documents: [
      createSeedDoc('seed-c13-cv', 'CV', 'CV_Rina_Marlina_Dapur.pdf', 231000),
      createSeedDoc('seed-c13-ktp', 'KTP', 'KTP_Rina_Marlina.jpg', 186000, 'image/jpeg'),
      createSeedDoc('seed-c13-sk', 'Surat Pendukung', 'Sertifikat_Food_Handler_Rina.pdf', 172000)
    ]
  },
  {
    id: 'cand-14',
    applicationId: null,
    jobId: 'job-4',
    name: 'Agus Salim',
    email: 'agus.salim@gmail.com',
    phone: '+62 857-6600-1122',
    city: 'Jakarta Pusat',
    bankAccount: 'BRI - 002101000123456 (Agus Salim)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 76,
    avail: 85,
    dist: 90,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 09:15 WIB',
    notes: 'Pernah bekerja sebagai steward dan pencuci piring di restoran hotel.',
    documents: [
      createSeedDoc('seed-c14-cv', 'CV', 'CV_Agus_Salim.pdf', 205000),
      createSeedDoc('seed-c14-ktp', 'KTP', 'KTP_Agus_Salim.jpg', 179000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-15',
    applicationId: null,
    jobId: 'job-3',
    name: 'Putri Ayu Lestari',
    email: 'putri.ayu@gmail.com',
    phone: '+62 812-7788-9900',
    city: 'Jakarta Selatan',
    bankAccount: 'BNI - 0987654321 (Putri Ayu Lestari)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 92,
    avail: 90,
    dist: 92,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 11:30 WIB',
    notes: 'Pengalaman banquet di dua hotel bintang lima, siap shift penuh.',
    documents: [
      createSeedDoc('seed-c15-cv', 'CV', 'CV_Putri_Ayu_Banquet.pdf', 262000),
      createSeedDoc('seed-c15-ktp', 'KTP', 'KTP_Putri_Ayu.jpg', 188000, 'image/jpeg'),
      createSeedDoc('seed-c15-sk', 'Surat Pendukung', 'Sertifikat_Banquet_Putri.pdf', 191000)
    ]
  },
  {
    id: 'cand-16',
    applicationId: null,
    jobId: 'job-5',
    name: 'Hendra Kurniawan',
    email: 'hendra.kurniawan@gmail.com',
    phone: '+62 813-4455-6677',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 5512340987 (Hendra Kurniawan)',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 86,
    avail: 88,
    dist: 94,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 07:50 WIB',
    notes: 'Pengalaman bongkar muat di gudang ekspedisi selama 2 tahun.',
    documents: [
      createSeedDoc('seed-c16-cv', 'CV', 'CV_Hendra_Kurniawan.pdf', 248000),
      createSeedDoc('seed-c16-ktp', 'KTP', 'KTP_Hendra_Kurniawan.jpg', 202000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-17',
    applicationId: null,
    jobId: 'job-5',
    name: 'Yusuf Maulana',
    email: 'yusuf.maulana@gmail.com',
    phone: '+62 821-9988-1122',
    city: 'Cikarang, Bekasi',
    bankAccount: 'BRI - 004501002233445 (Yusuf Maulana)',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 90,
    avail: 92,
    dist: 90,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 08:20 WIB',
    notes: 'Terbiasa operasional hand pallet dan penataan rak gudang.',
    documents: [
      createSeedDoc('seed-c17-cv', 'CV', 'CV_Yusuf_Maulana.pdf', 251000),
      createSeedDoc('seed-c17-ktp', 'KTP', 'KTP_Yusuf_Maulana.jpg', 204000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-18',
    applicationId: null,
    jobId: 'job-5',
    name: 'Bayu Setiawan',
    email: 'bayu.setiawan@gmail.com',
    phone: '+62 838-1122-3344',
    city: 'Bekasi Timur',
    bankAccount: '',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 72,
    avail: 80,
    dist: 92,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Hari ini, 10:05 WIB',
    notes: 'Fresh graduate SMK logistik, fisik prima dan siap shift pagi.',
    documents: [
      createSeedDoc('seed-c18-cv', 'CV', 'CV_Bayu_Setiawan.pdf', 254000),
      createSeedDoc('seed-c18-ktp', 'KTP', 'KTP_Bayu_Setiawan.jpg', 206000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-19',
    applicationId: null,
    jobId: 'job-8',
    name: 'Melati Anggraini',
    email: 'melati.anggraini@gmail.com',
    phone: '+62 812-6677-8899',
    city: 'BSD, Tangerang Selatan',
    bankAccount: 'Mandiri - 1560099887766 (Melati Anggraini)',
    roleTarget: 'Crew Booth Pameran Otomotif',
    exp: 88,
    avail: 86,
    dist: 95,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 11:10 WIB',
    notes: 'Pernah menjadi brand ambassador di pameran otomotif GIIAS.',
    documents: [
      createSeedDoc('seed-c19-cv', 'CV', 'CV_Melati_Anggraini.pdf', 257000),
      createSeedDoc('seed-c19-ktp', 'KTP', 'KTP_Melati_Anggraini.jpg', 208000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-20',
    applicationId: null,
    jobId: 'job-8',
    name: 'Kevin Wijaya',
    email: 'kevin.wijaya@gmail.com',
    phone: '+62 878-3344-5566',
    city: 'Serpong, Tangerang',
    bankAccount: 'BCA - 6011223344 (Kevin Wijaya)',
    roleTarget: 'Crew Booth Pameran Otomotif',
    exp: 84,
    avail: 90,
    dist: 92,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 13:45 WIB',
    notes: 'Fasih bahasa Inggris, berpengalaman demo produk di booth.',
    documents: [
      createSeedDoc('seed-c20-cv', 'CV', 'CV_Kevin_Wijaya.pdf', 260000),
      createSeedDoc('seed-c20-ktp', 'KTP', 'KTP_Kevin_Wijaya.jpg', 210000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-21',
    applicationId: null,
    jobId: 'job-9',
    name: 'Sinta Dewi Lestari',
    email: 'sinta.dewi@gmail.com',
    phone: '+62 813-7788-2211',
    city: 'Jakarta Timur',
    bankAccount: 'BNI - 0765432198 (Sinta Dewi Lestari)',
    roleTarget: 'Petugas Ticketing & Gate Konser',
    exp: 80,
    avail: 88,
    dist: 86,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 12:30 WIB',
    notes: 'Berpengalaman ticketing di beberapa konser musik di GBK.',
    documents: [
      createSeedDoc('seed-c21-cv', 'CV', 'CV_Sinta_Dewi_Lestari.pdf', 263000),
      createSeedDoc('seed-c21-ktp', 'KTP', 'KTP_Sinta_Dewi_Lestari.jpg', 212000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-22',
    applicationId: null,
    jobId: 'job-9',
    name: 'Rizky Ramadhan',
    email: 'rizky.ramadhan@gmail.com',
    phone: '+62 857-2233-6644',
    city: 'Depok, Jawa Barat',
    bankAccount: 'BCA - 7023344556 (Rizky Ramadhan)',
    roleTarget: 'Petugas Ticketing & Gate Konser',
    exp: 74,
    avail: 90,
    dist: 80,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Hari ini, 13:05 WIB',
    notes: 'Pernah menjadi crowd control di festival musik tahunan.',
    documents: [
      createSeedDoc('seed-c22-cv', 'CV', 'CV_Rizky_Ramadhan.pdf', 266000),
      createSeedDoc('seed-c22-ktp', 'KTP', 'KTP_Rizky_Ramadhan.jpg', 214000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-23',
    applicationId: null,
    jobId: 'job-10',
    name: 'Taufik Hidayat',
    email: 'taufik.hidayat@gmail.com',
    phone: '+62 819-4455-7788',
    city: 'Bekasi Barat',
    bankAccount: 'BRI - 003301004455667 (Taufik Hidayat)',
    roleTarget: 'Helper Gudang Merchandise Event',
    exp: 82,
    avail: 86,
    dist: 94,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Kemarin, 15:20 WIB',
    notes: 'Terbiasa stock opname dan packing paket e-commerce.',
    documents: [
      createSeedDoc('seed-c23-cv', 'CV', 'CV_Taufik_Hidayat.pdf', 269000),
      createSeedDoc('seed-c23-ktp', 'KTP', 'KTP_Taufik_Hidayat.jpg', 216000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-24',
    applicationId: null,
    jobId: 'job-11',
    name: 'Larasati Putri',
    email: 'larasati.putri@gmail.com',
    phone: '+62 812-9900-1133',
    city: 'Jakarta Selatan',
    bankAccount: 'BCA - 8123456789 (Larasati Putri)',
    roleTarget: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    exp: 88,
    avail: 90,
    dist: 92,
    doc: 100,
    status: 'Gaji Cair H+2',
    appliedAt: '20 Nov 2026, 09:10 WIB',
    notes: 'Rapi dan teliti dalam menata dekorasi meja gala dinner.',
    payoutStatus: 'DISBURSED_H2',
    payoutReleasedAt: '22 Nov 2026, 19:00 WIB',
    payoutEstimatedDate: '24 Nov 2026',
    payoutBankAccount: 'BCA - 8123456789 (Larasati Putri)',
    payoutGrossAmount: 200000,
    payoutFeeAmount: 20000,
    payoutNetAmount: 180000,
    payoutFailureReason: '',
    documents: [
      createSeedDoc('seed-c24-cv', 'CV', 'CV_Larasati_Putri.pdf', 272000),
      createSeedDoc('seed-c24-ktp', 'KTP', 'KTP_Larasati_Putri.jpg', 218000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-25',
    applicationId: null,
    jobId: 'job-11',
    name: 'Andre Gunawan',
    email: 'andre.gunawan@gmail.com',
    phone: '+62 821-6655-4433',
    city: 'Jakarta Pusat',
    bankAccount: 'Mandiri - 1270099001122 (Andre Gunawan)',
    roleTarget: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    exp: 85,
    avail: 88,
    dist: 90,
    doc: 95,
    status: 'Gaji Cair H+2',
    appliedAt: '20 Nov 2026, 10:25 WIB',
    notes: 'Cekatan memasang rigging dekorasi dan backdrop panggung.',
    payoutStatus: 'DISBURSED_H2',
    payoutReleasedAt: '22 Nov 2026, 19:00 WIB',
    payoutEstimatedDate: '24 Nov 2026',
    payoutBankAccount: 'Mandiri - 1270099001122 (Andre Gunawan)',
    payoutGrossAmount: 200000,
    payoutFeeAmount: 20000,
    payoutNetAmount: 180000,
    payoutFailureReason: '',
    documents: [
      createSeedDoc('seed-c25-cv', 'CV', 'CV_Andre_Gunawan.pdf', 275000),
      createSeedDoc('seed-c25-ktp', 'KTP', 'KTP_Andre_Gunawan.jpg', 220000, 'image/jpeg')
    ]
  }
];

const WORKER_RATING_CRITERIA = [
  { key: 'punctuality', label: 'Ketepatan waktu' },
  { key: 'completion', label: 'Penyelesaian tugas' },
  { key: 'communication', label: 'Komunikasi' },
  { key: 'professionalism', label: 'Profesionalisme' }
];

// Fictional values for the HRD demo; edit this map to change the displayed ratings.
const DEMO_WORKER_RATINGS = {
  'worker-demo-budi': {
    punctuality: 4.8,
    completion: 4.9,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 5
  },
  'worker-cand-2': {
    punctuality: 4.5,
    completion: 4.7,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 4
  },
  'worker-cand-5': {
    punctuality: 4.3,
    completion: 4.6,
    communication: 4.2,
    professionalism: 4.5,
    reviewCount: 3
  },
  'worker-cand-6': {
    punctuality: 4.9,
    completion: 5,
    communication: 4.8,
    professionalism: 4.9,
    reviewCount: 6
  },
  'worker-cand-3': {
    punctuality: 4.2,
    completion: 4.3,
    communication: 4.5,
    professionalism: 4.4,
    reviewCount: 2
  },
  'worker-cand-7': {
    punctuality: 4.8,
    completion: 4.9,
    communication: 4.9,
    professionalism: 5,
    reviewCount: 5
  },
  'worker-cand-8': {
    punctuality: 4.6,
    completion: 4.8,
    communication: 4.9,
    professionalism: 4.7,
    reviewCount: 4
  },
  'worker-cand-9': {
    punctuality: 4,
    completion: 4.2,
    communication: 4.1,
    professionalism: 4.3,
    reviewCount: 2
  },
  'worker-cand-4': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.3,
    professionalism: 4.6,
    reviewCount: 3
  },
  'worker-cand-10': {
    punctuality: 4.1,
    completion: 4,
    communication: 4.4,
    professionalism: 4.2,
    reviewCount: 2
  }
};

Object.assign(DEMO_WORKER_RATINGS, {
  'worker-cand-13': {
    punctuality: 4.7,
    completion: 4.6,
    communication: 4.5,
    professionalism: 4.6,
    reviewCount: 4
  },
  'worker-cand-14': {
    punctuality: 4.1,
    completion: 4.3,
    communication: 4,
    professionalism: 4.2,
    reviewCount: 2
  },
  'worker-cand-15': {
    punctuality: 4.9,
    completion: 4.8,
    communication: 4.9,
    professionalism: 4.9,
    reviewCount: 7
  },
  'worker-cand-16': {
    punctuality: 4.5,
    completion: 4.6,
    communication: 4.3,
    professionalism: 4.4,
    reviewCount: 3
  },
  'worker-cand-17': {
    punctuality: 4.8,
    completion: 4.7,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 6
  },
  'worker-cand-18': {
    punctuality: 4.0,
    completion: 4.2,
    communication: 4.1,
    professionalism: 4.0,
    reviewCount: 1
  },
  'worker-cand-19': {
    punctuality: 4.6,
    completion: 4.5,
    communication: 4.9,
    professionalism: 4.7,
    reviewCount: 5
  },
  'worker-cand-20': {
    punctuality: 4.5,
    completion: 4.6,
    communication: 4.8,
    professionalism: 4.6,
    reviewCount: 4
  },
  'worker-cand-21': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.6,
    professionalism: 4.5,
    reviewCount: 3
  },
  'worker-cand-22': {
    punctuality: 4.2,
    completion: 4.1,
    communication: 4.3,
    professionalism: 4.2,
    reviewCount: 2
  },
  'worker-cand-23': {
    punctuality: 4.3,
    completion: 4.5,
    communication: 4.2,
    professionalism: 4.4,
    reviewCount: 2
  },
  'worker-cand-24': {
    punctuality: 4.6,
    completion: 4.7,
    communication: 4.5,
    professionalism: 4.7,
    reviewCount: 4
  },
  'worker-cand-25': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.4,
    professionalism: 4.6,
    reviewCount: 3
  }
});

const DEFAULT_DEMO_WORKER_RATING = {
  punctuality: 4.4,
  completion: 4.5,
  communication: 4.3,
  professionalism: 4.6,
  reviewCount: 3
};

const getDemoWorkerRating = (workerId, ratings = DEMO_WORKER_RATINGS) => {
  const rating =
    ratings[workerId] || DEFAULT_DEMO_WORKER_RATING;
  const average =
    WORKER_RATING_CRITERIA.reduce(
      (total, criterion) => total + rating[criterion.key],
      0
    ) / WORKER_RATING_CRITERIA.length;

  return { ...rating, average: Number(average.toFixed(1)) };
};

const WorkerIntegrityRating = ({ workerId, ratings }) => {
  const rating = getDemoWorkerRating(workerId, ratings);
  const tooltipId = useId();

  return (
    <div className="relative inline-flex group">
      <span
        tabIndex={0}
        aria-describedby={tooltipId}
        aria-label={`Rating demo pekerja ${rating.average} dari 5`}
        className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 cursor-help focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <span className="inline-flex items-center" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => {
            const fillPercentage = Math.max(
              0,
              Math.min(100, (rating.average - index) * 100)
            );
            return (
              <span
                key={index}
                className="relative inline-flex w-3.5 h-3.5"
              >
                <Star className="absolute inset-0 w-3.5 h-3.5 text-amber-300" />
                {fillPercentage > 0 && (
                  <span
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${fillPercentage}%` }}
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  </span>
                )}
              </span>
            );
          })}
        </span>
        <span className="text-[11px] font-bold text-amber-900">
          {rating.average.toFixed(1)}
        </span>
        <span className="text-[9px] font-bold uppercase tracking-wide text-amber-700">
          Demo
        </span>
      </span>

      <div
        id={tooltipId}
        role="tooltip"
        className="absolute left-0 top-full z-[70] mt-2 hidden w-64 rounded-xl border border-amber-200 bg-white p-3.5 shadow-xl group-hover:block group-focus-within:block"
      >
        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-amber-100">
          <strong className="text-xs text-[#091326]">
            Rincian rating pekerja
          </strong>
          <span className="text-[10px] text-[#526382]">
            {rating.reviewCount} ulasan demo
          </span>
        </div>
        <div className="space-y-2">
          {WORKER_RATING_CRITERIA.map((criterion) => (
            <div
              key={criterion.key}
              className="flex items-center justify-between gap-3 text-[11px]"
            >
              <span>{criterion.label}</span>
              <span className="font-semibold font-mono-metric text-amber-800">
                {rating[criterion.key].toFixed(1)}/5
              </span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[#526382] mt-3">
          Rata-rata empat kriteria. Data dummy untuk demonstrasi.
        </p>
      </div>
    </div>
  );
};

const DEMO_COMPANY_INTEGRITY_RATINGS = {
  'hrd-demo-karyamaju': { average: 4.8, reviewCount: 124 },
  'hrd-demo-fastlogistics': { average: 4.6, reviewCount: 86 },
  'hrd-demo-hotelmulia': { average: 4.9, reviewCount: 73 },
  'hrd-demo-restoranfgh': { average: 4.5, reviewCount: 51 }
};

const getCompanyIntegrityClassification = (average) => {
  if (average >= 4.5) return 'Sangat Terpercaya';
  if (average >= 4) return 'Terpercaya';
  if (average >= 3) return 'Cukup';
  return 'Perlu Perhatian';
};

const CompanyIntegrityProfile = ({ company, ownerId, profile }) => {
  const rating = DEMO_COMPANY_INTEGRITY_RATINGS[ownerId];

  return (
    <section
      aria-label={`Profil mitra ${company}`}
      className="p-4 rounded-2xl border mb-4"
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderColor: 'var(--border)'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#526382]">
            Profil Perusahaan Mitra
          </span>
          <h4 className="text-sm font-bold" style={{ color: 'var(--text)' }}>
            {company}
          </h4>
          {(profile?.industry || profile?.location) && (
            <p className="text-[11px] mt-0.5">
              {[profile.industry, profile.location].filter(Boolean).join(' • ')}
            </p>
          )}
        </div>
        <div className="sm:text-right">
          <div className="text-[11px] font-semibold text-[#334463]">
            Rating Integritas Perusahaan
          </div>
          {rating ? (
            <div className="flex flex-wrap sm:justify-end items-center gap-1.5 mt-1">
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => {
                  const fillPercentage = Math.max(
                    0,
                    Math.min(100, (rating.average - index) * 100)
                  );
                  return (
                    <span
                      key={index}
                      className="relative inline-flex w-3.5 h-3.5"
                    >
                      <Star className="absolute inset-0 w-3.5 h-3.5 text-amber-200" />
                      {fillPercentage > 0 && (
                        <span
                          className="absolute inset-y-0 left-0 overflow-hidden"
                          style={{ width: `${fillPercentage}%` }}
                        >
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                        </span>
                      )}
                    </span>
                  );
                })}
              </span>
              <strong className="text-xs font-mono-metric text-amber-900">
                {rating.average.toFixed(1)}/5
              </strong>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                {getCompanyIntegrityClassification(rating.average)}
              </span>
              <span className="text-[10px] text-[#526382]">
                {rating.reviewCount} ulasan demo
              </span>
            </div>
          ) : (
            <p className="text-[11px] mt-1 text-[#526382]">
              Belum ada rating integritas untuk perusahaan ini.
            </p>
          )}
        </div>
      </div>
      {rating && (
        <p className="text-[10px] text-[#526382] mt-2">
          Rating dan jumlah ulasan merupakan data demo, bukan hasil ulasan aktual.
        </p>
      )}
    </section>
  );
};

// US-23: 1-5 star picker used by HRD to rate a worker after the job is done.
const StarRatingInput = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-xs sm:text-sm font-semibold text-[#091326]">
      {label}
    </span>
    <div role="radiogroup" aria-label={label} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} dari 5`}
          onClick={() => onChange(star)}
          className="p-0.5 rounded focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <Star
            className={`w-6 h-6 ${
              star <= value
                ? 'text-amber-500 fill-amber-400'
                : 'text-amber-200'
            }`}
          />
        </button>
      ))}
    </div>
  </div>
);

const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    invoiceId: 'INV-HPY-2026-0891',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account BCA (Escrow HarianPay)',
    amount: 35000000,
    status: 'Lunas',
    createdAt: '19 Nov 2026, 09:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-2',
    invoiceId: 'INV-HPY-2026-0914',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: SPG Event Pameran (10 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 2500000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 10:15 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-4',
    invoiceId: 'INV-HPY-2026-0928',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Bongkar Muat Logistik (12 Kuota)',
    method: 'QRIS Korporat Instan',
    amount: 2280000,
    status: 'Lunas',
    createdAt: '21 Nov 2026, 13:45 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-6',
    invoiceId: 'INV-HPY-2026-0941',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Usher & Registrasi Seminar Nasional (8 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 1760000,
    status: 'Lunas',
    createdAt: '22 Nov 2026, 09:20 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-7',
    invoiceId: 'INV-HPY-2026-0897',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Setup Dekorasi Gala Dinner (2 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 400000,
    status: 'Lunas',
    createdAt: '19 Nov 2026, 15:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-8',
    invoiceId: 'INV-HPY-2026-0931',
    type: 'PAYOUT_H2',
    title: 'Transfer Gaji Otomatis H+2: Larasati Putri (Crew Setup Dekorasi Gala Dinner (Selesai))',
    method: 'BCA - 8123456789 (Larasati Putri)',
    amount: 180000,
    status: 'Diproses Cair H+2',
    createdAt: '22 Nov 2026, 19:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-9',
    invoiceId: 'INV-HPY-2026-0932',
    type: 'PAYOUT_H2',
    title: 'Transfer Gaji Otomatis H+2: Andre Gunawan (Crew Setup Dekorasi Gala Dinner (Selesai))',
    method: 'Mandiri - 1270099001122 (Andre Gunawan)',
    amount: 180000,
    status: 'Diproses Cair H+2',
    createdAt: '22 Nov 2026, 19:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-10',
    invoiceId: 'INV-HPY-2026-0955',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Booth Pameran Otomotif (6 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 1380000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 10:45 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-11',
    invoiceId: 'INV-HPY-2026-0958',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Helper Gudang Merchandise Event (5 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 900000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 11:30 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-5',
    invoiceId: 'INV-HPY-2026-0935',
    type: 'ESCROW_REFUND',
    title: 'Pengembalian Dana Escrow (Lowongan Ditutup): Kurir Sortir Promo Flash Sale',
    method: 'Saldo HarianPay Korporat',
    amount: 990000,
    status: 'Dikembalikan',
    createdAt: '21 Nov 2026, 19:10 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-fl-1',
    invoiceId: 'INV-HPY-2026-0870',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account Mandiri (Escrow HarianPay)',
    amount: 15000000,
    status: 'Lunas',
    createdAt: '18 Nov 2026, 08:30 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-fl-2',
    invoiceId: 'INV-HPY-2026-0902',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Warehouse Packer (Night Shift) (15 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 2625000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 08:05 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-hm-1',
    invoiceId: 'INV-HPY-2026-0877',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account BCA (Escrow HarianPay)',
    amount: 10000000,
    status: 'Lunas',
    createdAt: '18 Nov 2026, 14:00 WIB',
    ownerId: 'hrd-demo-hotelmulia'
  },
  {
    id: 'tx-hm-2',
    invoiceId: 'INV-HPY-2026-0919',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Banquet Waiter / Waitress (20 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 3700000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 16:40 WIB',
    ownerId: 'hrd-demo-hotelmulia'
  },
  {
    id: 'tx-rf-1',
    invoiceId: 'INV-HPY-2026-0950',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'QRIS Korporat Instan',
    amount: 5000000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 10:10 WIB',
    ownerId: 'hrd-demo-restoranfgh'
  }
];

// Starter notifications so every demo account has something to look at.
const INITIAL_HRD_NOTIFICATIONS = [
  {
    id: 'hrd-notif-seed-5',
    ownerId: 'hrd-demo-karyamaju',
    jobId: 'job-8',
    jobTitle: 'Crew Booth Pameran Otomotif',
    applicantName: 'Melati Anggraini',
    createdAt: 'Hari ini, 11:10 WIB',
    message:
      'Pelamar baru "Melati Anggraini" mengajukan lamaran untuk lowongan "Crew Booth Pameran Otomotif" dengan 2 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-1',
    ownerId: 'hrd-demo-karyamaju',
    jobId: 'job-2',
    jobTitle: 'SPG Event Pameran',
    applicantName: 'Nadia Putri Kusuma',
    createdAt: 'Kemarin, 09:30 WIB',
    message:
      'Pelamar baru "Nadia Putri Kusuma" mengajukan lamaran untuk lowongan "SPG Event Pameran" dengan 3 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-2',
    ownerId: 'hrd-demo-restoranfgh',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    applicantName: 'Rina Marlina',
    createdAt: 'Hari ini, 08:40 WIB',
    message:
      'Pelamar baru "Rina Marlina" mengajukan lamaran untuk lowongan "Kitchen Helper Harian" dengan 3 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-3',
    ownerId: 'hrd-demo-restoranfgh',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    applicantName: 'Agus Salim',
    createdAt: 'Hari ini, 09:15 WIB',
    message:
      'Pelamar baru "Agus Salim" mengajukan lamaran untuk lowongan "Kitchen Helper Harian" dengan 2 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-4',
    ownerId: 'hrd-demo-hotelmulia',
    jobId: 'job-3',
    jobTitle: 'Banquet Waiter / Waitress',
    applicantName: 'Putri Ayu Lestari',
    createdAt: 'Kemarin, 11:30 WIB',
    message:
      'Pelamar baru "Putri Ayu Lestari" mengajukan lamaran untuk lowongan "Banquet Waiter / Waitress" dengan 3 berkas persyaratan.'
  }
];

const INITIAL_WORKER_NOTIFICATIONS = [
  {
    id: 'notif-seed-accepted',
    type: 'DECISION',
    decision: 'Diterima',
    title: 'Selamat! Lamaran Anda Diterima',
    workerId: 'worker-demo-budi',
    workerName: 'Budi Santoso',
    jobId: 'job-6',
    jobTitle: 'Usher & Registrasi Seminar Nasional',
    createdAt: 'Kemarin, 16:30 WIB',
    message:
      'HRD telah menyetujui lamaran Anda pada posisi "Usher & Registrasi Seminar Nasional". Silakan pantau jadwal kerja dan status pembayaran di portal Anda.'
  },
  {
    id: 'notif-seed-rejected',
    type: 'DECISION',
    decision: 'Ditolak',
    title: 'Pembaruan Status Lamaran',
    workerId: 'worker-demo-budi',
    workerName: 'Budi Santoso',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    createdAt: '2 Hari Lalu',
    message:
      'Status lamaran Anda pada posisi "Kitchen Helper Harian" telah diperbarui menjadi "Ditolak". Anda dapat melamar lowongan harian lainnya yang tersedia.'
  }
];

const normalizeWorkerCandidates = (candidates, workerProfileId) => {
  const workerIdsByEmail = new Map();
  return candidates.map((candidate) => {
    const email = String(candidate.email || '').trim().toLowerCase();
    const workerId =
      candidate.workerId ||
      (email === 'budisantoso@gmail.com'
        ? workerProfileId
        : email && email !== 'kandidat@harian.id'
          ? workerIdsByEmail.get(email) || `worker-${candidate.id}`
          : `worker-${candidate.id}`);

    if (email && email !== 'kandidat@harian.id') {
      workerIdsByEmail.set(email, workerId);
    }

    return {
      email: 'kandidat@harian.id',
      phone: '+62 812-0000-0000',
      city: 'Jabodetabek',
      bankAccount: '',
      notes: '',
      documents: [],
      ...candidate,
      workerId
    };
  });
};

const loadPersistedSprint3DbRaw = (ignoreStorage = false) => {
  if (typeof window === 'undefined') {
    return {
      workerProfile: INITIAL_WORKER_PROFILE,
      hrdProfile: INITIAL_HRD_PROFILE,
      jobs: INITIAL_JOBS,
      applications: INITIAL_APPLICATIONS,
      candidates: normalizeWorkerCandidates(
        INITIAL_CANDIDATES,
        INITIAL_WORKER_PROFILE.id
      ),
      workerRatings: DEMO_WORKER_RATINGS,
      hrdWalletBalance: 25000000,
      paymentTransactions: INITIAL_TRANSACTIONS,
      workerNotifications: INITIAL_WORKER_NOTIFICATIONS,
      hrdNotifications: INITIAL_HRD_NOTIFICATIONS
    };
  }
  try {
    const raw = ignoreStorage
      ? null
      : window.localStorage.getItem(HARIAN_DB_STORAGE_KEY);
    if (!raw) throw new Error('empty');
    const parsed = JSON.parse(raw);
    const workerProfile = {
      ...INITIAL_WORKER_PROFILE,
      ...(parsed.workerProfile || {}),
      id: parsed.workerProfile?.id || INITIAL_WORKER_PROFILE.id,
      experiences: Array.isArray(parsed.workerProfile?.experiences)
        ? parsed.workerProfile.experiences
        : INITIAL_WORKER_PROFILE.experiences
    };
    const candidates = normalizeWorkerCandidates(
      Array.isArray(parsed.candidates)
        ? parsed.candidates
        : INITIAL_CANDIDATES,
      workerProfile.id
    );
    const workerIdByCandidateId = new Map(
      candidates.map((candidate) => [candidate.id, candidate.workerId])
    );
    const workerNotifications = (
      Array.isArray(parsed.workerNotifications) ? parsed.workerNotifications : []
    )
      .map((notification) => ({
        ...notification,
        workerId:
          workerIdByCandidateId.get(notification.workerId) ||
          notification.workerId
      }))
      .filter((notification) => notification.workerId);
    const seedWorkDateById = new Map(
      INITIAL_JOBS.map((job) => [job.id, job.workDate])
    );

    return {
      workerProfile,
      hrdProfile: { ...INITIAL_HRD_PROFILE, ...(parsed.hrdProfile || {}) },
      jobs: Array.isArray(parsed.jobs)
        ? parsed.jobs.map((j) => ({
            status: 'OPEN',
            escrowDisbursed: 0,
            workDate: seedWorkDateById.get(j.id) || '2026-11-28',
            ...j
          }))
        : INITIAL_JOBS,
      applications: Array.isArray(parsed.applications)
        ? parsed.applications.map((a) => ({ documents: [], ...a }))
        : INITIAL_APPLICATIONS,
      candidates,
      workerRatings: {
        ...DEMO_WORKER_RATINGS,
        ...(parsed.workerRatings && typeof parsed.workerRatings === 'object'
          ? parsed.workerRatings
          : {})
      },
      hrdWalletBalance:
        typeof parsed.hrdWalletBalance === 'number' ? parsed.hrdWalletBalance : 25000000,
      paymentTransactions: Array.isArray(parsed.paymentTransactions)
        ? parsed.paymentTransactions
        : INITIAL_TRANSACTIONS,
      workerNotifications,
      hrdNotifications: Array.isArray(parsed.hrdNotifications)
        ? parsed.hrdNotifications
        : []
    };
  } catch {
    return {
      workerProfile: INITIAL_WORKER_PROFILE,
      hrdProfile: INITIAL_HRD_PROFILE,
      jobs: INITIAL_JOBS,
      applications: INITIAL_APPLICATIONS,
      candidates: normalizeWorkerCandidates(
        INITIAL_CANDIDATES,
        INITIAL_WORKER_PROFILE.id
      ),
      workerRatings: DEMO_WORKER_RATINGS,
      hrdWalletBalance: 25000000,
      paymentTransactions: INITIAL_TRANSACTIONS,
      workerNotifications: INITIAL_WORKER_NOTIFICATIONS,
      hrdNotifications: INITIAL_HRD_NOTIFICATIONS
    };
  }
};

// Per-account layer: each account keeps its own profile (and HRD wallet) in
// `accountData`, and shared records are tagged with the account that owns them
// (jobs.ownerId, applications.workerId, transactions/HRD notifications.ownerId).
// ignoreStorage = true returns pure seed data (used by "Reset Akun Demo").
const loadPersistedSprint3Db = (ignoreStorage = false) => {
  let db = loadPersistedSprint3DbRaw(ignoreStorage);
  let storedAccountData = null;
  let storedSeedVersion = HARIAN_SEED_VERSION;
  if (!ignoreStorage && typeof window !== 'undefined') {
    try {
      const parsed = JSON.parse(
        window.localStorage.getItem(HARIAN_DB_STORAGE_KEY) || 'null'
      );
      if (parsed) storedSeedVersion = Number(parsed.seedVersion || 0);
      if (parsed?.accountData && typeof parsed.accountData === 'object') {
        storedAccountData = parsed.accountData;
      }
    } catch {
      storedAccountData = null;
    }
  }

  // Saved data from an older seed version: add the dummy records it is missing.
  if (storedSeedVersion < HARIAN_SEED_VERSION) {
    const seed = loadPersistedSprint3DbRaw(true);
    const addMissing = (current, seedList) => {
      const ids = new Set(current.map((item) => item.id));
      return [...current, ...seedList.filter((item) => !ids.has(item.id))];
    };
    db = {
      ...db,
      jobs: addMissing(db.jobs, seed.jobs),
      applications: addMissing(db.applications, seed.applications),
      candidates: addMissing(db.candidates, seed.candidates),
      // Seed transactions keep the owner defined in the seed (e.g. tx-5 → FastLogistics).
      paymentTransactions: addMissing(
        db.paymentTransactions.map((tx) => {
          const seedTx = seed.paymentTransactions.find((t) => t.id === tx.id);
          return seedTx ? { ...tx, ownerId: seedTx.ownerId } : tx;
        }),
        seed.paymentTransactions
      ),
      workerNotifications: addMissing(
        db.workerNotifications,
        seed.workerNotifications
      ),
      hrdNotifications: addMissing(db.hrdNotifications, seed.hrdNotifications),
      workerRatings: { ...seed.workerRatings, ...db.workerRatings }
    };
  }

  // Older saves had one shared worker + one shared HRD: hand them to the demo accounts.
  const demoAccountData = {
    [DEMO_WORKER_ACCOUNT_ID]: {
      profile: { ...db.workerProfile, id: DEMO_WORKER_ACCOUNT_ID }
    },
    [DEMO_HRD_ACCOUNT_ID]: {
      profile: db.hrdProfile,
      walletBalance: db.hrdWalletBalance
    }
  };
  DEMO_COMPANY_ACCOUNTS.forEach(({ accountId, walletBalance, ...profile }) => {
    demoAccountData[accountId] = {
      profile: {
        ...createBlankHrdProfile(),
        ...profile,
        description: `Akun demo ${profile.companyName} di platform HARIAN.`
      },
      walletBalance
    };
  });
  const accountData = { ...demoAccountData, ...(storedAccountData || {}) };

  const demoCompany =
    accountData[DEMO_HRD_ACCOUNT_ID]?.profile?.companyName || DEMO_HRD_COMPANY;
  const ownerByCompany = new Map(
    DEMO_COMPANY_ACCOUNTS.map((c) => [c.companyName, c.accountId])
  );
  // Kitchen Helper (Restoran FGH) moved from Hospitality to the new F&B category.
  const migratedJobs = db.jobs.map((j) =>
    j.id === 'job-4' && j.category === 'Hospitality'
      ? { ...j, category: 'Food & Beverage' }
      : j
  );
  Object.values(accountData).forEach((entry) => {
    if (entry?.profile && 'industry' in entry.profile) {
      entry.profile = {
        ...entry.profile,
        industry: normalizeIndustry(entry.profile.industry)
      };
    }
  });
  const jobs = migratedJobs.map((j) =>
    'ownerId' in j
      ? j
      : {
          ...j,
          ownerId:
            j.company === DEMO_HRD_COMPANY || j.company === demoCompany
              ? DEMO_HRD_ACCOUNT_ID
              : ownerByCompany.get(j.company) || null
        }
  );
  const ownerByJobId = new Map(jobs.map((j) => [j.id, j.ownerId]));

  return {
    ...db,
    jobs,
    applications: db.applications.map((a) =>
      a.workerId ? a : { ...a, workerId: DEMO_WORKER_ACCOUNT_ID }
    ),
    paymentTransactions: db.paymentTransactions.map((t) =>
      t.ownerId ? t : { ...t, ownerId: DEMO_HRD_ACCOUNT_ID }
    ),
    hrdNotifications: db.hrdNotifications.map((n) =>
      n.ownerId
        ? n
        : { ...n, ownerId: ownerByJobId.get(n.jobId) || DEMO_HRD_ACCOUNT_ID }
    ),
    accountData
  };
};

const CARA_KERJA_STEPS = {
  worker: [
    {
      step: '01',
      title: 'Buat akun Harian kamu',
      desc: 'Akun kamu langsung siap dipakai. Cukup daftar dengan email aktif dan setujui simulasi nota upah bersih 90% di awal tanpa perlu instal aplikasi.',
      badge: null,
      hasActions: false
    },
    {
      step: '02',
      title: 'Lengkapi profil dasar kamu',
      desc: 'Perbarui nama lengkap, kontak aktif, domisili, dan deskripsi singkat keahlian agar HRD mudah mengenali profilmu.',
      badge: null,
      hasActions: false
    },
    {
      step: '03',
      title: 'Pilih lowongan & unggah berkas lamaran',
      desc: 'Saring kerjaan harian sesuai lokasi, jam shift, dan upah minimum, lalu kirim lamaran beserta berkas CV dan KTP dalam satu langkah.',
      badge: null,
      hasActions: true,
      primaryActionLabel: 'Lanjutkan',
      secondaryActionLabel: 'Coba Daftar Sekarang'
    },
    {
      step: '04',
      title: 'Pantau status lamaran real-time',
      desc: 'Begitu HRD memproses berkasmu dengan penilaian otomatis MFEP, status Pending, Diterima, atau Ditolak langsung ter-update di layar.',
      badge: 'Real-Time',
      hasActions: false
    },
    {
      step: '05',
      title: 'Kelola lamaran dengan fleksibel',
      desc: 'Selama status lamaran masih Pending, kamu dapat memeriksa berkas terkirim atau membatalkan lamaran kapan saja.',
      badge: 'Transparan',
      hasActions: false
    }
  ],
  hrd: [
    {
      step: '01',
      title: 'Daftarkan akun instansi / HRD',
      desc: 'Profil perusahaan Anda siap digunakan. Anda dapat mengatur identitas instansi dan kontak PIC lapangan kapan saja di pengaturan.',
      badge: null,
      hasActions: false
    },
    {
      step: '02',
      title: 'Pasang & kelola lowongan pekerjaan',
      desc: 'Publikasikan lowongan harian lengkap dengan upah, jadwal shift, dan kuota, lalu edit, tutup, atau hapus kapan saja.',
      badge: null,
      hasActions: false
    },
    {
      step: '03',
      title: 'Seleksi kandidat otomatis dengan MFEP',
      desc: 'Sistem otomatis menghitung skor kelayakan berkas pelamar menggunakan metode MFEP dan mengurutkan kandidat dari nilai tertinggi.',
      badge: null,
      hasActions: true,
      primaryActionLabel: 'Lanjutkan',
      secondaryActionLabel: 'Buka Simulasi HRD'
    },
    {
      step: '04',
      title: 'Kelola pelamar & terima dalam satu klik',
      desc: 'Periksa berkas CV/KTP pelamar, lakukan aksi Terima atau Tolak, dan kirimkan pembaruan status real-time ke pekerja.',
      badge: 'Real-Time',
      hasActions: false
    },
    {
      step: '05',
      title: 'Bayar tagihan via Gateway & unduh CSV',
      desc: 'Proses pembayaran tagihan lowongan melalui Payment Gateway terverifikasi dan ekspor laporan rekrutmen kandidat diterima dalam format CSV.',
      badge: 'Laporan Instan',
      hasActions: false
    }
  ]
};

const KENAPA_HARIAN_POINTS = [
  {
    id: 'kh-1',
    title: 'Pembayaran tagihan terverifikasi Payment Gateway.',
    desc: 'Tagihan upah dikalkulasi otomatis dan diverifikasi melalui Payment Gateway sehingga dana pekerjaan tercatat aman sejak awal.'
  },
  {
    id: 'kh-2',
    title: 'Status lamaran real-time, jadi nggak perlu menebak-nebak.',
    desc: 'Begitu HRD memproses berkasmu, status Pending, Diterima, atau Ditolak langsung ter-update otomatis di layar kamu.'
  },
  {
    id: 'kh-3',
    title: 'Seleksi berkas otomatis dengan metode MFEP.',
    desc: 'Sistem membantu HRD menilai berkas dan mengurutkan kandidat secara objektif dari skor tertinggi tanpa pilih kasih.'
  },
  {
    id: 'kh-4',
    title: 'Detail lowongan jelas ditampilkan sebelum kamu melamar.',
    desc: 'Setiap lowongan memuat upah, lokasi, jadwal shift, persyaratan/dresscode, kuota, dan kontak PIC sejak awal.'
  }
];

const WA_VS_HARIAN_ROWS = [
  {
    wa: 'Info tenggelam di chat',
    harian: 'Lowongan rapi dan bisa difilter'
  },
  {
    wa: 'Status lamaran nggak jelas',
    harian: 'Status terlihat real-time'
  },
  {
    wa: 'Gaji tergantung kepercayaan',
    harian: 'Pembayaran lewat payment gateway'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Ada potongan?',
    a: 'Ada service fee 10%. Contoh: upah Rp150.000, kamu terima Rp135.000.'
  },
  {
    q: 'Perlu instal aplikasi?',
    a: 'Nggak, cukup buka di browser.'
  },
  {
    q: 'Lamaran ditolak?',
    a: 'Tenang, kamu langsung bisa lihat lowongan lain.'
  },
  {
    q: 'Bagaimana proses pembayarannya?',
    a: 'Instansi memproses pembayaran tagihan pekerja melalui Payment Gateway HarianPay yang terverifikasi.'
  }
];

const FOOTER_INFO_CONTENT = {
  Tentang: {
    title: 'Tentang Harian',
    body: 'Harian adalah platform web pencari kerja harian (daily worker) yang mempertemukan pekerja harian dan instansi pemberi kerja secara transparan, dilengkapi filter pencarian cepat, seleksi metode MFEP, dan pembayaran via payment gateway.'
  },
  Kontak: {
    title: 'Kontak Kami',
    body: 'Butuh bantuan operasional atau kerjasama instansi? Hubungi tim Harian melalui email halo@harian.id atau WhatsApp Layanan Pengguna di +62 811-3000-2026 (Aktif 24 Jam).'
  },
  'Syarat dan Ketentuan': {
    title: 'Syarat dan Ketentuan',
    body: 'Setiap lowongan wajib mencantumkan upah layak, jam kerja jelas, serta memverifikasi pembayaran tagihan melalui payment gateway sebelum pekerjaan dimulai. Potongan biaya layanan (service fee) sebesar 10% berlaku sesuai ketentuan platform.'
  },
  'Kebijakan Privasi': {
    title: 'Kebijakan Privasi',
    body: 'Data profil dasar serta berkas persyaratan lamaran (CV, KTP, Surat Pendukung) Anda dienkripsi dan hanya digunakan untuk keperluan verifikasi rekrutmen pada platform Harian.'
  }
};

// ============================================================================
// 4. MAIN REACT APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Restore Last Visited Session, View & Sub-Tab Across Page Refreshes
  const initialSession = useMemo(() => loadPersistedSession(), []);
  // 'landing' | 'login' | 'register' | 'onboarding-worker' | 'onboarding-hrd' | 'profile' | 'worker' | 'hrd'
  const [activeView, setActiveView] = useState(initialSession.activeView);
  const [authenticatedRole, setAuthenticatedRole] = useState(
    initialSession.authenticatedRole
  ); // null | 'worker' | 'hrd'
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [showInitialBootSplash, setShowInitialBootSplash] = useState(
    initialSession.activeView === 'landing' && !initialSession.authenticatedRole
  );
  const [toastMessage, setToastMessage] = useState(null);

  // Unmount initial boot splash overlay once its entrance curtain finishes
  useEffect(() => {
    if (!showInitialBootSplash) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const timer = setTimeout(() => {
      setShowInitialBootSplash(false);
    }, isMobile ? 580 : 1220);
    return () => clearTimeout(timer);
  }, [showInitialBootSplash]);

  // Landing Page (Versi Gaya D) Interactive States
  const [heroRoleSegment, setHeroRoleSegment] = useState('all'); // 'all' | 'worker' | 'hrd'
  const [caraKerjaTab, setCaraKerjaTab] = useState('worker'); // 'worker' | 'hrd'
  const [activeAccessStep, setActiveAccessStep] = useState(0);
  const [footerModalKey, setFooterModalKey] = useState(null);
  const [showHowItWorksModal, setShowHowItWorksModal] = useState(false);

  // Auto-advance the CreateUI Step Indicator in a 7-second infinite loop (7000ms per full cycle)
  useEffect(() => {
    if (activeView !== 'landing') return;
    const stepsLen =
      (CARA_KERJA_STEPS[caraKerjaTab] || CARA_KERJA_STEPS.worker).length;
    const stepIntervalMs = Math.round(7000 / (stepsLen + 1)); // ~1167ms per state -> 7.0s full cycle loop
    const interval = setInterval(() => {
      setActiveAccessStep((prev) => (prev >= stepsLen ? 0 : prev + 1));
    }, stepIntervalMs);
    return () => clearInterval(interval);
  }, [activeView, caraKerjaTab]);

  // Registration & Post-Register Onboarding States (With Receipt & Service Fee Consent)
  const [registerRole, setRegisterRole] = useState('worker'); // 'worker' | 'hrd'
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [sampleReceiptRate, setSampleReceiptRate] = useState(150000);
  const [agreeServiceFee, setAgreeServiceFee] = useState(false);
  const [showTermsServiceModal, setShowTermsServiceModal] = useState(false);
  const [workerOnboardStep, setWorkerOnboardStep] = useState(1);
  const [workerFavLocation, setWorkerFavLocation] = useState('Bekasi');
  const [workerFavCategory, setWorkerFavCategory] = useState(
    'Logistics & Warehouse'
  );
  const initialDb = useMemo(() => loadPersistedSprint3Db(), []);

  // Registered accounts + the signed-in account (US-01, US-02)
  const [accounts, setAccounts] = useState(loadPersistedAccounts);
  const [activeAccountId, setActiveAccountId] = useState(initialSession.accountId);
  const [accountData, setAccountData] = useState(initialDb.accountData);
  const [registerError, setRegisterError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  // workerProfile / hrdProfile / hrdWalletBalance always hold the signed-in account's data.
  const initialAccountState = useMemo(() => {
    const data = initialDb.accountData[initialSession.accountId] || {};
    const isWorker = initialSession.authenticatedRole === 'worker';
    const isHrd = initialSession.authenticatedRole === 'hrd';
    return {
      workerProfile: isWorker
        ? {
            ...createBlankWorkerProfile(initialSession.accountId),
            ...(data.profile || {}),
            id: initialSession.accountId
          }
        : createBlankWorkerProfile(),
      hrdProfile: isHrd
        ? { ...createBlankHrdProfile(), ...(data.profile || {}) }
        : createBlankHrdProfile(),
      walletBalance: isHrd ? Number(data.walletBalance || 0) : 0
    };
  }, [initialDb, initialSession]);

  const [hrdOnboardStep, setHrdOnboardStep] = useState(1);
  const [hrdProfile, setHrdProfile] = useState(initialAccountState.hrdProfile);

  // Auth & Profile State (US-01, US-02, US-07)
  const [loginRole, setLoginRole] = useState('worker'); // 'worker' | 'hrd'
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [workerProfile, setWorkerProfile] = useState(initialAccountState.workerProfile);
  const [workerProfileDraft, setWorkerProfileDraft] = useState(
    initialAccountState.workerProfile
  );
  const [hrdProfileDraft, setHrdProfileDraft] = useState(initialAccountState.hrdProfile);
  const [profileFormFeedback, setProfileFormFeedback] = useState(null);
  const [profileSubmittedOnce, setProfileSubmittedOnce] = useState(false);
  const profileFormRef = useRef(null);

  // US-11: Worker Experience History & Bank Account States
  const [profileStep, setProfileStep] = useState(initialSession.profileStep || 1);
  const [bankFormDraft, setBankFormDraft] = useState({
    bankName: initialAccountState.workerProfile.bankName || 'BCA',
    accountNumber: initialAccountState.workerProfile.accountNumber || '',
    accountHolder:
      initialAccountState.workerProfile.accountHolder ||
      initialAccountState.workerProfile.fullName ||
      ''
  });
  const [bankSubmittedOnce, setBankSubmittedOnce] = useState(false);
  const [bankFormFeedback, setBankFormFeedback] = useState(null);
  const bankFormRef = useRef(null);
  const [expFormDraft, setExpFormDraft] = useState({
    role: '',
    company: '',
    period: '',
    description: ''
  });
  const [editingExpId, setEditingExpId] = useState(null);
  const [expSubmittedOnce, setExpSubmittedOnce] = useState(false);
  const [expFormFeedback, setExpFormFeedback] = useState(null);
  const expFormRef = useRef(null);

  // Core Portal Data State (Jobs, Applications, Candidates, Wallet, Transactions)
  const [jobs, setJobs] = useState(initialDb.jobs);
  const [applications, setApplications] = useState(initialDb.applications);
  const [candidates, setCandidates] = useState(initialDb.candidates);
  const [workerRatings, setWorkerRatings] = useState(initialDb.workerRatings);
  const [selectedJobId, setSelectedJobId] = useState(
    initialDb.jobs[0]?.id || INITIAL_JOBS[0].id
  );
  const [jobDetailModalId, setJobDetailModalId] = useState(null);
  const [workerSubTab, setWorkerSubTab] = useState(initialSession.workerSubTab); // 'explore' | 'applications'
  const [hrdSubTab, setHrdSubTab] = useState(initialSession.hrdSubTab); // 'jobs' | 'applicants' | 'mfep' | 'escrow'
  const [hrdWalletBalance, setHrdWalletBalance] = useState(
    initialAccountState.walletBalance
  );
  const [paymentTransactions, setPaymentTransactions] = useState(
    initialDb.paymentTransactions
  );
  const [workerNotifications, setWorkerNotifications] = useState(
    initialDb.workerNotifications
  );
  const [hrdNotifications, setHrdNotifications] = useState(
    initialDb.hrdNotifications
  );
  const [confirmCancelAppModal, setConfirmCancelAppModal] = useState(null);
  const [emptyReportModal, setEmptyReportModal] = useState(false);

  // US-08: Edit, Close, Delete Job States
  const [hrdJobStatusFilter, setHrdJobStatusFilter] = useState('ALL');
  const [editingJobModal, setEditingJobModal] = useState(null);
  const [editJobError, setEditJobError] = useState('');
  const [confirmJobActionModal, setConfirmJobActionModal] = useState(null);

  // US-10: Requirement Document Upload States (Apply Job)
  const [applyUploadDocs, setApplyUploadDocs] = useState({
    CV: null,
    KTP: null,
    'Surat Pendukung': null
  });
  const [applyUploadError, setApplyUploadError] = useState('');

  // US-12: Applicant CRUD ("Kelola Pelamar") & Document Viewer States
  const [applicantSearchQuery, setApplicantSearchQuery] = useState('');
  const [applicantRoleFilter, setApplicantRoleFilter] = useState('ALL');
  const [applicantStatusFilter, setApplicantStatusFilter] = useState('ALL');
  const [applicantCrudModal, setApplicantCrudModal] = useState(null);
  const [mfepDetailCandidate, setMfepDetailCandidate] = useState(null);
  const [applicantFormError, setApplicantFormError] = useState('');
  const [confirmDeleteApplicant, setConfirmDeleteApplicant] = useState(null);
  const [previewDocModal, setPreviewDocModal] = useState(null);
  // US-23: HRD rates a worker after their job is marked Selesai
  const [rateWorkerModal, setRateWorkerModal] = useState(null);
  // Worker notification panel opened from the bell icon in the navbar
  const [notifPanelOpen, setNotifPanelOpen] = useState(false);
  const notifPanelRef = useRef(null);
  useEffect(() => {
    if (!notifPanelOpen) return undefined;
    const handlePointerDown = (event) => {
      if (!notifPanelRef.current?.contains(event.target)) setNotifPanelOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setNotifPanelOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [notifPanelOpen]);
  // Confirmation dialog for "Reset Akun Demo"
  const [confirmResetDemo, setConfirmResetDemo] = useState(false);

  // US-17 & US-18: Payment Processor (HarianPay Gateway) States
  const [paymentModal, setPaymentModal] = useState(null);
  const [paymentModalError, setPaymentModalError] = useState('');
  const [receiptPreviewTx, setReceiptPreviewTx] = useState(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Persist Active Session, Last Visited View & Sub-Tabs Across Browser Refreshes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        HARIAN_SESSION_STORAGE_KEY,
        JSON.stringify({
          authenticatedRole,
          accountId: activeAccountId,
          activeView,
          workerSubTab,
          hrdSubTab,
          profileStep
        })
      );
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [
    authenticatedRole,
    activeAccountId,
    activeView,
    workerSubTab,
    hrdSubTab,
    profileStep
  ]);

  // Persist registered accounts (email, role, password hash)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        HARIAN_ACCOUNTS_STORAGE_KEY,
        JSON.stringify(accounts)
      );
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [accounts]);

  // Keep the signed-in account's own data in its slot of accountData
  useEffect(() => {
    if (!activeAccountId || !authenticatedRole) return;
    setAccountData((prev) => {
      const nextEntry =
        authenticatedRole === 'worker'
          ? { ...prev[activeAccountId], profile: workerProfile }
          : {
              ...prev[activeAccountId],
              profile: hrdProfile,
              walletBalance: hrdWalletBalance
            };
      return { ...prev, [activeAccountId]: nextEntry };
    });
  }, [
    activeAccountId,
    authenticatedRole,
    workerProfile,
    hrdProfile,
    hrdWalletBalance
  ]);

  // Filter State (US-04, US-05)
  const [filterKeyword, setFilterKeyword] = useState('');
  const [filterLocation, setFilterLocation] = useState('ALL');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterShift, setFilterShift] = useState('ALL');
  const [filterDate, setFilterDate] = useState('');
  const [filterMinRate, setFilterMinRate] = useState('');

  // Create Job Modal State (US-03)
  const [showCreateJobModal, setShowCreateJobModal] = useState(false);
  const [createJobError, setCreateJobError] = useState('');
  const [newJobForm, setNewJobForm] = useState({
    title: 'Crew Gudang & Logistik Harian',
    location: 'Bekasi',
    rate: 175000,
    quota: 10,
    workDate: '2026-11-29',
    workTime: '08:00 - 16:00',
    scheduleType: 'Morning Shift',
    category: 'Logistics & Warehouse',
    picName: 'Budi Hartono (Supervisor)',
    picPhone: '+62 812-8890-1122',
    dresscode: 'Kaos rapi, celana panjang, sepatu tertutup.',
    description:
      'Membantu proses sortir barang masuk, pelabelan paket harian, dan menjaga kerapihan area gudang sesuai SOP.'
  });

  // Dialog Heading Accessibility IDs
  const editJobDialogTitleId = useId();
  const confirmJobDialogTitleId = useId();
  const applicantCrudDialogTitleId = useId();
  const mfepDetailDialogTitleId = useId();
  const deleteApplicantDialogTitleId = useId();
  const rateWorkerDialogTitleId = useId();
  const resetDemoDialogTitleId = useId();
  const previewDocDialogTitleId = useId();
  const paymentDialogTitleId = useId();
  const receiptDialogTitleId = useId();
  const cancelAppDialogTitleId = useId();
  const emptyReportDialogTitleId = useId();

  // Persist Sprint 3 Database State to localStorage Consistently
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const compactDocs = (docs) =>
      Array.isArray(docs)
        ? docs.map((d) => {
            if (d?.dataUrl && d.dataUrl.length > 650000) {
              RUNTIME_LARGE_FILE_CACHE.set(d.id, d.dataUrl);
              return { ...d, dataUrl: null };
            }
            return d;
          })
        : [];

    const payload = {
      seedVersion: HARIAN_SEED_VERSION,
      accountData,
      jobs,
      applications: applications.map((a) => ({
        ...a,
        documents: compactDocs(a.documents)
      })),
      candidates: candidates.map((c) => ({
        ...c,
        documents: compactDocs(c.documents)
      })),
      workerRatings,
      paymentTransactions,
      workerNotifications,
      hrdNotifications
    };

    try {
      window.localStorage.setItem(HARIAN_DB_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      try {
        const slimPayload = {
          ...payload,
          applications: payload.applications.map((a) => ({
            ...a,
            documents: (a.documents || []).map((d) => ({ ...d, dataUrl: null }))
          })),
          candidates: payload.candidates.map((c) => ({
            ...c,
            documents: (c.documents || []).map((d) => ({ ...d, dataUrl: null }))
          }))
        };
        window.localStorage.setItem(
          HARIAN_DB_STORAGE_KEY,
          JSON.stringify(slimPayload)
        );
      } catch {
        // Ignore storage errors in restricted modes
      }
    }
  }, [
    accountData,
    jobs,
    applications,
    candidates,
    workerRatings,
    paymentTransactions,
    workerNotifications,
    hrdNotifications
  ]);

  // Scroll & Animation Refs
  const landingRootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroHeadlineRef = useRef(null);
  const heroMockupRef = useRef(null);
  const heroHorizonArchRef = useRef(null);
  const cloudLayerSlowRef = useRef(null);
  const cloudLayerFastRef = useRef(null);
  const footerSectionRef = useRef(null);
  const footerPeekMockupRef = useRef(null);
  const toastTimerRef = useRef(null);

  const formatRupiah = (num) =>
    'Rp ' + Number(num || 0).toLocaleString('id-ID');

  const nowTimeLabel = () =>
    new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) +
    ', ' +
    new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    }) +
    ' WIB';

  const triggerToast = (message) => {
    const text = String(message || '');
    setToastMessage(text);
    setLiveAnnouncement(text);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  };

  // Sticky Navbar Shrink Listener + Smooth Scroll Parallax & Reveal Observer (60fps)
  useEffect(() => {
    let rafId = null;

    const updateScrollTransforms = () => {
      const y = window.scrollY || window.pageYOffset;
      const scrolled = y > 24;
      setIsNavScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      const isMobileViewport = window.innerWidth <= 768;

      // Apply smooth GPU parallax on Landing Hero elements (skip expensive per-frame blur on mobile)
      if (heroHeadlineRef.current) {
        if (isMobileViewport) {
          const progress = Math.min(1, Math.max(0, y / 420));
          heroHeadlineRef.current.style.transform = `translate3d(0, ${(-y * 0.08).toFixed(1)}px, 0)`;
          heroHeadlineRef.current.style.opacity = Math.max(0.2, 1 - progress * 0.75).toFixed(3);
          heroHeadlineRef.current.style.filter = 'none';
        } else {
          const progress = Math.min(1, Math.max(0, y / 500));
          const translateY = -y * 0.16;
          const scale = 1 - progress * 0.065;
          const blurPx = progress * 6;
          const opacity = Math.max(0.08, 1 - progress * 0.88);
          heroHeadlineRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          heroHeadlineRef.current.style.opacity = opacity.toFixed(3);
          heroHeadlineRef.current.style.filter = `blur(${blurPx.toFixed(1)}px)`;
        }
      }

      if (heroMockupRef.current) {
        if (isMobileViewport) {
          heroMockupRef.current.style.transform = 'translate3d(0, 0, 0)';
          heroMockupRef.current.style.opacity = '1';
          heroMockupRef.current.style.filter = 'none';
        } else {
          const progress = Math.min(1, Math.max(0, y / 560));
          const liftY = -progress * 28;
          const scale = 1 - progress * 0.035;
          const blurPx = progress * 4;
          const opacity = Math.max(0.18, 1 - progress * 0.72);
          heroMockupRef.current.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          heroMockupRef.current.style.opacity = opacity.toFixed(3);
          heroMockupRef.current.style.filter = `blur(${blurPx.toFixed(1)}px)`;
        }
      }

      if (cloudLayerSlowRef.current && !isMobileViewport) {
        cloudLayerSlowRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }

      if (cloudLayerFastRef.current && !isMobileViewport) {
        cloudLayerFastRef.current.style.transform = `translate3d(0, ${(y * -0.10).toFixed(1)}px, 0)`;
      }

      if (footerPeekMockupRef.current && footerSectionRef.current) {
        if (isMobileViewport) {
          footerPeekMockupRef.current.style.transform = 'translate3d(0, 0, 0)';
          footerPeekMockupRef.current.style.opacity = '1';
        } else {
          const rect = footerSectionRef.current.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const enterRatio = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
          const peekY = (1 - enterRatio) * 42;
          const peekScale = 0.95 + enterRatio * 0.05;
          footerPeekMockupRef.current.style.transform = `translate3d(0, ${peekY.toFixed(1)}px, 0) scale(${peekScale.toFixed(3)})`;
          footerPeekMockupRef.current.style.opacity = (0.35 + enterRatio * 0.65).toFixed(3);
        }
      }

      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollTransforms);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollTransforms();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [activeView]);

  // IntersectionObserver for Bidirectional Scroll (Scroll Down & Scroll Up) Transitions
  useEffect(() => {
    const rootEl = document;
    const targets = rootEl.querySelectorAll(
      '.scroll-reveal-section, .scroll-reveal-card'
    );
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-above');
            entry.target.classList.add('is-inview');
          } else {
            entry.target.classList.remove('is-inview');
            if (entry.boundingClientRect.top < 0) {
              // Element scrolled past the top -> set 'is-above' so scrolling back UP animates down smoothly
              entry.target.classList.add('is-above');
            } else {
              // Element is below viewport -> default state so scrolling DOWN animates up smoothly
              entry.target.classList.remove('is-above');
            }
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '-32px 0px -48px 0px'
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeView, workerSubTab, hrdSubTab]);

  // ============================================================================
  // 5. NAVIGATION, DERIVED DATA & SPRINT 3 ACTION HANDLERS (STRICT ROLE GUARD)
  // ============================================================================
  const switchView = (nextView, roleOverride) => {
    const effectiveRole =
      roleOverride !== undefined ? roleOverride : authenticatedRole;

    if (effectiveRole === 'worker') {
      if (nextView !== 'worker' && nextView !== 'profile') {
        return;
      }
    } else if (effectiveRole === 'hrd') {
      if (nextView !== 'hrd' && nextView !== 'profile') {
        return;
      }
    } else if (
      nextView === 'worker' ||
      nextView === 'hrd' ||
      nextView === 'profile'
    ) {
      setActiveView('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clears per-account form state so one account never sees another's drafts.
  const resetAccountScopedForms = () => {
    setExpFormDraft({ role: '', company: '', period: '', description: '' });
    setEditingExpId(null);
    setProfileStep(1);
    setBankFormFeedback(null);
    setBankSubmittedOnce(false);
    setExpFormFeedback(null);
    setExpSubmittedOnce(false);
    setProfileFormFeedback(null);
    setProfileSubmittedOnce(false);
    setApplyUploadDocs({ CV: null, KTP: null, 'Surat Pendukung': null });
    setApplyUploadError('');
    setHrdJobStatusFilter('ALL');
    setApplicantSearchQuery('');
    setApplicantRoleFilter('ALL');
    setApplicantStatusFilter('ALL');
  };

  // Loads an account's saved data into the "active account" states and signs it in.
  const loadAccountIntoState = (account, dataMap = accountData) => {
    const data = dataMap[account.id] || {};
    if (account.role === 'worker') {
      const profile = {
        ...createBlankWorkerProfile(account.id),
        ...(data.profile || {}),
        id: account.id
      };
      setWorkerProfile(profile);
      setWorkerProfileDraft(profile);
      setBankFormDraft({
        bankName: profile.bankName || 'BCA',
        accountNumber: profile.accountNumber || '',
        accountHolder: profile.accountHolder || profile.fullName || ''
      });
    } else {
      const profile = { ...createBlankHrdProfile(), ...(data.profile || {}) };
      setHrdProfile(profile);
      setHrdProfileDraft(profile);
      setHrdWalletBalance(Number(data.walletBalance || 0));
    }
    resetAccountScopedForms();
    setActiveAccountId(account.id);
    setAuthenticatedRole(account.role);
  };

  const handleLogout = () => {
    setNotifPanelOpen(false);
    setAuthenticatedRole(null);
    setActiveAccountId(null);
    // Data is already saved in accountData; clear the active copies.
    const blankWorker = createBlankWorkerProfile();
    const blankHrd = createBlankHrdProfile();
    setWorkerProfile(blankWorker);
    setWorkerProfileDraft(blankWorker);
    setHrdProfile(blankHrd);
    setHrdProfileDraft(blankHrd);
    setHrdWalletBalance(0);
    setBankFormDraft({ bankName: 'BCA', accountNumber: '', accountHolder: '' });
    resetAccountScopedForms();
    setLoginPassword('');
    setLoginError('');
    setJobDetailModalId(null);
    setShowCreateJobModal(false);
    setEditingJobModal(null);
    setConfirmJobActionModal(null);
    setApplicantCrudModal(null);
    setConfirmDeleteApplicant(null);
    setPreviewDocModal(null);
    setRateWorkerModal(null);
    setPaymentModal(null);
    setReceiptPreviewTx(null);
    setConfirmCancelAppModal(null);
    setEmptyReportModal(false);
    setActiveView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerToast('Anda telah keluar dari sesi akun.');
  };

  // Reset Akun Demo: restores the demo accounts and the seed data to their initial
  // state. Accounts registered by users (and everything they own) are kept.
  const handleResetDemoData = () => {
    const seed = loadPersistedSprint3Db(true);
    const userWorkerIds = new Set(
      accounts
        .filter((acc) => acc.role === 'worker' && !DEMO_ACCOUNT_IDS.has(acc.id))
        .map((acc) => acc.id)
    );
    const isUserHrd = (ownerId) => Boolean(ownerId) && !DEMO_ACCOUNT_IDS.has(ownerId);
    const seedJobIds = new Set(seed.jobs.map((j) => j.id));
    const userJobs = jobs.filter((j) => isUserHrd(j.ownerId) && !seedJobIds.has(j.id));
    const userJobIds = new Set(userJobs.map((j) => j.id));

    const nextAccountData = { ...accountData, ...seed.accountData };
    setAccountData(nextAccountData);
    setJobs([...seed.jobs, ...userJobs]);
    setApplications([
      ...seed.applications,
      ...applications.filter((a) => userWorkerIds.has(a.workerId))
    ]);
    setCandidates([
      ...seed.candidates,
      ...candidates.filter(
        (c) => userWorkerIds.has(c.workerId) || userJobIds.has(c.jobId)
      )
    ]);
    setWorkerRatings((prev) => ({ ...prev, ...DEMO_WORKER_RATINGS }));
    setPaymentTransactions([
      ...seed.paymentTransactions,
      ...paymentTransactions.filter((tx) => isUserHrd(tx.ownerId))
    ]);
    setWorkerNotifications([
      ...seed.workerNotifications,
      ...workerNotifications.filter((n) => userWorkerIds.has(n.workerId))
    ]);
    setHrdNotifications([
      ...seed.hrdNotifications,
      ...hrdNotifications.filter((n) => isUserHrd(n.ownerId))
    ]);

    const activeAccount = accounts.find((acc) => acc.id === activeAccountId);
    if (activeAccount) {
      loadAccountIntoState(activeAccount, nextAccountData);
    } else {
      resetAccountScopedForms();
    }
    setConfirmResetDemo(false);
    triggerToast(
      'Data akun demo berhasil dikembalikan ke kondisi awal. Akun yang Anda daftarkan tetap tersimpan.'
    );
  };

  const openProfileEditor = (initialStep = 1) => {
    if (!authenticatedRole) {
      switchView('login');
      return;
    }
    setWorkerProfileDraft({ ...workerProfile });
    setHrdProfileDraft({ ...hrdProfile });
    setBankFormDraft({
      bankName: workerProfile.bankName || 'BCA',
      accountNumber: workerProfile.accountNumber || '',
      accountHolder:
        workerProfile.accountHolder || workerProfile.fullName || ''
    });
    setExpFormDraft({ role: '', company: '', period: '', description: '' });
    setEditingExpId(null);
    setProfileFormFeedback(null);
    setProfileSubmittedOnce(false);
    setBankFormFeedback(null);
    setBankSubmittedOnce(false);
    setExpFormFeedback(null);
    setExpSubmittedOnce(false);
    setProfileStep(authenticatedRole === 'worker' && initialStep === 2 ? 2 : 1);
    switchView('profile', authenticatedRole);
  };

  const scrollToLandingSection = (sectionId) => {
    if (authenticatedRole) return;
    if (activeView !== 'landing') {
      setActiveView('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openRoleRegister = (role) => {
    if (authenticatedRole) return;
    setRegisterRole(role);
    setRegisterError('');
    setAgreeServiceFee(false);
    switchView('register');
  };

  // Filtered Active Jobs for Applicants (US-04, US-05 & US-08: exclude CLOSED/COMPLETED jobs!)
  const filteredJobs = useMemo(() => {
    const kw = filterKeyword.trim().toLowerCase();
    const minRateVal = Number(filterMinRate || 0);
    return jobs.filter((job) => {
      if (job.status === 'CLOSED' || job.status === 'COMPLETED') return false;
      const matchKw =
        !kw ||
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw);
      const matchLoc =
        filterLocation === 'ALL' ||
        job.location.toLowerCase().includes(filterLocation.toLowerCase());
      const matchCat =
        filterCategory === 'ALL' || job.category === filterCategory;
      const matchShift =
        filterShift === 'ALL' || job.scheduleType === filterShift;
      const matchDate = !filterDate || job.workDate === filterDate;
      const matchRate = job.rate >= minRateVal;
      return matchKw && matchLoc && matchCat && matchShift && matchDate && matchRate;
    });
  }, [
    jobs,
    filterKeyword,
    filterLocation,
    filterCategory,
    filterShift,
    filterDate,
    filterMinRate
  ]);

  // Per-account views of shared data: a worker sees only their own applications,
  // an HRD account sees only the jobs it posted and the applicants to those jobs.
  const myApplications = useMemo(
    () =>
      authenticatedRole === 'worker'
        ? applications.filter((a) => a.workerId === activeAccountId)
        : [],
    [applications, authenticatedRole, activeAccountId]
  );

  const hrdJobs = useMemo(
    () =>
      authenticatedRole === 'hrd'
        ? jobs.filter((j) => j.ownerId === activeAccountId)
        : [],
    [jobs, authenticatedRole, activeAccountId]
  );

  const hrdCandidates = useMemo(() => {
    const ownJobIds = new Set(hrdJobs.map((j) => j.id));
    return candidates.filter((c) => ownJobIds.has(c.jobId));
  }, [candidates, hrdJobs]);

  const myPaymentTransactions = useMemo(
    () => paymentTransactions.filter((tx) => tx.ownerId === activeAccountId),
    [paymentTransactions, activeAccountId]
  );

  const myHrdNotifications = useMemo(
    () =>
      authenticatedRole === 'hrd'
        ? hrdNotifications.filter((n) => n.ownerId === activeAccountId)
        : [],
    [hrdNotifications, authenticatedRole, activeAccountId]
  );

  const workerJobRecommendations = useMemo(
    () => buildWorkerJobRecommendations(jobs, myApplications, workerProfile),
    [jobs, myApplications, workerProfile]
  );

  // Filtered Jobs for HRD Management Table (US-08)
  const hrdFilteredJobs = useMemo(() => {
    if (hrdJobStatusFilter === 'ALL') return hrdJobs;
    return hrdJobs.filter((j) => (j.status || 'OPEN') === hrdJobStatusFilter);
  }, [hrdJobs, hrdJobStatusFilter]);

  const selectedJob = useMemo(() => {
    return (
      filteredJobs.find((j) => j.id === selectedJobId) ||
      filteredJobs[0] ||
      jobs[0]
    );
  }, [filteredJobs, jobs, selectedJobId]);

  // MFEP Ranked Candidates (US-13: Penilaian berkas otomatis menggunakan MFEP)
  const rankedCandidates = useMemo(() => {
    return hrdCandidates
      .map((c) => {
        const { totalScore } = getMfepBreakdown(c);
        return {
          ...c,
          mfepScore: totalScore.toFixed(2)
        };
      })
      .sort((a, b) => Number(b.mfepScore) - Number(a.mfepScore));
  }, [hrdCandidates]);

  // Filtered Candidates for US-12 "Kelola Pelamar"
  const filteredApplicantsList = useMemo(() => {
    const q = applicantSearchQuery.trim().toLowerCase();
    return rankedCandidates.filter((cand) => {
      const matchQuery =
        !q ||
        cand.name.toLowerCase().includes(q) ||
        (cand.email || '').toLowerCase().includes(q) ||
        (cand.phone || '').toLowerCase().includes(q) ||
        (cand.city || '').toLowerCase().includes(q);
      const matchRole =
        applicantRoleFilter === 'ALL' || cand.roleTarget === applicantRoleFilter;
      const matchStatus =
        applicantStatusFilter === 'ALL' || cand.status === applicantStatusFilter;
      return matchQuery && matchRole && matchStatus;
    });
  }, [rankedCandidates, applicantSearchQuery, applicantRoleFilter, applicantStatusFilter]);

  const recordTransaction = (
    type,
    title,
    method,
    amount,
    status = 'Lunas',
    invoiceId = null,
    lineItem = null
  ) => {
    const tx = {
      id: 'tx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      invoiceId:
        invoiceId ||
        'INV-HPY-2026-' + String(Math.floor(1000 + Math.random() * 9000)),
      type,
      title,
      method,
      amount: Number(amount || 0),
      status,
      createdAt: nowTimeLabel(),
      lineItem,
      ownerId: activeAccountId
    };
    setPaymentTransactions((prev) => [tx, ...prev]);
    return tx;
  };

  // Auth Handlers (US-01, US-02): real accounts stored per email + role.
  const ROLE_LABEL = { worker: 'Pekerja Harian', hrd: 'Instansi/HRD' };

  const failRegister = (message) => {
    setRegisterError(message);
    triggerToast(message);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (authBusy) return;
    setRegisterError('');
    if (!agreeServiceFee) {
      failRegister(
        'Mohon centang persetujuan Syarat & Ketentuan serta Service Charge 10% terlebih dahulu.'
      );
      return;
    }
    const email = normalizeEmail(registerEmail);
    if (!isValidEmailFormat(email)) {
      failRegister('Format email tidak valid. Contoh: nama@email.com');
      return;
    }
    if (registerPassword.length < 6) {
      failRegister('Kata sandi minimal 6 karakter agar akun Anda aman.');
      return;
    }
    if (registerPassword !== registerConfirmPassword) {
      failRegister('Konfirmasi kata sandi belum sesuai!');
      return;
    }
    if (accounts.some((acc) => acc.email === email && acc.role === registerRole)) {
      failRegister(
        `Email ${email} sudah terdaftar sebagai ${ROLE_LABEL[registerRole]}. Silakan masuk.`
      );
      return;
    }

    setAuthBusy(true);
    let passwordHash;
    try {
      passwordHash = await hashPassword(email, registerPassword);
    } catch {
      setAuthBusy(false);
      failRegister(
        'Browser tidak mendukung enkripsi kata sandi. Buka aplikasi lewat http://localhost atau HTTPS.'
      );
      return;
    }
    setAuthBusy(false);

    const id = `${registerRole}-${Date.now().toString(36)}${Math.random()
      .toString(36)
      .slice(2, 6)}`;
    const account = {
      id,
      email,
      role: registerRole,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    // The register form fields write into workerProfile / hrdProfile.
    const entry =
      registerRole === 'worker'
        ? {
            profile: {
              ...createBlankWorkerProfile(id),
              fullName: (workerProfile.fullName || '').trim(),
              phone: (workerProfile.phone || '').trim(),
              city: (workerProfile.city || '').trim(),
              accountHolder: (workerProfile.fullName || '').trim()
            }
          }
        : {
            profile: {
              ...createBlankHrdProfile(),
              companyName: (hrdProfile.companyName || '').trim(),
              industry: (hrdProfile.industry || '').trim(),
              picContact: (hrdProfile.picContact || '').trim(),
              paymentMethod:
                hrdProfile.paymentMethod ||
                createBlankHrdProfile().paymentMethod
            },
            walletBalance: 0
          };
    const nextAccountData = { ...accountData, [id]: entry };

    setAccounts((prev) => [...prev, account]);
    setAccountData(nextAccountData);
    loadAccountIntoState(account, nextAccountData);
    setLoginEmail(email);
    setLoginRole(registerRole);
    setRegisterPassword('');
    setRegisterConfirmPassword('');

    if (registerRole === 'worker') {
      setFilterCategory(workerFavCategory);
      triggerToast(
        `Pendaftaran berhasil! Selamat datang di Portal Pekerja, ${entry.profile.fullName}.`
      );
      switchView('worker', 'worker');
    } else {
      triggerToast(
        `Akun Instansi ${entry.profile.companyName} aktif! Selamat datang di Portal Instansi.`
      );
      switchView('hrd', 'hrd');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (authBusy) return;
    const email = normalizeEmail(loginEmail);
    const wrongCredentials = 'Email atau Password salah, silahkan coba lagi.';
    if (!email || !loginPassword) {
      setLoginError(wrongCredentials);
      return;
    }

    setAuthBusy(true);
    let passwordHash = null;
    try {
      passwordHash = await hashPassword(email, loginPassword);
    } catch {
      passwordHash = null;
    }
    setAuthBusy(false);

    const account = accounts.find(
      (acc) => acc.email === email && acc.role === loginRole
    );
    if (!account || !passwordHash || account.passwordHash !== passwordHash) {
      const otherRoleAccount = accounts.find(
        (acc) =>
          acc.email === email &&
          acc.role !== loginRole &&
          acc.passwordHash === passwordHash
      );
      setLoginError(
        otherRoleAccount
          ? `${wrongCredentials} Email ini terdaftar sebagai ${
              ROLE_LABEL[otherRoleAccount.role]
            }, pilih tab peran yang sesuai.`
          : wrongCredentials
      );
      return;
    }

    setLoginError('');
    setLoginPassword('');
    loadAccountIntoState(account);
    const savedProfile = accountData[account.id]?.profile || {};
    if (account.role === 'hrd') {
      triggerToast(
        `Berhasil masuk ke Portal Instansi${
          savedProfile.companyName ? ` ${savedProfile.companyName}` : ''
        }.`
      );
      switchView('hrd', 'hrd');
    } else {
      triggerToast(
        `Selamat datang kembali${
          savedProfile.fullName ? `, ${savedProfile.fullName}` : ''
        }!`
      );
      switchView('worker', 'worker');
    }
  };

  // US-07: Save Basic Profile Strictly for Authenticated Role (Worker OR Instansi/HRD)
  const handleSaveBasicProfile = (e) => {
    e.preventDefault();
    if (!authenticatedRole) return;
    setProfileSubmittedOnce(true);

    if (authenticatedRole === 'worker') {
      const isMissing =
        !workerProfileDraft.fullName?.trim() ||
        !workerProfileDraft.phone?.trim() ||
        !workerProfileDraft.bio?.trim() ||
        !workerProfileDraft.city?.trim();

      if (isMissing) {
        setProfileFormFeedback({
          type: 'error',
          message: 'Kolom wajib isi tidak boleh kosong'
        });
        triggerToast('Kolom wajib isi tidak boleh kosong');
        const firstEmpty = profileFormRef.current?.querySelector(
          'input[data-empty="true"], select[data-empty="true"], textarea[data-empty="true"]'
        );
        firstEmpty?.focus();
        return;
      }

      const updatedWorker = {
        ...workerProfile,
        fullName: workerProfileDraft.fullName.trim(),
        phone: workerProfileDraft.phone.trim(),
        city: workerProfileDraft.city.trim(),
        bio: workerProfileDraft.bio.trim()
      };
      setWorkerProfile(updatedWorker);
      setWorkerProfileDraft(updatedWorker);

      setCandidates((prev) =>
        prev.map((c) =>
          c.workerId === workerProfile.id
            ? {
                ...c,
                name: updatedWorker.fullName,
                phone: updatedWorker.phone,
                city: updatedWorker.city
              }
            : c
        )
      );

      setProfileFormFeedback({
        type: 'success',
        message: 'Profil berhasil diperbarui'
      });
      triggerToast('Profil berhasil diperbarui');
    } else {
      const isMissing =
        !hrdProfileDraft.companyName?.trim() ||
        !hrdProfileDraft.picContact?.trim() ||
        !hrdProfileDraft.description?.trim() ||
        !hrdProfileDraft.industry?.trim();

      if (isMissing) {
        setProfileFormFeedback({
          type: 'error',
          message: 'Kolom wajib isi tidak boleh kosong'
        });
        triggerToast('Kolom wajib isi tidak boleh kosong');
        const firstEmpty = profileFormRef.current?.querySelector(
          'input[data-empty="true"], select[data-empty="true"], textarea[data-empty="true"]'
        );
        firstEmpty?.focus();
        return;
      }

      const oldCompanyName = hrdProfile.companyName;
      const updatedHrd = {
        ...hrdProfile,
        companyName: hrdProfileDraft.companyName.trim(),
        industry: hrdProfileDraft.industry.trim(),
        picContact: hrdProfileDraft.picContact.trim(),
        location: hrdProfileDraft.location?.trim() || 'Jakarta',
        description: hrdProfileDraft.description.trim(),
        paymentMethod:
          hrdProfileDraft.paymentMethod || hrdProfile.paymentMethod
      };
      setHrdProfile(updatedHrd);
      setHrdProfileDraft(updatedHrd);

      if (oldCompanyName && oldCompanyName !== updatedHrd.companyName) {
        setJobs((prev) =>
          prev.map((j) =>
            j.ownerId === activeAccountId
              ? { ...j, company: updatedHrd.companyName }
              : j
          )
        );
      }

      setProfileFormFeedback({
        type: 'success',
        message: 'Profil berhasil diperbarui'
      });
      triggerToast('Profil berhasil diperbarui');
    }
  };

  // US-11: Save & Validate Worker Bank Account (Directly Read by US-19 Automated Payout)
  const handleSaveBankAccount = (e) => {
    e.preventDefault();
    if (authenticatedRole !== 'worker') return;
    setBankSubmittedOnce(true);

    const validation = validateBankAccountFields(bankFormDraft);
    if (!validation.valid) {
      const firstMsg =
        validation.errors.bankName ||
        validation.errors.accountNumber ||
        validation.errors.accountHolder;
      setBankFormFeedback({ type: 'error', message: firstMsg });
      triggerToast(firstMsg);
      const firstInvalid = bankFormRef.current?.querySelector(
        '[data-invalid="true"]'
      );
      firstInvalid?.focus();
      return;
    }

    const updatedWorker = {
      ...workerProfile,
      bankName: validation.cleanBank,
      accountNumber: validation.cleanDigits,
      accountHolder: validation.cleanHolder,
      bankAccount: validation.formatted
    };
    setWorkerProfile(updatedWorker);
    setWorkerProfileDraft(updatedWorker);
    setBankFormDraft({
      bankName: validation.cleanBank,
      accountNumber: validation.cleanDigits,
      accountHolder: validation.cleanHolder
    });
    setCandidates((prev) =>
      prev.map((c) =>
        c.workerId === workerProfile.id
          ? { ...c, bankAccount: validation.formatted }
          : c
      )
    );

    const hasFailedPayout = myApplications.some(
      (a) => a.status === 'Gagal/Pending'
    );
    const successMsg = hasFailedPayout
      ? `Nomor rekening (${validation.formatted}) tersimpan! Rekening kini valid dan siap diproses ulang oleh HRD untuk pencairan gaji H+2.`
      : `Nomor rekening (${validation.formatted}) berhasil disimpan dan terhubung ke modul pencairan gaji otomatis H+2.`;
    setBankFormFeedback({ type: 'success', message: successMsg });
    triggerToast(successMsg);
  };

  // US-11: Add, Edit, Delete Worker Experience History (Directly Read by MFEP)
  const handleStartEditExperience = (expItem) => {
    setEditingExpId(expItem.id);
    setExpFormDraft({
      role: expItem.role || '',
      company: expItem.company || '',
      period: expItem.period || '',
      description: expItem.description || ''
    });
    setExpFormFeedback(null);
    setExpSubmittedOnce(false);
  };

  const handleSaveExperience = (e) => {
    e.preventDefault();
    if (authenticatedRole !== 'worker') return;
    setExpSubmittedOnce(true);

    const role = expFormDraft.role?.trim() || '';
    const company = expFormDraft.company?.trim() || '';
    const period = expFormDraft.period?.trim() || '';
    const description = expFormDraft.description?.trim() || '';

    if (!role || !company || !period) {
      const msg =
        'Posisi kerja, nama perusahaan/instansi, dan periode kerja wajib diisi.';
      setExpFormFeedback({ type: 'error', message: msg });
      triggerToast(msg);
      const firstEmpty = expFormRef.current?.querySelector(
        '[data-invalid="true"]'
      );
      firstEmpty?.focus();
      return;
    }

    const currentExperiences = Array.isArray(workerProfile.experiences)
      ? workerProfile.experiences
      : [];
    const nextExperiences = editingExpId
      ? currentExperiences.map((item) =>
          item.id === editingExpId
            ? { ...item, role, company, period, description }
            : item
        )
      : [
          {
            id: 'exp-' + Date.now(),
            role,
            company,
            period,
            description
          },
          ...currentExperiences
        ];

    const nextExpScore = computeExperienceMfepScore(nextExperiences);
    const updatedWorker = {
      ...workerProfile,
      experiences: nextExperiences
    };
    setWorkerProfile(updatedWorker);
    setWorkerProfileDraft(updatedWorker);
    setCandidates((prev) =>
      prev.map((c) =>
        c.workerId === workerProfile.id
          ? {
              ...c,
              exp: nextExpScore,
              experiences: nextExperiences
            }
          : c
      )
    );

    const actionWord = editingExpId ? 'diperbarui' : 'ditambahkan';
    const msg = `Pengalaman "${role}" di ${company} berhasil ${actionWord}. Skor Pengalaman MFEP otomatis diperbarui menjadi ${nextExpScore}/100.`;
    setExpFormDraft({ role: '', company: '', period: '', description: '' });
    setEditingExpId(null);
    setExpSubmittedOnce(false);
    setExpFormFeedback({ type: 'success', message: msg });
    triggerToast(msg);
  };

  const handleDeleteExperience = (expId) => {
    if (authenticatedRole !== 'worker') return;
    const currentExperiences = Array.isArray(workerProfile.experiences)
      ? workerProfile.experiences
      : [];
    const removed = currentExperiences.find((item) => item.id === expId);
    const nextExperiences = currentExperiences.filter(
      (item) => item.id !== expId
    );
    const nextExpScore = computeExperienceMfepScore(nextExperiences);

    const updatedWorker = {
      ...workerProfile,
      experiences: nextExperiences
    };
    setWorkerProfile(updatedWorker);
    setWorkerProfileDraft(updatedWorker);
    setCandidates((prev) =>
      prev.map((c) =>
        c.workerId === workerProfile.id
          ? {
              ...c,
              exp: nextExpScore,
              experiences: nextExperiences
            }
          : c
      )
    );

    if (editingExpId === expId) {
      setEditingExpId(null);
      setExpFormDraft({ role: '', company: '', period: '', description: '' });
      setExpSubmittedOnce(false);
    }

    const msg = `Riwayat "${
      removed?.role || 'Pengalaman'
    }" dihapus dari profil. Skor Pengalaman MFEP diperbarui menjadi ${nextExpScore}/100.`;
    setExpFormFeedback({ type: 'success', message: msg });
    triggerToast(msg);
  };

  // US-10: Requirement Document Upload Handlers for Job Application
  const handleSelectApplyFile = async (docType, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const res = await validateAndReadUploadFile(file, docType);
    if (!res.ok) {
      setApplyUploadError(res.error);
      triggerToast(res.error);
      return;
    }
    setApplyUploadError('');
    setApplyUploadDocs((prev) => ({ ...prev, [docType]: res.doc }));
    triggerToast(`Berkas ${docType} (${res.doc.fileName}) berhasil dipilih.`);
  };

  const handleQuickFillVerifiedDocs = () => {
    const safeSlug =
      workerProfile.fullName.replace(/\s+/g, '_') || 'Pekerja_Harian';
    setApplyUploadDocs({
      CV: createSeedDoc(
        'doc-cv-' + Date.now(),
        'CV',
        `CV_${safeSlug}_2026.pdf`,
        254000
      ),
      KTP: createSeedDoc(
        'doc-ktp-' + Date.now(),
        'KTP',
        `KTP_${safeSlug}_Verified.jpg`,
        188000,
        'image/jpeg'
      ),
      'Surat Pendukung': createSeedDoc(
        'doc-sk-' + Date.now(),
        'Surat Pendukung',
        `Surat_Pengalaman_${safeSlug}.pdf`,
        215000
      )
    });
    setApplyUploadError('');
    triggerToast('Berkas profil tersimpan (CV, KTP, Surat Pendukung) siap dilampirkan.');
  };

  const handleApplyToJob = (job) => {
    if (!job || job.status === 'CLOSED' || job.status === 'COMPLETED') {
      triggerToast(
        'Lowongan ini sudah ditutup atau selesai dan tidak menerima lamaran baru.'
      );
      return false;
    }
    const exists = myApplications.some(
      (a) => a.jobId === job.id && a.status !== 'Dibatalkan'
    );
    if (exists) {
      triggerToast('Anda sudah melamar pada lowongan ini.');
      return false;
    }
    const acceptedForJob = candidates.filter(
      (c) =>
        (c.jobId === job.id || c.roleTarget === job.title) &&
        ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending'].includes(c.status)
    ).length;
    if (acceptedForJob >= Number(job.quota || 0)) {
      triggerToast('Kuota pekerja pada lowongan ini sudah terpenuhi.');
      return false;
    }

    if (!applyUploadDocs.CV || !applyUploadDocs.KTP) {
      const msg =
        'Mohon unggah berkas wajib (CV dan KTP) sesuai format (PDF/JPG/PNG/DOCX, maks. 5 MB) sebelum mengirim lamaran.';
      setApplyUploadError(msg);
      triggerToast(msg);
      return false;
    }

    const attachedDocs = [
      applyUploadDocs.CV,
      applyUploadDocs.KTP,
      applyUploadDocs['Surat Pendukung']
    ].filter(Boolean);

    const newAppId = 'app-' + Date.now();
    const appliedTime = nowTimeLabel();

    setApplications((prev) => [
      {
        id: newAppId,
        workerId: workerProfile.id,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        category: job.category,
        rate: job.rate,
        status: 'Pending',
        appliedAt: appliedTime,
        documents: attachedDocs
      },
      ...prev
    ]);

    setJobs((prev) =>
      prev.map((j) =>
        j.id === job.id
          ? { ...j, applicantsCount: j.applicantsCount + 1 }
          : j
      )
    );

    const expScore = computeExperienceMfepScore(workerProfile.experiences);
    const distScore = workerProfile.city
      .toLowerCase()
      .includes(job.location.toLowerCase())
      ? 94
      : 84;
    const docScore = attachedDocs.length >= 3 ? 100 : 95;

    setCandidates((prev) => [
      {
        id: 'cand-' + Date.now(),
        workerId: workerProfile.id,
        applicationId: newAppId,
        jobId: job.id,
        name: workerProfile.fullName,
        email:
          accounts.find((acc) => acc.id === activeAccountId)?.email ||
          'pekerja@harian.id',
        phone: workerProfile.phone,
        city: workerProfile.city,
        bankAccount: workerProfile.bankAccount || '',
        experiences: Array.isArray(workerProfile.experiences)
          ? workerProfile.experiences
          : [],
        roleTarget: job.title,
        exp: expScore,
        avail: 92,
        dist: distScore,
        doc: docScore,
        status: 'Pending',
        appliedAt: appliedTime,
        notes: workerProfile.bio || 'Melamar melalui Portal Pekerja Harian.',
        documents: attachedDocs
      },
      ...prev
    ]);

    setHrdNotifications((prev) => [
      {
        id: 'hrd-notif-' + Date.now(),
        ownerId: job.ownerId || null,
        jobId: job.id,
        jobTitle: job.title,
        applicantName: workerProfile.fullName,
        createdAt: appliedTime,
        message: `Pelamar baru "${workerProfile.fullName}" mengajukan lamaran untuk lowongan "${job.title}" dengan ${attachedDocs.length} berkas persyaratan.`
      },
      ...prev
    ]);

    setApplyUploadDocs({ CV: null, KTP: null, 'Surat Pendukung': null });
    setApplyUploadError('');
    triggerToast(
      `Berkas berhasil diunggah & lamaran ke ${job.title} tersimpan (Status: Pending) serta notifikasi dikirim ke Instansi!`
    );
    return true;
  };

  const handleCancelApplication = (appId) => {
    const targetApp = applications.find((a) => a.id === appId);
    if (!targetApp) return;
    if (targetApp.status !== 'Pending') {
      triggerToast(
        'Lamaran yang sudah diproses (Diterima/Ditolak) tidak dapat dibatalkan.'
      );
      setConfirmCancelAppModal(null);
      return;
    }
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId && a.status === 'Pending'
          ? { ...a, status: 'Dibatalkan' }
          : a
      )
    );
    setCandidates((prev) =>
      prev.filter((c) => !(c.applicationId === appId && c.status === 'Pending'))
    );
    setJobs((prev) =>
      prev.map((j) =>
        j.id === targetApp.jobId
          ? {
              ...j,
              applicantsCount: Math.max(0, Number(j.applicantsCount || 0) - 1)
            }
          : j
      )
    );
    setConfirmCancelAppModal(null);
    triggerToast(
      `Lamaran pada "${targetApp.jobTitle}" berhasil dibatalkan dan slot antrean dikosongkan.`
    );
  };

  const isApplicationLinkedToCandidate = (application, candidate) => {
    if (candidate.applicationId) {
      return application.id === candidate.applicationId;
    }
    return (
      candidate.name === workerProfile.fullName &&
      (application.jobId === candidate.jobId ||
        application.jobTitle === candidate.roleTarget)
    );
  };

  const handleCandidateDecision = (candId, decision) => {
    const target = candidates.find((c) => c.id === candId);
    setCandidates((prev) =>
      prev.map((c) => (c.id === candId ? { ...c, status: decision } : c))
    );
    if (target) {
      setApplications((prev) =>
        prev.map((a) => {
          if (isApplicationLinkedToCandidate(a, target)) {
            return { ...a, status: decision };
          }
          return a;
        })
      );
      setWorkerNotifications((prev) => [
        {
          id: `notif-decision-${Date.now()}-${target.id}`,
          type: 'DECISION',
          decision,
          title:
            decision === 'Diterima'
              ? 'Selamat! Lamaran Anda Diterima'
              : 'Pembaruan Status Lamaran',
          workerId: target.workerId,
          workerName: target.name,
          jobId: target.jobId,
          jobTitle: target.roleTarget,
          createdAt: nowTimeLabel(),
          message:
            decision === 'Diterima'
              ? `HRD telah menyetujui lamaran Anda pada posisi "${target.roleTarget}". Silakan pantau jadwal kerja dan status pembayaran di portal Anda.`
              : `Status lamaran Anda pada posisi "${target.roleTarget}" telah diperbarui menjadi "Ditolak". Anda dapat melamar lowongan harian lainnya yang tersedia.`
        },
        ...prev
      ]);
    }
    triggerToast(
      `Status kandidat diperbarui menjadi "${decision}" secara real-time & notifikasi dikirim ke pelamar.`
    );
  };

  // US-17 & US-18: Open Payment Processor Modal (Tagihan Pembayaran & Verifikasi Gateway)
  const openPaymentGatewayModal = (
    purpose = 'TOPUP',
    amount = 2500000,
    pendingJobPayload = null,
    targetJob = null
  ) => {
    setPaymentModalError('');
    setPaymentModal({
      purpose,
      amount: Number(amount || 2500000),
      method: hrdProfile.paymentMethod || 'Virtual Account BCA (Escrow HarianPay)',
      invoiceId:
        'INV-HPY-2026-' + String(Math.floor(1000 + Math.random() * 9000)),
      vaNumber: '88019 ' + String(Math.floor(1000000000 + Math.random() * 8999999999)),
      pendingJobPayload,
      targetJob
    });
  };

  const handleProcessGatewayPayment = (e) => {
    e.preventDefault();
    if (!paymentModal) return;
    const payAmount = Number(paymentModal.amount || 0);
    if (payAmount < 50000) {
      setPaymentModalError('Nominal pembayaran minimum adalah Rp 50.000.');
      return;
    }

    if (paymentModal.purpose === 'PAY_BILL' && paymentModal.targetJob) {
      const targetJob = paymentModal.targetJob;
      setJobs((prev) =>
        prev.map((j) =>
          j.id === targetJob.id
            ? {
                ...j,
                escrowHeld: payAmount,
                escrowStage: 'HELD'
              }
            : j
        )
      );
      const transaction = recordTransaction(
        'ESCROW_LOCK',
        `Tagihan Lowongan Lunas: ${targetJob.title} (${targetJob.quota} Kuota × ${formatRupiah(
          targetJob.rate
        )})`,
        paymentModal.method,
        payAmount,
        'Lunas',
        paymentModal.invoiceId,
        {
          description: `Upah harian — ${targetJob.title}`,
          quantity: Number(targetJob.quota || 1),
          unitPrice: Number(targetJob.rate || payAmount),
          amount: payAmount
        }
      );
      const eligibleWorkers = candidates.filter(
        (candidate) =>
          candidate.applicationId &&
          (candidate.jobId === targetJob.id ||
            candidate.roleTarget === targetJob.title) &&
          candidate.status === 'Diterima' &&
          applications.some(
            (application) =>
              application.id === candidate.applicationId &&
              application.jobId === targetJob.id &&
              application.status === 'Diterima'
          )
      );
      if (eligibleWorkers.length > 0) {
        setWorkerNotifications((prev) => [
          ...eligibleWorkers.map((worker) => ({
            id: `notif-${transaction.id}-${worker.id}`,
            workerId: worker.workerId,
            workerName: worker.name,
            jobId: targetJob.id,
            jobTitle: targetJob.title,
            createdAt: transaction.createdAt,
            message: `Dana upah untuk "${targetJob.title}" telah diamankan oleh ${targetJob.company} di escrow HarianPay. Pencairan menunggu pekerjaan selesai dan diverifikasi. Ini belum merupakan pembayaran ke rekening Anda.`
          })),
          ...prev
        ]);
      }
      setPaymentModal(null);
      setReceiptPreviewTx(transaction);
      triggerToast(
        `Verifikasi Gateway Sukses! Status tagihan "${targetJob.title}" kini Lunas dan dana pekerjaan telah diamankan.`
      );
      return;
    }

    if (paymentModal.purpose === 'JOB_ESCROW' && paymentModal.pendingJobPayload) {
      const jobPayload = paymentModal.pendingJobPayload;
      const gatewayTransaction = recordTransaction(
        'TOP_UP',
        `Pembayaran Gateway (${paymentModal.invoiceId}) untuk Escrow Lowongan`,
        paymentModal.method,
        payAmount,
        'Lunas',
        paymentModal.invoiceId
      );
      const escrowNeeded = Number(jobPayload.rate) * Number(jobPayload.quota);
      const nextBalance = hrdWalletBalance + payAmount - escrowNeeded;
      const created = {
        ...jobPayload,
        id: 'job-' + Date.now(),
        escrowHeld: escrowNeeded,
        escrowDisbursed: 0,
        escrowStage: 'HELD',
        status: 'OPEN'
      };
      setHrdWalletBalance(Math.max(0, nextBalance));
      setJobs((prev) => [created, ...prev]);
      recordTransaction(
        'ESCROW_LOCK',
        `Tagihan Lowongan Lunas: ${created.title} (${created.quota} Kuota)`,
        paymentModal.method,
        escrowNeeded,
        'Lunas'
      );
      setPaymentModal(null);
      setReceiptPreviewTx(gatewayTransaction);
      setShowCreateJobModal(false);
      triggerToast(
        `Verifikasi Gateway Sukses! Pembayaran Lunas & lowongan "${created.title}" resmi tayang di pencarian pelamar.`
      );
      return;
    }

    setHrdWalletBalance((prev) => prev + payAmount);
    const transaction = recordTransaction(
      'TOP_UP',
      `Top-Up Saldo Escrow Korporat (${paymentModal.invoiceId})`,
      paymentModal.method,
      payAmount,
      'Lunas',
      paymentModal.invoiceId
    );
    setPaymentModal(null);
    setReceiptPreviewTx(transaction);
    triggerToast(
      `Verifikasi Gateway Sukses! Pembayaran ${formatRupiah(
        payAmount
      )} melalui ${paymentModal.method} berstatus Lunas.`
    );
  };

  // US-18: Simulate Payment Gateway Failure / Expired Response
  const handleSimulateFailedPayment = () => {
    if (!paymentModal) return;
    const payAmount = Number(paymentModal.amount || 0);

    if (paymentModal.purpose === 'PAY_BILL' && paymentModal.targetJob) {
      const targetJob = paymentModal.targetJob;
      setJobs((prev) =>
        prev.map((j) =>
          j.id === targetJob.id
            ? { ...j, escrowHeld: 0, escrowStage: 'FAILED' }
            : j
        )
      );
      recordTransaction(
        'PAYMENT_FAILED',
        `Pembayaran Gagal/Expired: ${targetJob.title} (${targetJob.quota} Kuota)`,
        paymentModal.method,
        payAmount,
        'Batal/Gagal',
        paymentModal.invoiceId,
        {
          description: `Upah harian — ${targetJob.title}`,
          quantity: Number(targetJob.quota || 1),
          unitPrice: Number(targetJob.rate || payAmount),
          amount: payAmount
        }
      );
      setPaymentModal(null);
      triggerToast(
        `Pembayaran untuk "${targetJob.title}" berstatus Batal/Gagal (Expired). Silakan ulangi proses pembayaran.`
      );
      return;
    }

    recordTransaction(
      'PAYMENT_FAILED',
      `Pembayaran Gateway Gagal/Expired (${paymentModal.invoiceId})`,
      paymentModal.method,
      payAmount,
      'Batal/Gagal',
      paymentModal.invoiceId
    );
    setPaymentModalError(
      'Respon Payment Gateway: Gagal / Expired. Status transaksi diubah menjadi Batal/Gagal — silakan ulangi pembayaran.'
    );
    triggerToast(
      'Transaksi Batal/Gagal (Expired). Silakan ulangi proses pembayaran.'
    );
  };

  // US-19: Automated H+2 Wage Payout Per Accepted Worker (10% Service Fee + Invalid Account Handling)
  const handleReleaseWorkerEscrowH2 = (
    candId,
    explicitJob = null,
    forceFail = false
  ) => {
    const targetCand = candidates.find((c) => c.id === candId);
    if (!targetCand) return;
    const targetJob =
      explicitJob ||
      jobs.find(
        (j) => j.id === targetCand.jobId || j.title === targetCand.roleTarget
      );
    if (!targetJob) {
      triggerToast('Lowongan terkait pekerja ini tidak ditemukan.');
      return;
    }
    if (targetJob.status === 'CLOSED') {
      triggerToast(
        `Lowongan "${targetJob.title}" sudah ditutup sehingga pencairan gaji tidak dapat diproses.`
      );
      return;
    }
    if (
      targetJob.escrowStage !== 'HELD' &&
      targetJob.escrowStage !== 'PAID_H2'
    ) {
      triggerToast(
        `Tagihan "${targetJob.title}" belum lunas di Payment Gateway. Lunasi tagihan terlebih dahulu sebelum menandai pekerjaan selesai.`
      );
      return;
    }
    if (targetCand.status === 'Gaji Cair H+2') {
      triggerToast(
        `Gaji untuk ${targetCand.name} pada "${targetJob.title}" sudah diproses cair H+2.`
      );
      return;
    }
    if (
      targetCand.status !== 'Diterima' &&
      targetCand.status !== 'Gagal/Pending'
    ) {
      triggerToast(
        'Hanya pekerja berstatus Diterima atau Gagal/Pending yang dapat ditandai selesai & diproses cair H+2.'
      );
      return;
    }

    const resolvedBankAccount =
      targetCand.workerId === workerProfile.id
        ? workerProfile.bankAccount || ''
        : targetCand.bankAccount || '';
    const isAccountValid = isValidFormattedBankAccount(resolvedBankAccount);
    const grossAmount = Number(targetJob.rate || 0);
    const serviceFee = Math.round(grossAmount * 0.1);
    const netToWorker = grossAmount - serviceFee;
    const processedAt = nowTimeLabel();
    const estimatedArrival = getHPlus2DateLabel();

    if (forceFail || !isAccountValid) {
      const failureReason = !isAccountValid
        ? 'Nomor rekening tujuan belum diisi atau formatnya tidak valid. Pekerja harus memperbarui rekening berformat valid di Profil → Pengalaman & Rekening.'
        : 'Transfer ke rekening tujuan gagal diproses oleh bank penerima (simulasi gangguan transfer). Mohon verifikasi ulang nomor rekening lalu ulangi transfer.';

      setCandidates((prev) =>
        prev.map((c) =>
          c.id === targetCand.id
            ? {
                ...c,
                status: 'Gagal/Pending',
                payoutStatus: 'FAILED_PENDING',
                payoutFailureReason: failureReason,
                payoutAttemptedAt: processedAt,
                payoutBankAccount: resolvedBankAccount || 'Belum valid / Kosong',
                payoutGrossAmount: grossAmount,
                payoutFeeAmount: serviceFee,
                payoutNetAmount: netToWorker
              }
            : c
        )
      );

      setApplications((prev) =>
        prev.map((a) =>
          isApplicationLinkedToCandidate(a, targetCand)
            ? {
                ...a,
                status: 'Gagal/Pending',
                payoutStatus: 'FAILED_PENDING',
                payoutFailureReason: failureReason,
                payoutAttemptedAt: processedAt,
                payoutBankAccount: resolvedBankAccount || 'Belum valid / Kosong',
                payoutGrossAmount: grossAmount,
                payoutFeeAmount: serviceFee,
                payoutNetAmount: netToWorker
              }
            : a
        )
      );

      recordTransaction(
        'PAYOUT_FAILED',
        `Transfer Gaji Gagal/Pending: ${targetCand.name} (${targetJob.title})`,
        resolvedBankAccount || 'Rekening Belum Valid',
        netToWorker,
        'Gagal/Pending',
        null,
        {
          description: `Transfer gaji tertunda (90% bersih) — ${targetCand.name}`,
          quantity: 1,
          unitPrice: grossAmount,
          amount: netToWorker,
          grossAmount,
          serviceFee,
          netAmount: netToWorker,
          bankAccount: resolvedBankAccount || 'Belum valid / Kosong',
          workerName: targetCand.name,
          failureReason
        }
      );

      setWorkerNotifications((prev) => [
        {
          id: `notif-payout-fail-${Date.now()}-${targetCand.id}`,
          type: 'PAYOUT_FAILED',
          title: 'Transfer Gaji Gagal/Pending — Perbarui Rekening Bank',
          workerId: targetCand.workerId,
          workerName: targetCand.name,
          jobId: targetJob.id,
          jobTitle: targetJob.title,
          actionType: 'UPDATE_BANK',
          createdAt: processedAt,
          message: `Pencairan gaji bersih ${formatRupiah(
            netToWorker
          )} (upah ${formatRupiah(grossAmount)} dikurangi service fee 10% = ${formatRupiah(
            serviceFee
          )}) untuk "${targetJob.title}" berstatus Gagal/Pending. ${failureReason}`
        },
        ...prev
      ]);

      triggerToast(
        `Transfer gaji ${targetCand.name} berstatus Gagal/Pending (${
          !isAccountValid ? 'rekening tidak valid' : 'gagal transfer bank'
        }). Peringatan pembaruan rekening dikirim ke pekerja.`
      );
      return;
    }

    const currentHeld = Number(targetJob.escrowHeld || 0);
    const deductedFromEscrow = Math.min(currentHeld, grossAmount);
    const nextHeld = Math.max(0, currentHeld - deductedFromEscrow);
    const nextDisbursed = Number(targetJob.escrowDisbursed || 0) + grossAmount;
    const isAllEscrowDisbursed = nextHeld === 0;

    setJobs((prev) =>
      prev.map((j) =>
        j.id === targetJob.id
          ? {
              ...j,
              escrowHeld: nextHeld,
              escrowDisbursed: nextDisbursed,
              escrowStage: isAllEscrowDisbursed ? 'PAID_H2' : 'HELD',
              status: isAllEscrowDisbursed ? 'COMPLETED' : j.status
            }
          : j
      )
    );

    setCandidates((prev) =>
      prev.map((c) =>
        c.id === targetCand.id
          ? {
              ...c,
              status: 'Gaji Cair H+2',
              payoutStatus: 'DISBURSED_H2',
              payoutReleasedAt: processedAt,
              payoutEstimatedDate: estimatedArrival,
              payoutBankAccount: resolvedBankAccount,
              payoutGrossAmount: grossAmount,
              payoutFeeAmount: serviceFee,
              payoutNetAmount: netToWorker,
              payoutFailureReason: ''
            }
          : c
      )
    );

    setApplications((prev) =>
      prev.map((a) =>
        isApplicationLinkedToCandidate(a, targetCand)
          ? {
              ...a,
              status: 'Gaji Cair H+2',
              payoutStatus: 'DISBURSED_H2',
              payoutReleasedAt: processedAt,
              payoutEstimatedDate: estimatedArrival,
              payoutBankAccount: resolvedBankAccount,
              payoutGrossAmount: grossAmount,
              payoutFeeAmount: serviceFee,
              payoutNetAmount: netToWorker,
              payoutFailureReason: ''
            }
          : a
      )
    );

    recordTransaction(
      'PAYOUT_H2',
      `Transfer Gaji Otomatis H+2: ${targetCand.name} (${targetJob.title})`,
      resolvedBankAccount,
      netToWorker,
      'Diproses Cair H+2',
      null,
      {
        description: `Transfer gaji otomatis H+2 — ${targetCand.name} (${targetJob.title})`,
        quantity: 1,
        unitPrice: grossAmount,
        amount: netToWorker,
        grossAmount,
        serviceFee,
        netAmount: netToWorker,
        bankAccount: resolvedBankAccount,
        workerName: targetCand.name,
        estimatedArrival
      }
    );

    setWorkerNotifications((prev) => [
      {
        id: `notif-payout-ok-${Date.now()}-${targetCand.id}`,
        type: 'PAYOUT_SUCCESS',
        title: 'Pekerjaan Selesai • Gaji Diproses Cair Maksimal H+2',
        workerId: targetCand.workerId,
        workerName: targetCand.name,
        jobId: targetJob.id,
        jobTitle: targetJob.title,
        createdAt: processedAt,
        message: `Pekerjaan "${targetJob.title}" ditandai Selesai oleh ${targetJob.company}. Upah kotor ${formatRupiah(
          grossAmount
        )} dikurangi service fee 10% (${formatRupiah(
          serviceFee
        )}) = bersih ${formatRupiah(
          netToWorker
        )} diproses otomatis ke ${resolvedBankAccount} (maksimal 2 hari / estimasi tiba ${estimatedArrival}).`
      },
      ...prev
    ]);

    triggerToast(
      `Pekerjaan selesai untuk ${targetCand.name}! Gaji bersih ${formatRupiah(
        netToWorker
      )} (potong service fee 10% = ${formatRupiah(
        serviceFee
      )}) diproses cair maks. H+2 ke ${resolvedBankAccount}.`
    );
  };

  const handleCreateJobSubmit = (e) => {
    e.preventDefault();
    if (
      !newJobForm.title?.trim() ||
      !newJobForm.location?.trim() ||
      !newJobForm.workDate?.trim() ||
      !newJobForm.workTime?.trim() ||
      !newJobForm.description?.trim()
    ) {
      setCreateJobError('Kolom wajib isi tidak boleh kosong.');
      return;
    }
    if (newJobForm.workDate < getTodayIsoDate()) {
      setCreateJobError(
        'Tanggal kerja sudah lewat. Pilih tanggal hari ini atau tanggal mendatang.'
      );
      return;
    }
    const rateNum = Number(newJobForm.rate || 0);
    const quotaNum = Number(newJobForm.quota || 0);
    if (rateNum < 100000) {
      setCreateJobError(
        'Upah harian minimum adalah Rp 100.000 sesuai standar kelayakan Harian.'
      );
      return;
    }
    if (quotaNum < 1) {
      setCreateJobError('Kuota pekerja minimal adalah 1 orang.');
      return;
    }
    const escrowNeeded = rateNum * quotaNum;
    const draftJobPayload = {
      title: newJobForm.title.trim(),
      company: hrdProfile.companyName || 'Instansi',
      ownerId: activeAccountId,
      location: newJobForm.location.trim(),
      rate: rateNum,
      workDate: newJobForm.workDate.trim(),
      workTime: newJobForm.workTime.trim(),
      scheduleType: newJobForm.scheduleType || 'Morning Shift',
      category: newJobForm.category || 'Logistics & Warehouse',
      quota: quotaNum,
      applicantsCount: 0,
      picName: newJobForm.picName?.trim() || hrdProfile.picContact,
      picPhone: newJobForm.picPhone?.trim() || '+62 811-2233-4455',
      dresscode:
        newJobForm.dresscode?.trim() || 'Pakaian rapi dan sepatu tertutup.',
      description: newJobForm.description.trim()
    };

    if (escrowNeeded > hrdWalletBalance) {
      const shortfall = escrowNeeded - hrdWalletBalance;
      setCreateJobError(
        `Saldo HarianPay kurang ${formatRupiah(
          shortfall
        )}. Silakan proses pembayaran kekurangan melalui Pemroses Pembayaran HarianPay.`
      );
      openPaymentGatewayModal('JOB_ESCROW', shortfall, draftJobPayload);
      return;
    }

    const created = {
      ...draftJobPayload,
      id: 'job-' + Date.now(),
      escrowHeld: escrowNeeded,
      escrowDisbursed: 0,
      escrowStage: 'HELD',
      status: 'OPEN'
    };
    setJobs((prev) => [created, ...prev]);
    setHrdWalletBalance((prev) => prev - escrowNeeded);
    recordTransaction(
      'ESCROW_LOCK',
      `Tagihan Lowongan Lunas: ${created.title} (${created.quota} Kuota)`,
      'Saldo HarianPay Korporat',
      escrowNeeded,
      'Lunas'
    );
    setShowCreateJobModal(false);
    triggerToast(
      `Lowongan "${created.title}" berhasil tayang & tagihan ${formatRupiah(
        escrowNeeded
      )} berstatus Lunas!`
    );
  };

  // US-08: Edit, Close/Reopen, and Delete Job Handlers
  const handleOpenEditJob = (job) => {
    setEditJobError('');
    setEditingJobModal({ ...job });
  };

  const handleEditJobSubmit = (e) => {
    e.preventDefault();
    if (!editingJobModal) return;
    if (
      !editingJobModal.title?.trim() ||
      !editingJobModal.location?.trim() ||
      !editingJobModal.workTime?.trim() ||
      !editingJobModal.description?.trim()
    ) {
      setEditJobError('Kolom wajib isi tidak boleh kosong.');
      return;
    }
    const rateNum = Number(editingJobModal.rate || 0);
    const quotaNum = Number(editingJobModal.quota || 0);
    if (rateNum < 100000) {
      setEditJobError(
        'Upah harian minimum adalah Rp 100.000 sesuai standar kelayakan Harian.'
      );
      return;
    }
    if (quotaNum < 1) {
      setEditJobError('Kuota pekerja minimal adalah 1 orang.');
      return;
    }

    const originalJob = jobs.find((j) => j.id === editingJobModal.id);
    if (!originalJob) return;

    let nextWallet = hrdWalletBalance;
    let nextEscrowHeld = originalJob.escrowHeld;
    let nextEscrowStage = originalJob.escrowStage;
    const nextStatus = editingJobModal.status || originalJob.status || 'OPEN';

    if (nextStatus === 'CLOSED') {
      if (originalJob.escrowStage === 'HELD' && originalJob.escrowHeld > 0) {
        nextWallet += originalJob.escrowHeld;
        recordTransaction(
          'ESCROW_REFUND',
          `Pengembalian Dana Escrow (Lowongan Ditutup): ${editingJobModal.title.trim()}`,
          'Saldo HarianPay Korporat',
          originalJob.escrowHeld,
          'Dikembalikan'
        );
      }
      nextEscrowHeld = 0;
      nextEscrowStage = 'REFUNDED_CLOSED';
    } else if (originalJob.escrowStage === 'HELD') {
      const requiredEscrow = rateNum * quotaNum;
      const diff = requiredEscrow - Number(originalJob.escrowHeld || 0);
      if (diff > nextWallet) {
        setEditJobError(
          `Saldo HarianPay tidak cukup untuk penambahan Escrow sebesar ${formatRupiah(
            diff
          )}. Silakan Top-Up terlebih dahulu.`
        );
        return;
      }
      nextWallet -= diff;
      nextEscrowHeld = requiredEscrow;
      nextEscrowStage = 'HELD';
      if (diff > 0) {
        recordTransaction(
          'ESCROW_LOCK',
          `Penyesuaian Tambahan Tagihan: ${editingJobModal.title.trim()}`,
          'Saldo HarianPay Korporat',
          diff,
          'Lunas'
        );
      } else if (diff < 0) {
        recordTransaction(
          'ESCROW_REFUND',
          `Pengembalian Selisih Escrow: ${editingJobModal.title.trim()}`,
          'Saldo HarianPay Korporat',
          Math.abs(diff),
          'Dikembalikan'
        );
      }
    } else if (originalJob.escrowStage === 'REFUNDED_CLOSED') {
      nextEscrowHeld = 0;
      nextEscrowStage = 'UNPAID';
    }

    const updatedJob = {
      ...originalJob,
      ...editingJobModal,
      title: editingJobModal.title.trim(),
      location: editingJobModal.location.trim(),
      workTime: editingJobModal.workTime.trim(),
      description: editingJobModal.description.trim(),
      rate: rateNum,
      quota: quotaNum,
      status: nextStatus,
      escrowHeld: nextEscrowHeld,
      escrowStage: nextEscrowStage
    };

    setHrdWalletBalance(nextWallet);
    setJobs((prev) =>
      prev.map((j) => (j.id === updatedJob.id ? updatedJob : j))
    );
    setApplications((prev) =>
      prev.map((a) =>
        a.jobId === updatedJob.id
          ? { ...a, jobTitle: updatedJob.title, rate: updatedJob.rate }
          : a
      )
    );
    setCandidates((prev) =>
      prev.map((c) =>
        c.jobId === updatedJob.id || c.roleTarget === originalJob.title
          ? { ...c, roleTarget: updatedJob.title }
          : c
      )
    );
    if (nextStatus === 'CLOSED' && jobDetailModalId === updatedJob.id) {
      setJobDetailModalId(null);
    }
    setEditingJobModal(null);
    triggerToast(
      nextStatus === 'CLOSED'
        ? `Lowongan "${updatedJob.title}" ditutup dan tidak lagi muncul di pencarian aktif pelamar.`
        : `Detail lowongan "${updatedJob.title}" berhasil diperbarui di database.`
    );
  };

  const handleConfirmJobStatusOrDelete = () => {
    if (!confirmJobActionModal?.job) return;
    const { mode, job } = confirmJobActionModal;

    if (mode === 'close') {
      if (job.escrowStage === 'HELD' && job.escrowHeld > 0) {
        setHrdWalletBalance((prev) => prev + job.escrowHeld);
        recordTransaction(
          'ESCROW_REFUND',
          `Pengembalian Dana Escrow (Lowongan Ditutup): ${job.title}`,
          'Saldo HarianPay Korporat',
          job.escrowHeld,
          'Dikembalikan'
        );
      }
      setJobs((prev) =>
        prev.map((j) =>
          j.id === job.id
            ? {
                ...j,
                status: 'CLOSED',
                escrowHeld: 0,
                escrowStage: 'REFUNDED_CLOSED'
              }
            : j
        )
      );
      if (jobDetailModalId === job.id) setJobDetailModalId(null);
      setConfirmJobActionModal(null);
      triggerToast(
        `Lowongan "${job.title}" berhasil ditutup dan dihapus dari pencarian aktif pelamar.`
      );
      return;
    }

    if (mode === 'reopen') {
      const escrowRequired = Number(job.rate) * Number(job.quota);
      if (escrowRequired > hrdWalletBalance) {
        setConfirmJobActionModal(null);
        openPaymentGatewayModal(
          'TOPUP',
          escrowRequired - hrdWalletBalance
        );
        triggerToast(
          'Saldo HarianPay belum mencukupi untuk mengunci ulang dana Escrow lowongan.'
        );
        return;
      }
      setHrdWalletBalance((prev) => prev - escrowRequired);
      setJobs((prev) =>
        prev.map((j) =>
          j.id === job.id
            ? {
                ...j,
                status: 'OPEN',
                escrowHeld: escrowRequired,
                escrowStage: 'HELD'
              }
            : j
        )
      );
      recordTransaction(
        'ESCROW_LOCK',
        `Penguncian Ulang Dana Escrow: ${job.title}`,
        'Saldo HarianPay Korporat',
        escrowRequired,
        'Terkunci di Escrow'
      );
      setConfirmJobActionModal(null);
      triggerToast(
        `Lowongan "${job.title}" kembali aktif di pencarian pelamar.`
      );
      return;
    }

    if (mode === 'delete') {
      if (job.escrowStage === 'HELD' && job.escrowHeld > 0) {
        setHrdWalletBalance((prev) => prev + job.escrowHeld);
        recordTransaction(
          'ESCROW_REFUND',
          `Pengembalian Dana Escrow (Lowongan Dihapus): ${job.title}`,
          'Saldo HarianPay Korporat',
          job.escrowHeld,
          'Dikembalikan'
        );
      }
      setJobs((prev) => prev.filter((j) => j.id !== job.id));
      if (jobDetailModalId === job.id) setJobDetailModalId(null);
      setConfirmJobActionModal(null);
      triggerToast(
        `Lowongan "${job.title}" berhasil dihapus dari database dan tidak lagi muncul di pencarian pelamar.`
      );
    }
  };

  // US-12: Applicant CRUD ("Kelola Pelamar") & Document Handlers
  const handleOpenCreateApplicant = () => {
    if (hrdJobs.length === 0) {
      triggerToast('Pasang lowongan terlebih dahulu sebelum menambah data pelamar.');
      return;
    }
    const defaultJob =
      hrdJobs.find((j) => j.status !== 'CLOSED' && j.status !== 'COMPLETED') ||
      hrdJobs[0];
    setApplicantFormError('');
    setApplicantCrudModal({
      mode: 'create',
      data: {
        id: '',
        applicationId: null,
        jobId: defaultJob?.id || 'job-1',
        name: '',
        email: '',
        phone: '',
        city: '',
        bankAccount: '',
        roleTarget: defaultJob?.title || 'Warehouse Packer (Night Shift)',
        exp: 85,
        avail: 88,
        dist: 85,
        doc: 90,
        demoRating: { ...DEFAULT_DEMO_WORKER_RATING },
        status: 'Pending',
        notes: '',
        documents: []
      }
    });
  };

  const handleOpenEditApplicant = (cand) => {
    setApplicantFormError('');
    setApplicantCrudModal({
      mode: 'edit',
      data: {
        ...cand,
        demoRating: {
          ...(workerRatings[cand.workerId] || DEFAULT_DEMO_WORKER_RATING)
        },
        documents: Array.isArray(cand.documents) ? [...cand.documents] : []
      }
    });
  };

  const handleApplicantModalFileUpload = async (docType, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !applicantCrudModal) return;
    const res = await validateAndReadUploadFile(file, docType);
    if (!res.ok) {
      setApplicantFormError(res.error);
      triggerToast(res.error);
      return;
    }
    setApplicantFormError('');
    setApplicantCrudModal((prev) => {
      if (!prev) return prev;
      const filtered = (prev.data.documents || []).filter(
        (d) => d.docType !== docType
      );
      const nextDocs = [...filtered, res.doc];
      return {
        ...prev,
        data: {
          ...prev.data,
          doc: Math.min(100, 80 + nextDocs.length * 7),
          documents: nextDocs
        }
      };
    });
    triggerToast(`Berkas ${docType} (${res.doc.fileName}) berhasil dilampirkan.`);
  };

  const handleRemoveApplicantModalDoc = (docId) => {
    setApplicantCrudModal((prev) => {
      if (!prev) return prev;
      const nextDocs = (prev.data.documents || []).filter((d) => d.id !== docId);
      return {
        ...prev,
        data: {
          ...prev.data,
          documents: nextDocs
        }
      };
    });
  };

  const handleSaveApplicantCrud = (e) => {
    e.preventDefault();
    if (!applicantCrudModal) return;
    const d = applicantCrudModal.data;
    if (!d.name?.trim() || !d.phone?.trim() || !d.city?.trim() || !d.roleTarget?.trim()) {
      setApplicantFormError(
        'Nama lengkap, nomor kontak, domisili, dan posisi lamaran wajib diisi.'
      );
      return;
    }

    const ratingScores = {};
    for (const criterion of WORKER_RATING_CRITERIA) {
      const score = Number(d.demoRating?.[criterion.key]);
      if (!Number.isFinite(score) || score < 1 || score > 5) {
        setApplicantFormError(
          `Nilai ${criterion.label.toLowerCase()} harus berada di antara 1 dan 5.`
        );
        return;
      }
      ratingScores[criterion.key] = Number(score.toFixed(1));
    }

    const matchedJob = jobs.find(
      (j) => j.id === d.jobId || j.title === d.roleTarget
    );
    const candidateData = { ...d };
    delete candidateData.demoRating;
    const candidateId =
      applicantCrudModal.mode === 'create' ? 'cand-' + Date.now() : d.id;
    const workerId = d.workerId || `worker-${candidateId}`;
    const cleanedCandidate = {
      ...candidateData,
      id: candidateId,
      workerId,
      jobId: matchedJob?.id || d.jobId || 'job-1',
      roleTarget: matchedJob?.title || d.roleTarget.trim(),
      name: d.name.trim(),
      email: d.email?.trim() || 'kandidat@harian.id',
      phone: d.phone.trim(),
      city: d.city.trim(),
      bankAccount: d.bankAccount?.trim() || '',
      exp: Math.min(100, Math.max(0, Number(d.exp || 80))),
      avail: Math.min(100, Math.max(0, Number(d.avail || 80))),
      dist: Math.min(100, Math.max(0, Number(d.dist || 80))),
      doc: Math.min(100, Math.max(0, Number(d.doc || 85))),
      appliedAt: d.appliedAt || nowTimeLabel(),
      notes: d.notes?.trim() || '',
      documents: Array.isArray(d.documents) ? d.documents : []
    };

    if (applicantCrudModal.mode === 'create') {
      setCandidates((prev) => [cleanedCandidate, ...prev]);
      if (matchedJob) {
        setJobs((prev) =>
          prev.map((j) =>
            j.id === matchedJob.id
              ? { ...j, applicantsCount: j.applicantsCount + 1 }
              : j
          )
        );
      }
      setApplicantCrudModal(null);
      triggerToast(
        `Data pelamar "${cleanedCandidate.name}" berhasil ditambahkan ke database.`
      );
    } else {
      const originalCandidate =
        candidates.find((c) => c.id === cleanedCandidate.id) || cleanedCandidate;
      const applicationJob =
        matchedJob || jobs.find((j) => j.id === cleanedCandidate.jobId);

      setCandidates((prev) =>
        prev.map((c) => (c.id === cleanedCandidate.id ? cleanedCandidate : c))
      );
      setApplications((prev) =>
        prev.map((a) => {
          if (isApplicationLinkedToCandidate(a, originalCandidate)) {
            return {
              ...a,
              jobId: cleanedCandidate.jobId,
              jobTitle: applicationJob?.title || cleanedCandidate.roleTarget,
              company: applicationJob?.company || a.company,
              rate: applicationJob?.rate ?? a.rate,
              status: cleanedCandidate.status,
              documents: cleanedCandidate.documents
            };
          }
          return a;
        })
      );
      if (originalCandidate.jobId !== cleanedCandidate.jobId) {
        setJobs((prev) =>
          prev.map((j) => {
            if (j.id === originalCandidate.jobId) {
              return {
                ...j,
                applicantsCount: Math.max(
                  0,
                  Number(j.applicantsCount || 0) - 1
                )
              };
            }
            if (j.id === cleanedCandidate.jobId) {
              return {
                ...j,
                applicantsCount: Number(j.applicantsCount || 0) + 1
              };
            }
            return j;
          })
        );
      }
      setApplicantCrudModal(null);
      triggerToast(
        `Perubahan data pelamar "${cleanedCandidate.name}" berhasil disimpan di database.`
      );
    }

    setWorkerRatings((prev) => ({
      ...prev,
      [workerId]: {
        ...ratingScores,
        reviewCount: prev[workerId]?.reviewCount ?? DEFAULT_DEMO_WORKER_RATING.reviewCount
      }
    }));
  };

  // US-23: Submit HRD rating for a finished worker; folds into the worker's running average.
  const handleSubmitWorkerRating = (e) => {
    e.preventDefault();
    if (!rateWorkerModal) return;
    const { candidate, job, scores, comment } = rateWorkerModal;

    const liveCand = candidates.find((c) => c.id === candidate.id);
    if (!liveCand || liveCand.status !== 'Gaji Cair H+2') {
      setRateWorkerModal((prev) => ({
        ...prev,
        error: 'Rating hanya dapat diberikan setelah pekerjaan ditandai Selesai.'
      }));
      return;
    }
    if (liveCand.hrdRating) {
      setRateWorkerModal((prev) => ({
        ...prev,
        error: `${liveCand.name} sudah diberi rating untuk pekerjaan ini.`
      }));
      return;
    }
    const missing = WORKER_RATING_CRITERIA.filter(
      (criterion) => !(scores[criterion.key] >= 1 && scores[criterion.key] <= 5)
    );
    if (missing.length > 0) {
      setRateWorkerModal((prev) => ({
        ...prev,
        error: `Beri bintang untuk semua kriteria: ${missing
          .map((m) => m.label)
          .join(', ')}.`
      }));
      return;
    }

    const average = Number(
      (
        WORKER_RATING_CRITERIA.reduce((t, c) => t + scores[c.key], 0) /
        WORKER_RATING_CRITERIA.length
      ).toFixed(1)
    );
    const ratedAt = nowTimeLabel();
    const hrdRating = {
      scores: { ...scores },
      average,
      comment: comment.trim(),
      ratedAt,
      jobId: job.id,
      company: job.company
    };

    const workerId = liveCand.workerId;
    setWorkerRatings((prev) => {
      const current = prev[workerId] || DEFAULT_DEMO_WORKER_RATING;
      const count = Number(current.reviewCount || 0);
      const next = { reviewCount: count + 1 };
      WORKER_RATING_CRITERIA.forEach((criterion) => {
        const old = Number(current[criterion.key] || 0);
        next[criterion.key] = Number(
          ((old * count + scores[criterion.key]) / (count + 1)).toFixed(2)
        );
      });
      return { ...prev, [workerId]: next };
    });

    setCandidates((prev) =>
      prev.map((c) => (c.id === liveCand.id ? { ...c, hrdRating } : c))
    );
    setApplications((prev) =>
      prev.map((a) =>
        isApplicationLinkedToCandidate(a, liveCand) ? { ...a, hrdRating } : a
      )
    );

    setWorkerNotifications((prev) => [
      {
        id: `notif-rating-${Date.now()}-${liveCand.id}`,
        type: 'WORKER_RATED',
        title: `Anda Menerima Rating ${average.toFixed(1)}/5`,
        workerId,
        workerName: liveCand.name,
        jobId: job.id,
        jobTitle: job.title,
        createdAt: ratedAt,
        message: `${job.company} memberi rating ${average.toFixed(
          1
        )}/5 untuk pekerjaan "${job.title}".${
          hrdRating.comment ? ` Ulasan: "${hrdRating.comment}"` : ''
        }`
      },
      ...prev
    ]);

    setRateWorkerModal(null);
    triggerToast(
      `Rating ${average.toFixed(1)}/5 untuk ${liveCand.name} tersimpan dan dihitung ke rating pekerja.`
    );
  };

  const handleConfirmDeleteApplicantNow = () => {
    if (!confirmDeleteApplicant) return;
    const target = confirmDeleteApplicant;
    setCandidates((prev) => prev.filter((c) => c.id !== target.id));
    setApplications((prev) =>
      prev.filter((application) => !isApplicationLinkedToCandidate(application, target))
    );
    setJobs((prev) =>
      prev.map((job) =>
        job.id === target.jobId
          ? {
              ...job,
              applicantsCount: Math.max(
                0,
                Number(job.applicantsCount || 0) - 1
              )
            }
          : job
      )
    );
    setConfirmDeleteApplicant(null);
    triggerToast(
      `Data pelamar "${target.name}" berhasil dihapus secara konsisten dari database.`
    );
  };

  const resolveDocDataUrl = (doc) => {
    if (!doc) return null;
    return doc.dataUrl || RUNTIME_LARGE_FILE_CACHE.get(doc.id) || null;
  };

  const handleDownloadDocumentFile = (doc, ownerName = 'Kandidat Harian') => {
    if (!doc) return;
    const rawDataUrl = resolveDocDataUrl(doc);
    if (rawDataUrl) {
      const a = document.createElement('a');
      a.href = rawDataUrl;
      a.download = doc.fileName || 'Berkas_Lamaran_Harian.pdf';
      a.click();
      triggerToast(`Berkas "${doc.fileName}" berhasil diunduh.`);
      return;
    }
    const htmlContent = buildGeneratedDocumentHtml(doc, ownerName);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const baseName = (doc.fileName || 'Berkas_Persyaratan').replace(/\.[^.]+$/, '');
    a.download = `${baseName}_Verified.html`;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast(`Salinan berkas terverifikasi "${doc.fileName}" berhasil diunduh.`);
  };

  // US-21: Unduh Laporan Rekrutmen CSV (khusus kandidat diterima; pop-up pesan kosong bila belum ada)
  const handleDownloadCsv = () => {
    const acceptedCandidates = rankedCandidates.filter((c) =>
      ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending'].includes(c.status)
    );
    if (acceptedCandidates.length === 0) {
      setEmptyReportModal(true);
      triggerToast(
        'Laporan kosong. Belum ada kandidat yang diterima untuk diekspor.'
      );
      return;
    }
    const headers = [
      'Rank,Nama Kandidat,Kontak,Domisili,Rekening Pencairan,Posisi,Tanggal Kerja,Jadwal Shift,Upah Harian,Jumlah Berkas,Skor MFEP (0-100),Status\n'
    ];
    const rows = acceptedCandidates.map((c, i) => {
      const matchedJob = jobs.find(
        (j) => j.id === c.jobId || j.title === c.roleTarget
      );
      const liveBank =
        c.workerId === workerProfile.id
          ? workerProfile.bankAccount || '-'
          : c.bankAccount || '-';
      return `${i + 1},"${c.name}","${c.phone || '-'}","${c.city || '-'}","${liveBank}","${
        c.roleTarget
      }","${matchedJob?.workDate || '-'}","${matchedJob?.workTime || '-'}",${
        matchedJob?.rate || 0
      },${(c.documents || []).length},${c.mfepScore},${c.status}`;
    });
    const blob = new Blob([headers.concat(rows.join('\n'))], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Laporan_Rekrutmen_Harian.csv';
    a.click();
    URL.revokeObjectURL(url);
    triggerToast(
      `Laporan Rekrutmen CSV (${acceptedCandidates.length} kandidat diterima) berhasil diunduh.`
    );
  };

  const handleDownloadTermsPdfFile = () => {
    const content = [
      'DOKUMEN RESMI SYARAT DAN KETENTUAN PLATFORM HARIAN (2026)',
      '==========================================================',
      'PASAL 1 - DEFINISI PLATFORM: Ekosistem kerja harian berbasis web.',
      'PASAL 2 - PEMBAYARAN GATEWAY: Instansi memverifikasi tagihan upah melalui Payment Gateway HarianPay.',
      'PASAL 3 - SERVICE CHARGE 10%: Potongan biaya layanan platform 10%, pekerja menerima bersih 90%.',
      'PASAL 4 - SELEKSI MFEP: Evaluasi berkas kandidat secara otomatis menggunakan metode MFEP.',
      'PASAL 5 - PEMBATALAN: Lamaran berstatus Pending dapat dibatalkan kapan saja.'
    ].join('\n\n');
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Syarat_dan_Ketentuan_Harian_2026.pdf';
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('File Syarat_dan_Ketentuan_Harian_2026.pdf berhasil diunduh.');
  };

  // ============================================================================
  // 8. STICKY MATTE FROSTED NAVBAR (TERKUNCI PER PERAN SETELAH LOGIN)
  // ============================================================================
  const visibleWorkerNotifications =
    authenticatedRole === 'worker'
      ? workerNotifications.filter(
          (notification) => notification.workerId === workerProfile.id
        )
      : [];

  const renderWorkerNotificationBell = () => (
    <div className="relative" ref={notifPanelRef}>
      <button
        type="button"
        onClick={() => setNotifPanelOpen((open) => !open)}
        aria-expanded={notifPanelOpen}
        aria-haspopup="dialog"
        aria-label={`Notifikasi (${visibleWorkerNotifications.length})`}
        className="btn-pill-secondary relative w-9 h-9 sm:w-10 sm:h-10 p-0 inline-flex items-center justify-center"
      >
        <Bell className="w-4 h-4 text-accent-primary" />
        {visibleWorkerNotifications.length > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold leading-[18px] text-center">
            {visibleWorkerNotifications.length > 9
              ? '9+'
              : visibleWorkerNotifications.length}
          </span>
        )}
      </button>

      {notifPanelOpen && (
        <div
          role="dialog"
          aria-label="Notifikasi pekerja"
          className="absolute right-0 top-full mt-2 w-[min(24rem,calc(100vw-2rem))] max-h-[70vh] overflow-y-auto rounded-2xl border bg-white shadow-xl z-50"
          style={{ borderColor: 'var(--border)' }}
        >
          <div
            className="sticky top-0 bg-white flex items-center justify-between gap-2 px-4 py-3 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <strong className="text-sm text-[#091326]">Notifikasi</strong>
            {visibleWorkerNotifications.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  setWorkerNotifications((prev) =>
                    prev.filter((n) => n.workerId !== workerProfile.id)
                  )
                }
                className="text-[11px] font-semibold text-[#526382] hover:text-[#091326]"
              >
                Hapus semua
              </button>
            )}
          </div>

          {visibleWorkerNotifications.length === 0 ? (
            <p className="px-4 py-6 text-xs text-center text-[#526382]">
              Belum ada notifikasi.
            </p>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {visibleWorkerNotifications.map((notification) => {
                const isRejected = notification.decision === 'Ditolak';
                const isPayoutFailed = notification.type === 'PAYOUT_FAILED';
                const isPayoutSuccess = notification.type === 'PAYOUT_SUCCESS';
                const isDecision = notification.type === 'DECISION';
                const accent =
                  isRejected || isPayoutFailed
                    ? 'border-red-500'
                    : isDecision
                    ? 'border-[#1D6FE8]'
                    : 'border-emerald-500';
                const titleColor =
                  isRejected || isPayoutFailed
                    ? 'text-red-700'
                    : isDecision
                    ? 'text-[#1D6FE8]'
                    : isPayoutSuccess
                    ? 'text-emerald-700'
                    : 'text-emerald-800';
                return (
                  <li
                    key={notification.id}
                    className={`px-4 py-3 border-l-4 ${accent}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className={`text-xs font-bold ${titleColor}`}>
                        {notification.title || 'Dana upah diamankan di escrow'}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setWorkerNotifications((prev) =>
                            prev.filter((n) => n.id !== notification.id)
                          )
                        }
                        className="shrink-0 text-[#526382] hover:text-[#091326]"
                        aria-label="Hapus notifikasi"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {notification.message}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] text-[#526382]">
                        {notification.createdAt}
                      </span>
                      {isPayoutFailed && (
                        <button
                          type="button"
                          onClick={() => {
                            setNotifPanelOpen(false);
                            openProfileEditor(2);
                          }}
                          className="btn-pill-primary px-3 py-1 text-[11px] inline-flex items-center gap-1"
                        >
                          <Wallet className="w-3 h-3" />
                          <span>Perbarui Rekening &rarr;</span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );

  const renderStickyNavbar = () => (
    <header
      className={`sticky-glass-nav initial-nav-drop fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 ${
        isNavScrolled ? 'py-2.5' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            authenticatedRole
              ? switchView(authenticatedRole === 'hrd' ? 'hrd' : 'worker')
              : switchView('landing')
          }
          className="flex items-center gap-2 focus:outline-none"
          aria-label={
            authenticatedRole === 'hrd'
              ? 'Beranda Portal Instansi'
              : authenticatedRole === 'worker'
              ? 'Beranda Portal Pekerja'
              : 'Beranda Harian'
          }
        >
          <HarianLogo size="sm" />
        </button>

        <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm">
          {!authenticatedRole && (
            <>
              <button
                type="button"
                onClick={() => switchView('landing')}
                className={`nav-link-animated ${
                  activeView === 'landing' ? 'active' : ''
                }`}
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => scrollToLandingSection('caraAksesSection')}
                className="nav-link-animated"
              >
                Cara Akses
              </button>
              <button
                type="button"
                onClick={() => scrollToLandingSection('kenapaHarianSection')}
                className="nav-link-animated"
              >
                Kenapa Harian?
              </button>
            </>
          )}

          {authenticatedRole === 'worker' && (
            <>
              <button
                type="button"
                onClick={() => switchView('worker')}
                className={`nav-link-animated font-semibold ${
                  activeView === 'worker' ? 'active' : ''
                }`}
              >
                Portal Pekerja
              </button>
              <button
                type="button"
                onClick={() => openProfileEditor()}
                className={`nav-link-animated font-semibold ${
                  activeView === 'profile' ? 'active' : ''
                }`}
              >
                Profil Saya
              </button>
            </>
          )}

          {authenticatedRole === 'hrd' && (
            <>
              <button
                type="button"
                onClick={() => switchView('hrd')}
                className={`nav-link-animated font-semibold ${
                  activeView === 'hrd' ? 'active' : ''
                }`}
              >
                Portal Instansi
              </button>
              <button
                type="button"
                onClick={() => openProfileEditor()}
                className={`nav-link-animated font-semibold ${
                  activeView === 'profile' ? 'active' : ''
                }`}
              >
                Profil Instansi
              </button>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {authenticatedRole ? (
            <>
              {authenticatedRole === 'worker' && renderWorkerNotificationBell()}
              <button
                type="button"
                onClick={() => openProfileEditor()}
                className="btn-pill-secondary px-3.5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-accent-primary" />
                <span className="hidden sm:inline">
                  {authenticatedRole === 'hrd'
                    ? 'Profil Instansi'
                    : 'Profil Saya'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  switchView(authenticatedRole === 'hrd' ? 'hrd' : 'worker')
                }
                className="btn-pill-secondary px-3.5 py-2 text-xs sm:text-sm"
              >
                {authenticatedRole === 'hrd'
                  ? 'Dasbor Instansi'
                  : 'Portal Pekerja'}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="btn-pill-primary px-4 py-2 text-xs sm:text-sm"
              >
                Keluar
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => switchView('login')}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => openRoleRegister('worker')}
                className="btn-pill-primary px-4 sm:px-5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <span>Daftar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );

  // ============================================================================
  // 9A. RENDER VIEW 1: GET STARTED LANDING VIEW (DESAIN LAMA DIPERTAHANKAN + KOTAK FROSTED & TRANSISI SCROLL ATAS/BAWAH)
  // ============================================================================
  const renderLandingView = () => {
    const activeSteps =
      CARA_KERJA_STEPS[caraKerjaTab] || CARA_KERJA_STEPS.worker;

    return (
      <main ref={landingRootRef} className="pt-20 pb-20 overflow-x-clip view-transition-enter">
        {/* 1. HERO SECTION (DESAIN LAMA DIPERTAHANKAN + KOTAK FROSTED KONTRAS JELAS) */}
        <section
          ref={heroSectionRef}
          className="hero-pastel-sky relative pt-10 sm:pt-14 pb-20 px-4 sm:px-8 overflow-hidden"
        >
          {/* Ambient Under-Card Glows so Frosted Glass Boxes Refract Real Depth */}
          <div
            ref={cloudLayerSlowRef}
            className="pointer-events-none absolute top-16 left-[12%] w-80 h-80 rounded-full opacity-80"
            style={{
              background:
                'radial-gradient(circle, rgba(29, 111, 232, 0.34) 0%, rgba(29, 111, 232, 0) 70%)',
              filter: 'blur(24px)'
            }}
          />
          <div
            ref={cloudLayerFastRef}
            className="pointer-events-none absolute top-24 right-[10%] w-96 h-96 rounded-full opacity-85"
            style={{
              background:
                'radial-gradient(circle, rgba(96, 165, 250, 0.32) 0%, rgba(255, 241, 218, 0.65) 50%, rgba(255, 255, 255, 0) 72%)',
              filter: 'blur(26px)'
            }}
          />

          <div className="max-w-5xl mx-auto relative z-10 text-center">
            <div ref={heroHeadlineRef} className="hero-scroll-layer max-w-3xl mx-auto mb-12">
              <div
                style={{ '--enter-delay': '0.38s' }}
                className="initial-hero-item"
              >
                <span
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 border"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    borderColor: 'rgba(255, 255, 255, 0.96)',
                    color: 'var(--primary)'
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Platform Kerja Harian &amp; Escrow Payment Gateway</span>
                </span>
              </div>

              <h1
                style={{ color: '#0B1528', '--enter-delay': '0.48s' }}
                className="initial-hero-item heading-tight text-4xl sm:text-6xl leading-[1.08] mb-4"
              >
                Butuh cuan hari ini?{' '}
                <span className="text-accent-primary">Cari di Harian.</span>
              </h1>

              <p
                style={{ color: '#2B3B55', '--enter-delay': '0.58s' }}
                className="initial-hero-item text-sm sm:text-lg max-w-xl mx-auto leading-relaxed font-medium"
              >
                Banyak kerjaan harian, satu klik lamar. Status lamaran real-time &amp; pembayaran terverifikasi.
              </p>
            </div>

            {/* 2 Kotak Utama (Desain Lama Dipertahankan, Material Kotak Diubah ke Frosted Glass) */}
            <div
              ref={heroMockupRef}
              className="hero-scroll-layer grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto"
            >
              {/* Kotak 1: Cari Kerja */}
              <div
                style={{ '--card-enter-delay': '0.68s' }}
                className="initial-role-card-enter harian-role-frosted-card p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/95 border border-white flex items-center justify-center text-[#1D6FE8] mb-5 shadow-md">
                    <User className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase text-[#1555B8]">
                    UNTUK PENCARI KERJA HARIAN
                  </span>
                  <h2
                    className="heading-tight text-2xl sm:text-3xl mt-1 mb-2"
                    style={{ color: '#0B1528' }}
                  >
                    Cari Kerja
                  </h2>
                  <p
                    className="text-xs sm:text-sm leading-relaxed mb-6 font-medium"
                    style={{ color: '#2B3B55' }}
                  >
                    Temukan kerjaan harian sesuai lokasi dan jam kosong kamu, langsung lamar, dan pantau statusnya secara real-time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openRoleRegister('worker')}
                  className="btn-pill-primary w-full py-3.5 px-6 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Mulai sebagai Pekerja</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Kotak 2: Cari Pekerja */}
              <div
                style={{ '--card-enter-delay': '0.80s' }}
                className="initial-role-card-enter harian-role-frosted-card p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/95 border border-white flex items-center justify-center text-[#0F1B33] mb-5 shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase text-[#1555B8]">
                    UNTUK PERUSAHAAN / INSTANSI
                  </span>
                  <h2
                    className="heading-tight text-2xl sm:text-3xl mt-1 mb-2"
                    style={{ color: '#0B1528' }}
                  >
                    Cari Pekerja
                  </h2>
                  <p
                    className="text-xs sm:text-sm leading-relaxed mb-6 font-medium"
                    style={{ color: '#2B3B55' }}
                  >
                    Dapatkan tenaga kerja harian terverifikasi dengan seleksi otomatis metode MFEP tanpa ribet bolak-balik chat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openRoleRegister('hrd')}
                  className="btn-pill-navy w-full py-3.5 px-6 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Mulai sebagai Instansi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CARA AKSES (CREATEUI 7-SECOND INFINITE LOOP STEPPER) */}
        <section
          id="caraAksesSection"
          className="scroll-reveal-section section-blend-soft py-16 sm:py-24 px-4 sm:px-8"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span
                className="inline-block text-xs font-semibold px-3.5 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)'
                }}
              >
                Cara Akses Ekosistem Harian
              </span>
              <h2 className="heading-tight text-3xl sm:text-4xl leading-tight">
                Alur akses cepat dari{' '}
                <span className="text-accent-primary">daftar</span> sampai{' '}
                <span className="text-accent-primary">diterima &amp; terverifikasi</span>.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed">
                Pilih tab peran di bawah untuk melihat tahapan otomatis mulai dari pengisian profil dasar hingga verifikasi pembayaran gateway.
              </p>

              <div className="inline-flex p-1.5 rounded-2xl bg-white/60 border border-white backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => {
                    setCaraKerjaTab('worker');
                    setActiveAccessStep(0);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    caraKerjaTab === 'worker'
                      ? 'bg-[#1D6FE8] text-white shadow-sm'
                      : 'text-[#526382]'
                  }`}
                >
                  Alur Pekerja
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCaraKerjaTab('hrd');
                    setActiveAccessStep(0);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    caraKerjaTab === 'hrd'
                      ? 'bg-[#1D6FE8] text-white shadow-sm'
                      : 'text-[#526382]'
                  }`}
                >
                  Alur Instansi
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="createui-stepper-card p-6 sm:p-9 pointer-events-none select-none">
                <div className="space-y-1">
                  {activeSteps.map((item, idx) => {
                    const isCompleted = idx < activeAccessStep;
                    const isActive = idx === activeAccessStep;
                    const isLast = idx === activeSteps.length - 1;

                    return (
                      <div key={item.step} className="flex items-stretch gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`createui-step-node shrink-0 ${
                              isCompleted
                                ? 'is-completed'
                                : isActive
                                ? 'is-active'
                                : 'is-upcoming'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-4 h-4 stroke-[2.6]" />
                            ) : (
                              <span className="text-[11px] font-mono-metric font-bold">
                                {item.step}
                              </span>
                            )}
                          </div>
                          {!isLast && (
                            <div className="createui-connector-track flex-1 my-1.5 min-h-[26px]">
                              <div
                                className="createui-connector-fill"
                                style={{
                                  height: isCompleted
                                    ? '100%'
                                    : isActive
                                    ? '55%'
                                    : '0%',
                                  backgroundColor: isCompleted
                                    ? '#16A34A'
                                    : 'var(--primary)'
                                }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="pb-5 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3
                              className="text-sm sm:text-base font-semibold transition-colors"
                              style={{
                                color:
                                  isCompleted || isActive
                                    ? 'var(--text)'
                                    : '#8A9AB8'
                              }}
                            >
                              {item.title}
                            </h3>
                            {item.badge && (
                              <span
                                className="text-[10px] font-mono-metric font-semibold px-2.5 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--primary-light)',
                                  color: 'var(--primary)'
                                }}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p
                            className="text-xs sm:text-sm mt-1 leading-relaxed transition-opacity"
                            style={{
                              opacity: isCompleted || isActive ? 0.92 : 0.55
                            }}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. KENAPA HARIAN? (4 POIN) */}
        <section
          id="kenapaHarianSection"
          className="scroll-reveal-section py-16 sm:py-24 px-4 sm:px-8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span
                className="inline-block text-xs font-semibold px-3.5 py-1 rounded-full mb-3"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)'
                }}
              >
                Kenapa Harian?
              </span>
              <h2 className="heading-tight text-3xl sm:text-4xl">
                Dirancang agar kerja harian lebih{' '}
                <span className="text-accent-primary">pasti &amp; transparan</span>.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {KENAPA_HARIAN_POINTS.map((pt, idx) => (
                <div
                  key={pt.id}
                  style={{ '--stagger-delay': `${idx * 110}ms` }}
                  className="scroll-reveal-card harian-blog-card p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-10 h-10 rounded-2xl flex items-center justify-center font-mono-metric font-bold text-xs"
                      style={{
                        backgroundColor: 'var(--primary-light)',
                        color: 'var(--primary)'
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-accent-primary" />
                  </div>
                  <h3 className="heading-tight text-lg sm:text-xl mb-2">
                    {pt.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA PENUTUP & FOOTER */}
        <section
          ref={footerSectionRef}
          className="scroll-reveal-section pt-8 pb-12 px-4 sm:px-8"
        >
          <div
            ref={footerPeekMockupRef}
            className="max-w-5xl mx-auto harian-surface-card p-8 sm:p-12 text-center"
          >
            <h2 className="heading-tight text-2xl sm:text-4xl mb-3">
              Siap kerja hari ini? Daftar sekarang, isi biodata &amp; sandi sekaligus.
            </h2>
            <p className="text-xs sm:text-base max-w-xl mx-auto mb-6">
              Transparan sejak awal dengan simulasi nota Service Charge 10% di dalam Syarat &amp; Ketentuan.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openRoleRegister('worker')}
                className="btn-pill-primary px-8 py-3.5 text-sm"
              >
                Daftar Gratis
              </button>
              <button
                type="button"
                onClick={() => switchView('login')}
                className="btn-pill-secondary px-7 py-3.5 text-sm"
              >
                Sudah Punya Akun? Masuk
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/70 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2">
                <HarianLogo size="sm" />
                <span>&copy; 2026 Harian</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {Object.keys(FOOTER_INFO_CONTENT).map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (label === 'Syarat dan Ketentuan') {
                        setShowTermsServiceModal(true);
                      } else {
                        setFooterModalKey(label);
                      }
                    }}
                    className="hover:text-[#1D6FE8] font-medium transition"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  };

  // ============================================================================
  // 9B. RENDER VIEW: REGISTER DENGAN BIODATA LENGKAP + MODAL LINK S&K (SERVICE CHARGE 10%)
  // ============================================================================
  const renderRegisterView = () => {
    const grossWage = Number(sampleReceiptRate || 150000);
    const serviceFeeAmount = Math.round(grossWage * 0.1);
    const netReceivedAmount = grossWage - serviceFeeAmount;

    return (
      <section className="min-h-screen pt-24 pb-20 px-4 sm:px-8 flex items-center relative z-10 view-transition-enter">
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Side: Navos-Style Brand Showcase & Floating Frosted Bubbles */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-2.5 max-w-sm">
              <div className="navos-chat-bubble px-4 py-2.5 text-xs opacity-60 w-fit">
                &ldquo;Daftar akun langsung isi biodata lengkap?&rdquo;
              </div>
              <div className="navos-chat-bubble px-4 py-2.5 text-xs opacity-80 w-fit ml-4">
                &ldquo;Iya, sekali isi langsung siap melamar kerja harian &amp; pantau status real-time.&rdquo;
              </div>
              <div className="navos-chat-bubble px-4 py-2.5 text-xs font-semibold w-fit ml-8 border-[#1D6FE8]/30">
                &ldquo;Cek rincian Service Charge 10% lewat link S&amp;K di bawah!&rdquo;
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-mono-metric tracking-[0.22em] uppercase text-[#526382] mb-2">
                THE FUTURE OF DAILY WORK
              </div>
              <div className="mb-3">
                <HarianLogo size="lg" />
              </div>
              <p className="text-sm sm:text-base leading-relaxed max-w-md">
                Lengkapi biodata dan kata sandi Anda dalam satu langkah. Rincian potongan layanan dan simulasi upah bersih tersedia transparan di halaman Syarat &amp; Ketentuan.
              </p>
            </div>
          </div>

          {/* Right Side: Matte Frosted White Glass Complete Biodata + Password Registration Card */}
          <div className="lg:col-span-7 harian-surface-card p-7 sm:p-10">
            <div className="mb-5">
              <h2 className="heading-tight text-2xl">Daftar Akun Harian</h2>
              <p className="text-xs sm:text-sm mt-1">
                Isi biodata lengkap dan buat kata sandi Anda untuk langsung mengakses ekosistem Harian.
              </p>
            </div>

            {/* Underline Tab Switcher Like Navos */}
            <div className="flex items-center gap-6 border-b border-[#DCE8FD] mb-6">
              <button
                type="button"
                onClick={() => {
                  setRegisterRole('worker');
                  setRegisterEmail('budi.santoso@gmail.com');
                  setAgreeServiceFee(false);
                }}
                className={`pb-3 text-sm font-semibold transition relative ${
                  registerRole === 'worker'
                    ? 'text-[#1D6FE8]'
                    : 'text-[#526382]'
                }`}
              >
                Daftar sebagai Pekerja
                {registerRole === 'worker' && (
                  <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#1D6FE8] rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegisterRole('hrd');
                  setRegisterEmail('rekrutmen@karyamaju.co.id');
                  setAgreeServiceFee(false);
                }}
                className={`pb-3 text-sm font-semibold transition relative ${
                  registerRole === 'hrd' ? 'text-[#1D6FE8]' : 'text-[#526382]'
                }`}
              >
                Daftar sebagai Instansi
                {registerRole === 'hrd' && (
                  <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#1D6FE8] rounded-full" />
                )}
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {registerRole === 'worker' ? (
                <>
                  {/* Biodata Lengkap Pekerja Harian */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Nama Lengkap (Sesuai KTP) *
                      </label>
                      <input
                        type="text"
                        required
                        value={workerProfile.fullName}
                        onChange={(e) =>
                          setWorkerProfile({
                            ...workerProfile,
                            fullName: e.target.value
                          })
                        }
                        placeholder="Contoh: Budi Santoso"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Nomor WhatsApp Aktif *
                      </label>
                      <input
                        type="text"
                        required
                        value={workerProfile.phone}
                        onChange={(e) =>
                          setWorkerProfile({
                            ...workerProfile,
                            phone: e.target.value
                          })
                        }
                        placeholder="+62 812-xxxx-xxxx"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Domisili Saat Ini *
                      </label>
                      <input
                        type="text"
                        required
                        value={workerProfile.city}
                        onChange={(e) =>
                          setWorkerProfile({
                            ...workerProfile,
                            city: e.target.value
                          })
                        }
                        placeholder="Contoh: Bekasi, Jawa Barat"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Kategori Kerja Favorit
                      </label>
                      <select
                        value={workerFavCategory}
                        onChange={(e) => setWorkerFavCategory(e.target.value)}
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      >
                        {JOB_CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Biodata Lengkap Instansi / Perusahaan */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Nama Perusahaan / Instansi *
                      </label>
                      <input
                        type="text"
                        required
                        value={hrdProfile.companyName}
                        onChange={(e) =>
                          setHrdProfile({
                            ...hrdProfile,
                            companyName: e.target.value
                          })
                        }
                        placeholder="Contoh: PT Karya Maju"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Bidang Industri *
                      </label>
                      <select
                        required
                        value={hrdProfile.industry}
                        onChange={(e) =>
                          setHrdProfile({
                            ...hrdProfile,
                            industry: e.target.value
                          })
                        }
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      >
                        {renderIndustryOptions(hrdProfile.industry)}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Nama &amp; WhatsApp PIC HRD *
                      </label>
                      <input
                        type="text"
                        required
                        value={hrdProfile.picContact}
                        onChange={(e) =>
                          setHrdProfile({
                            ...hrdProfile,
                            picContact: e.target.value
                          })
                        }
                        placeholder="Nama PIC (+62 811-xxxx-xxxx)"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Metode Pembayaran Escrow Default *
                      </label>
                      <select
                        value={hrdProfile.paymentMethod}
                        onChange={(e) =>
                          setHrdProfile({
                            ...hrdProfile,
                            paymentMethod: e.target.value
                          })
                        }
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      >
                        <option value="Virtual Account BCA (Escrow HarianPay)">
                          Virtual Account BCA (Escrow HarianPay)
                        </option>
                        <option value="Virtual Account Mandiri (Escrow HarianPay)">
                          Virtual Account Mandiri (Escrow HarianPay)
                        </option>
                        <option value="QRIS Korporat Instan">
                          QRIS Korporat Instan
                        </option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* Email & Kata Sandi Sekaligus */}
              <div className="pt-2 border-t border-[#DCE8FD]/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    Email Aktif *
                  </label>
                  <input
                    type="email"
                    required
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    Buat Kata Sandi *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    placeholder="Min. 6 karakter"
                    className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                  />
                  {registerPassword.length > 0 && registerPassword.length < 6 && (
                    <span className="block text-[11px] font-semibold text-red-600 mt-1">
                      Kata sandi minimal 6 karakter ({registerPassword.length}/6).
                    </span>
                  )}
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    Konfirmasi Sandi *
                  </label>
                  <input
                    type="password"
                    required
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    placeholder="Ulangi kata sandi"
                    className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Kotak Persetujuan S&K dengan Link Klik untuk Rincian Service Charge 10% */}
              <div
                className="p-4 rounded-2xl border transition"
                style={{
                  background: 'rgba(255, 255, 255, 0.72)',
                  borderColor: agreeServiceFee
                    ? 'var(--primary)'
                    : 'var(--border)'
                }}
              >
                <div className="flex items-start gap-3">
                  <input
                    id="agreeTermsCheckbox"
                    type="checkbox"
                    checked={agreeServiceFee}
                    onChange={(e) => setAgreeServiceFee(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#1D6FE8] rounded cursor-pointer"
                  />
                  <div className="text-xs leading-relaxed" style={{ color: 'var(--text)' }}>
                    <label htmlFor="agreeTermsCheckbox" className="cursor-pointer">
                      Saya menyatakan data biodata di atas benar dan menyetujui{' '}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowTermsServiceModal(true)}
                      className="font-bold text-accent-primary underline hover:opacity-80"
                    >
                      Syarat &amp; Ketentuan (S&amp;K) serta Ketentuan Service Charge 10%
                    </button>{' '}
                    <span>
                      (contoh simulasi: dari upah{' '}
                      <strong className="font-mono-metric">
                        {formatRupiah(grossWage)}
                      </strong>
                      , estimasi upah bersih diterima{' '}
                      <strong className="font-mono-metric text-accent-primary">
                        {formatRupiah(netReceivedAmount)}
                      </strong>
                      ).
                    </span>
                  </div>
                </div>
              </div>

              {registerError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    borderColor: 'var(--primary)',
                    color: 'var(--primary-dark)'
                  }}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{registerError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="btn-pill-primary w-full py-3.5 text-sm"
                style={{
                  opacity: agreeServiceFee && !authBusy ? 1 : 0.68
                }}
              >
                {authBusy
                  ? 'Membuat akun...'
                  : registerRole === 'worker'
                  ? 'Daftar & Masuk sebagai Pekerja'
                  : 'Daftar & Masuk sebagai Instansi'}
              </button>
            </form>

            <div className="mt-5 text-center text-xs">
              <span>Sudah punya akun? </span>
              <button
                onClick={() => switchView('login')}
                className="font-semibold text-accent-primary hover:underline"
              >
                Masuk di sini
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderWorkerOnboardingView = () => (
    <section
      className="min-h-screen pt-28 pb-20 px-4 sm:px-8 view-transition-enter"
      style={{ backgroundColor: 'var(--bg-soft)' }}
    >
      <div className="max-w-2xl mx-auto harian-surface-card p-7 sm:p-10">
        <div className="mb-6">
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-2"
            style={{
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)'
            }}
          >
            Onboarding Pekerja Baru
          </span>
          <h2 className="heading-tight text-2xl">
            Siapkan akunmu biar gampang lamar kerja
          </h2>
          <p className="text-xs sm:text-sm mt-1">
            Lengkapi 2 langkah singkat berikut sebelum masuk ke beranda lowongan.
          </p>
        </div>

        {/* 2 Steps Header */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[
            { s: 1, label: '1. Profil Dasar' },
            { s: 2, label: '2. Lokasi & Kategori Favorit' }
          ].map((st) => (
            <button
              key={st.s}
              onClick={() => setWorkerOnboardStep(st.s)}
              className="p-3 rounded-2xl border text-left text-xs font-semibold transition"
              style={{
                backgroundColor:
                  workerOnboardStep === st.s
                    ? 'var(--bg-soft)'
                    : 'var(--surface)',
                borderColor:
                  workerOnboardStep === st.s
                    ? 'var(--primary)'
                    : 'var(--border)',
                color:
                  workerOnboardStep === st.s ? 'var(--primary)' : 'var(--text)'
              }}
            >
              {st.label}
            </button>
          ))}
        </div>

        {workerOnboardStep === 1 && (
          <div className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold mb-1"
                style={{ color: 'var(--text)' }}
              >
                Nama Lengkap (Sesuai KTP)
              </label>
              <input
                type="text"
                value={workerProfile.fullName}
                onChange={(e) =>
                  setWorkerProfile({
                    ...workerProfile,
                    fullName: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border text-sm"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)'
                }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  type="text"
                  value={workerProfile.phone}
                  onChange={(e) =>
                    setWorkerProfile({
                      ...workerProfile,
                      phone: e.target.value
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Domisili Saat Ini
                </label>
                <input
                  type="text"
                  value={workerProfile.city}
                  onChange={(e) =>
                    setWorkerProfile({
                      ...workerProfile,
                      city: e.target.value
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button
                onClick={() => setWorkerOnboardStep(2)}
                className="btn-pill-primary px-6 py-2.5 text-sm"
              >
                Lanjut Pilih Lokasi Favorit &rarr;
              </button>
            </div>
          </div>
        )}

        {workerOnboardStep >= 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Pilih Lokasi Kerja Favorit
                </label>
                <select
                  value={workerFavLocation}
                  onChange={(e) => setWorkerFavLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                >
                  <option value="ALL">Semua Lokasi</option>
                  <option value="Bekasi">Bekasi</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="ICE BSD">ICE BSD / Tangerang</option>
                </select>
              </div>
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Pilih Jenis Kerja Favorit
                </label>
                <select
                  value={workerFavCategory}
                  onChange={(e) => setWorkerFavCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                >
                  <option value="ALL">Semua Kategori</option>
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <button
                onClick={() => setWorkerOnboardStep(1)}
                className="btn-pill-secondary px-5 py-2.5 text-sm"
              >
                &larr; Kembali
              </button>
              <button
                onClick={() => {
                  setFilterLocation(workerFavLocation);
                  setFilterCategory(workerFavCategory);
                  setAuthenticatedRole('worker');
                  triggerToast(
                    'Onboarding selesai! Menampilkan lowongan sesuai lokasi & jenis kerja favoritmu.'
                  );
                  switchView('worker', 'worker');
                }}
                className="btn-pill-primary px-7 py-3 text-sm"
              >
                Selesai &amp; Mulai Cari Kerja &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const renderHrdOnboardingView = () => (
    <section
      className="min-h-screen pt-28 pb-20 px-4 sm:px-8 view-transition-enter"
      style={{ backgroundColor: 'var(--bg-soft)' }}
    >
      <div className="max-w-2xl mx-auto harian-surface-card p-7 sm:p-10">
        <div className="mb-6">
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-2"
            style={{
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)'
            }}
          >
            Onboarding Instansi Baru
          </span>
          <h2 className="heading-tight text-2xl">
            Siapkan akun instansi untuk mulai merekrut
          </h2>
          <p className="text-xs sm:text-sm mt-1">
            Lengkapi profil perusahaan, draf lowongan pertama, dan metode pembayaran.
          </p>
        </div>

        {/* 3 Steps Header */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { s: 1, label: '1. Profil Perusahaan' },
            { s: 2, label: '2. Lowongan Pertama' },
            { s: 3, label: '3. Metode Pembayaran' }
          ].map((st) => (
            <button
              key={st.s}
              onClick={() => setHrdOnboardStep(st.s)}
              className="p-3 rounded-2xl border text-left text-xs font-semibold transition"
              style={{
                backgroundColor:
                  hrdOnboardStep === st.s ? 'var(--bg-soft)' : 'var(--surface)',
                borderColor:
                  hrdOnboardStep === st.s ? 'var(--primary)' : 'var(--border)',
                color:
                  hrdOnboardStep === st.s ? 'var(--primary)' : 'var(--text)'
              }}
            >
              {st.label}
            </button>
          ))}
        </div>

        {hrdOnboardStep === 1 && (
          <div className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold mb-1"
                style={{ color: 'var(--text)' }}
              >
                Nama Perusahaan / Instansi
              </label>
              <input
                type="text"
                value={hrdProfile.companyName}
                onChange={(e) =>
                  setHrdProfile({ ...hrdProfile, companyName: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border text-sm"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)'
                }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Bidang Industri
                </label>
                <select
                  value={hrdProfile.industry}
                  onChange={(e) =>
                    setHrdProfile({ ...hrdProfile, industry: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                >
                  {renderIndustryOptions(hrdProfile.industry)}
                </select>
              </div>
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Kontak Penanggung Jawab (PIC)
                </label>
                <input
                  type="text"
                  value={hrdProfile.picContact}
                  onChange={(e) =>
                    setHrdProfile({ ...hrdProfile, picContact: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button
                onClick={() => setHrdOnboardStep(2)}
                className="btn-pill-primary px-6 py-2.5 text-sm"
              >
                Lanjut Buat Lowongan Pertama &rarr;
              </button>
            </div>
          </div>
        )}

        {hrdOnboardStep === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Judul Lowongan Pertama
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Helper Gudang Harian"
                  value={newJobForm.title}
                  onChange={(e) =>
                    setNewJobForm({ ...newJobForm, title: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>
              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Upah Harian (Rp)
                </label>
                <input
                  type="number"
                  value={newJobForm.rate}
                  onChange={(e) =>
                    setNewJobForm({ ...newJobForm, rate: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono-metric"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <button
                onClick={() => setHrdOnboardStep(1)}
                className="btn-pill-secondary px-5 py-2.5 text-sm"
              >
                &larr; Kembali
              </button>
              <button
                onClick={() => setHrdOnboardStep(3)}
                className="btn-pill-primary px-6 py-2.5 text-sm"
              >
                Lanjut Metode Pembayaran &rarr;
              </button>
            </div>
          </div>
        )}

        {hrdOnboardStep === 3 && (
          <div className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold mb-1"
                style={{ color: 'var(--text)' }}
              >
                Pilih Metode Pembayaran Payment Gateway
              </label>
              <select
                value={hrdProfile.paymentMethod}
                onChange={(e) =>
                  setHrdProfile({
                    ...hrdProfile,
                    paymentMethod: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border text-sm"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)'
                }}
              >
                <option value="Virtual Account BCA (Escrow HarianPay)">
                  Virtual Account BCA (Escrow HarianPay)
                </option>
                <option value="Virtual Account Mandiri (Escrow HarianPay)">
                  Virtual Account Mandiri (Escrow HarianPay)
                </option>
                <option value="QRIS Korporat Instan">
                  QRIS Korporat Instan
                </option>
              </select>
            </div>
            <div className="flex justify-between pt-4">
              <button
                onClick={() => setHrdOnboardStep(2)}
                className="btn-pill-secondary px-5 py-2.5 text-sm"
              >
                &larr; Kembali
              </button>
              <button
                onClick={() => {
                  setAuthenticatedRole('hrd');
                  triggerToast(
                    'Onboarding Instansi selesai! Selamat datang di Dasbor HRD.'
                  );
                  switchView('hrd', 'hrd');
                }}
                className="btn-pill-primary px-7 py-3 text-sm"
              >
                Masuk ke Dasbor Instansi &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  // ============================================================================
  // 10. RENDER VIEW 2: LOGIN & ROLE SWITCHER (GAYA NAVOS 2-KOLOM KACA PUTIH DOFF)
  // ============================================================================
  const renderLoginView = () => (
    <section className="min-h-screen pt-24 pb-20 px-4 sm:px-8 flex items-center relative z-10 view-transition-enter">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Navos-Inspired Brand Showcase & Floating Frosted Bubbles */}
        <div className="lg:col-span-6 space-y-6 text-left">
          {/* Staggered Frosted Glass Conversation Pills (Like Navos Reference) */}
          <div className="space-y-2.5 max-w-md">
            <div className="navos-chat-bubble px-4 py-2 text-xs opacity-50 w-fit">
              Of course, ada lowongan shift malam hari ini?
            </div>
            <div className="navos-chat-bubble px-4 py-2.5 text-xs opacity-75 w-fit ml-4">
              Ada 15 posisi Warehouse Packer di Bekasi, upah Rp175.000/hari.
            </div>
            <div className="navos-chat-bubble px-4 py-2.5 text-xs opacity-90 w-fit ml-8">
              Tunggu sebentar, dana Escrow perusahaan sudah dikunci 100%.
            </div>
            <div className="navos-chat-bubble px-4 py-2.5 text-xs font-semibold w-fit ml-12 border-[#1D6FE8]/30">
              Silakan masuk ke akun Harian Anda untuk langsung melamar.
            </div>
          </div>

          <div className="pt-2">
            <div className="text-xs font-mono-metric tracking-[0.24em] uppercase text-[#526382] mb-2">
              THE FUTURE OF DAILY WORK
            </div>
            <div className="mb-3">
              <HarianLogo size="lg" />
            </div>
            <p className="text-sm sm:text-base leading-relaxed max-w-md">
              Solusi cepat untuk kebutuhan tenaga kerja harian dengan seleksi objektif MFEP dan pembayaran terverifikasi Payment Gateway.
            </p>
          </div>
        </div>

        {/* Right Column: Matte Frosted White Glass Login Card (Like Navos Card) */}
        <div className="lg:col-span-6">
          <div className="max-w-md mx-auto lg:ml-auto harian-surface-card p-8 sm:p-10">
            <div className="mb-6">
              <h2 className="heading-tight text-2xl">Masuk ke Akun Harian</h2>
              <p className="text-xs sm:text-sm mt-1">
                Pilih peran akses Anda di bawah ini.
              </p>
            </div>

            {/* Clean Underline Role Tabs Matching Navos */}
            <div className="flex items-center gap-7 border-b border-[#DCE8FD] mb-6">
              <button
                type="button"
                onClick={() => {
                  setLoginRole('worker');
                  setLoginEmail('budisantoso@gmail.com');
                  setLoginError('');
                }}
                className={`pb-3 text-sm font-semibold transition relative ${
                  loginRole === 'worker'
                    ? 'text-[#1D6FE8]'
                    : 'text-[#526382]'
                }`}
              >
                Pekerja Harian
                {loginRole === 'worker' && (
                  <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#1D6FE8] rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginRole('hrd');
                  setLoginEmail('hrd@karyamaju.co.id');
                  setLoginError('');
                }}
                className={`pb-3 text-sm font-semibold transition relative ${
                  loginRole === 'hrd' ? 'text-[#1D6FE8]' : 'text-[#526382]'
                }`}
              >
                Perusahaan / HRD
                {loginRole === 'hrd' && (
                  <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#1D6FE8] rounded-full" />
                )}
              </button>
            </div>

            {loginError && (
              <div
                className="mb-4 p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  borderColor: 'var(--primary)',
                  color: 'var(--primary-dark)'
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: 'var(--text)' }}
                >
                  Email / ID Akun
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="frosted-input w-full px-4 py-3.5 rounded-xl text-sm focus:outline-none"
                />
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: 'var(--text)' }}
                >
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="frosted-input w-full px-4 py-3.5 rounded-xl text-sm focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 accent-[#1D6FE8] rounded"
                  />
                  <span>Saya menyetujui </span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowTermsServiceModal(true)}
                  className="font-semibold text-accent-primary underline hover:opacity-80 ml-1 mr-auto"
                >
                  Syarat &amp; Ketentuan Harian (PDF)
                </button>
              </div>

              <button
                type="submit"
                disabled={authBusy}
                className="btn-pill-primary w-full py-3.5 text-sm mt-2"
                style={{ opacity: authBusy ? 0.68 : 1 }}
              >
                {authBusy
                  ? 'Memeriksa akun...'
                  : loginRole === 'worker'
                  ? 'Masuk ke Portal Pekerja'
                  : 'Masuk ke Portal Perusahaan (HRD)'}
              </button>
            </form>

            {/* Demo accounts (password harian123) so testers can sign in quickly */}
            <div className="mt-5 p-3.5 rounded-2xl border border-[#DCE8FD] bg-white/70 text-xs">
              <div className="font-semibold text-[#091326] mb-2">
                Akun demo {loginRole === 'worker' ? 'Pekerja' : 'Instansi'} (sandi:{' '}
                <span className="font-mono-metric">harian123</span>)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {accounts
                  .filter(
                    (acc) =>
                      acc.role === loginRole && acc.createdAt === 'Akun demo'
                  )
                  .map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        setLoginEmail(acc.email);
                        setLoginPassword('harian123');
                        setLoginError('');
                      }}
                      className="px-2.5 py-1 rounded-full border border-[#CBDDFC] bg-white hover:bg-[#EEF4FF] font-mono-metric text-[11px] text-[#1D6FE8] transition"
                    >
                      {acc.email}
                    </button>
                  ))}
              </div>
              <button
                type="button"
                onClick={() => setConfirmResetDemo(true)}
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#526382] hover:text-[#1D6FE8] transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset data akun demo ke kondisi awal</span>
              </button>
            </div>

            <div className="mt-5 flex items-center justify-end text-xs">
              <div>
                <span>Belum punya akun? </span>
                <button
                  onClick={() => openRoleRegister(loginRole)}
                  className="font-semibold text-accent-primary hover:underline"
                >
                  Daftar sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // ============================================================================
  // 11. RENDER VIEW 3: MEMPERBARUI PROFIL DASAR (US-07) + PENGALAMAN & REKENING (US-11)
  // ============================================================================
  const renderProfileView = () => {
    if (!authenticatedRole) return null;
    const isWorkerTab = authenticatedRole === 'worker';
    const wEmptyName = profileSubmittedOnce && !workerProfileDraft.fullName?.trim();
    const wEmptyPhone = profileSubmittedOnce && !workerProfileDraft.phone?.trim();
    const wEmptyCity = profileSubmittedOnce && !workerProfileDraft.city?.trim();
    const wEmptyBio = profileSubmittedOnce && !workerProfileDraft.bio?.trim();

    const hEmptyName = profileSubmittedOnce && !hrdProfileDraft.companyName?.trim();
    const hEmptyIndustry = profileSubmittedOnce && !hrdProfileDraft.industry?.trim();
    const hEmptyContact = profileSubmittedOnce && !hrdProfileDraft.picContact?.trim();
    const hEmptyDesc = profileSubmittedOnce && !hrdProfileDraft.description?.trim();

    const bankValidation = validateBankAccountFields(bankFormDraft);
    const errBankName = bankSubmittedOnce ? bankValidation.errors.bankName : '';
    const errBankNumber = bankSubmittedOnce
      ? bankValidation.errors.accountNumber
      : '';
    const errBankHolder = bankSubmittedOnce
      ? bankValidation.errors.accountHolder
      : '';
    const isWorkerBankCurrentlyValid = isValidFormattedBankAccount(
      workerProfile.bankAccount
    );
    const workerExperiences = Array.isArray(workerProfile.experiences)
      ? workerProfile.experiences
      : [];
    const currentExpMfepScore = computeExperienceMfepScore(workerExperiences);
    const hasPendingFailedPayout = myApplications.some(
      (a) => a.status === 'Gagal/Pending'
    );

    const errExpRole = expSubmittedOnce && !expFormDraft.role?.trim();
    const errExpCompany = expSubmittedOnce && !expFormDraft.company?.trim();
    const errExpPeriod = expSubmittedOnce && !expFormDraft.period?.trim();

    return (
      <section
        className="min-h-screen pt-28 pb-20 px-4 sm:px-8 view-transition-enter"
        style={{ backgroundColor: 'var(--bg-soft)' }}
      >
        <div className="max-w-3xl mx-auto harian-surface-card p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#DCE8FD]">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-2"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)'
                }}
              >
                {isWorkerTab ? (
                  <User className="w-3.5 h-3.5" />
                ) : (
                  <Building2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {isWorkerTab
                    ? 'Profil Akun Pekerja Harian'
                    : 'Profil Akun Instansi / HRD'}
                </span>
              </span>
              <h2 id="profileFormHeading" className="heading-tight text-2xl">
                {isWorkerTab && profileStep === 2
                  ? 'Riwayat Pengalaman Kerja & Rekening Bank'
                  : `Perbarui Profil Dasar ${
                      isWorkerTab ? 'Pekerja Harian' : 'Instansi / HRD'
                    }`}
              </h2>
              <p className="text-xs sm:text-sm mt-0.5">
                {isWorkerTab && profileStep === 2
                  ? 'Kelola pengalaman kerja profesional (terbaca otomatis oleh MFEP) dan rekening bank valid untuk pencairan gaji otomatis H+2.'
                  : 'Isi nama, kontak aktif, dan deskripsi singkat secara lengkap lalu tekan Simpan.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                switchView(authenticatedRole === 'hrd' ? 'hrd' : 'worker')
              }
              className="btn-pill-secondary px-4 py-2 text-xs font-semibold"
            >
              {authenticatedRole === 'hrd'
                ? 'Ke Dasbor Instansi \u2192'
                : 'Ke Portal Pekerja \u2192'}
            </button>
          </div>

          {/* Worker Profile Sub-Navigation Tabs: US-07 & US-11 */}
          {isWorkerTab && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6"
              role="tablist"
              aria-label="Bagian profil pekerja"
            >
              <button
                type="button"
                role="tab"
                aria-selected={profileStep === 1}
                onClick={() => setProfileStep(1)}
                className={
                  profileStep === 1
                    ? 'btn-pill-primary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2'
                    : 'btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2'
                }
              >
                <User className="w-4 h-4" />
                <span>01 &bull; Profil Dasar</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={profileStep === 2}
                onClick={() => setProfileStep(2)}
                className={
                  profileStep === 2
                    ? 'btn-pill-primary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2'
                    : 'btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2'
                }
              >
                <Briefcase className="w-4 h-4" />
                <span>02 &bull; Pengalaman &amp; Rekening</span>
                {(!isWorkerBankCurrentlyValid || hasPendingFailedPayout) && (
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                )}
              </button>
            </div>
          )}

          {(!isWorkerTab || profileStep === 1) ? (
            <>
          {profileFormFeedback && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5"
              style={{
                backgroundColor:
                  profileFormFeedback.type === 'error'
                    ? 'rgba(254, 226, 226, 0.9)'
                    : 'rgba(220, 252, 231, 0.9)',
                borderColor:
                  profileFormFeedback.type === 'error' ? '#DC2626' : '#16A34A',
                color:
                  profileFormFeedback.type === 'error' ? '#991B1B' : '#166534'
              }}
            >
              {profileFormFeedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>{profileFormFeedback.message}</span>
            </div>
          )}

          <form
            ref={profileFormRef}
            aria-labelledby="profileFormHeading"
            noValidate
            onSubmit={handleSaveBasicProfile}
            className="space-y-4"
          >
            {isWorkerTab ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="profWorkerName"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: 'var(--text)' }}
                    >
                      Nama Lengkap (Sesuai KTP) *
                    </label>
                    <input
                      id="profWorkerName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      data-empty={wEmptyName ? 'true' : 'false'}
                      aria-invalid={wEmptyName ? 'true' : 'false'}
                      aria-describedby={wEmptyName ? 'errWorkerName' : undefined}
                      value={workerProfileDraft.fullName}
                      onChange={(e) => {
                        setWorkerProfileDraft({
                          ...workerProfileDraft,
                          fullName: e.target.value
                        });
                        if (profileFormFeedback?.type === 'error') {
                          setProfileFormFeedback(null);
                        }
                      }}
                      placeholder="Masukkan nama lengkap Anda"
                      className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                        wEmptyName ? 'field-invalid' : ''
                      }`}
                    />
                    {wEmptyName && (
                      <span
                        id="errWorkerName"
                        className="block text-[11px] font-semibold text-red-600 mt-1"
                      >
                        Nama lengkap wajib diisi.
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="profWorkerPhone"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: 'var(--text)' }}
                    >
                      Kontak / Nomor WhatsApp Aktif *
                    </label>
                    <input
                      id="profWorkerPhone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      data-empty={wEmptyPhone ? 'true' : 'false'}
                      aria-invalid={wEmptyPhone ? 'true' : 'false'}
                      aria-describedby={wEmptyPhone ? 'errWorkerPhone' : undefined}
                      value={workerProfileDraft.phone}
                      onChange={(e) => {
                        setWorkerProfileDraft({
                          ...workerProfileDraft,
                          phone: e.target.value
                        });
                        if (profileFormFeedback?.type === 'error') {
                          setProfileFormFeedback(null);
                        }
                      }}
                      placeholder="Contoh: +62 812-3456-7890"
                      className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                        wEmptyPhone ? 'field-invalid' : ''
                      }`}
                    />
                    {wEmptyPhone && (
                      <span
                        id="errWorkerPhone"
                        className="block text-[11px] font-semibold text-red-600 mt-1"
                      >
                        Kontak wajib diisi.
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profWorkerCity"
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    Domisili Saat Ini *
                  </label>
                  <input
                    id="profWorkerCity"
                    name="city"
                    type="text"
                    data-empty={wEmptyCity ? 'true' : 'false'}
                    aria-invalid={wEmptyCity ? 'true' : 'false'}
                    aria-describedby={wEmptyCity ? 'errWorkerCity' : undefined}
                    value={workerProfileDraft.city}
                    onChange={(e) => {
                      setWorkerProfileDraft({
                        ...workerProfileDraft,
                        city: e.target.value
                      });
                      if (profileFormFeedback?.type === 'error') {
                        setProfileFormFeedback(null);
                      }
                    }}
                    placeholder="Contoh: Bekasi, Jawa Barat"
                    className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                      wEmptyCity ? 'field-invalid' : ''
                    }`}
                  />
                  {wEmptyCity && (
                    <span
                      id="errWorkerCity"
                      className="block text-[11px] font-semibold text-red-600 mt-1"
                    >
                      Domisili wajib diisi.
                    </span>
                  )}
                </div>

                  <div>
                    <label
                      htmlFor="profWorkerBio"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: 'var(--text)' }}
                    >
                      Deskripsi Singkat Diri &amp; Keahlian *
                    </label>
                    <textarea
                      id="profWorkerBio"
                      name="bio"
                      rows="3"
                      data-empty={wEmptyBio ? 'true' : 'false'}
                      aria-invalid={wEmptyBio ? 'true' : 'false'}
                      aria-describedby={wEmptyBio ? 'errWorkerBio' : undefined}
                      value={workerProfileDraft.bio || ''}
                      onChange={(e) => {
                        setWorkerProfileDraft({
                          ...workerProfileDraft,
                          bio: e.target.value
                        });
                        if (profileFormFeedback?.type === 'error') {
                          setProfileFormFeedback(null);
                        }
                      }}
                      placeholder="Tuliskan ringkasan pengalaman, keahlian kerja harian, dan kesiapan shift Anda..."
                      className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                        wEmptyBio ? 'field-invalid' : ''
                      }`}
                    />
                    {wEmptyBio && (
                      <span
                        id="errWorkerBio"
                        className="block text-[11px] font-semibold text-red-600 mt-1"
                      >
                        Deskripsi singkat wajib diisi.
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="profHrdName"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Nama Instansi / Perusahaan *
                      </label>
                      <input
                        id="profHrdName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        data-empty={hEmptyName ? 'true' : 'false'}
                        aria-invalid={hEmptyName ? 'true' : 'false'}
                        aria-describedby={hEmptyName ? 'errHrdName' : undefined}
                        value={hrdProfileDraft.companyName || ''}
                        onChange={(e) => {
                          setHrdProfileDraft({
                            ...hrdProfileDraft,
                            companyName: e.target.value
                          });
                          if (profileFormFeedback?.type === 'error') {
                            setProfileFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: PT Karya Maju"
                        className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                          hEmptyName ? 'field-invalid' : ''
                        }`}
                      />
                      {hEmptyName && (
                        <span
                          id="errHrdName"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Nama instansi wajib diisi.
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="profHrdContact"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Kontak PIC / HRD Aktif *
                      </label>
                      <input
                        id="profHrdContact"
                        name="picContact"
                        type="text"
                        data-empty={hEmptyContact ? 'true' : 'false'}
                        aria-invalid={hEmptyContact ? 'true' : 'false'}
                        aria-describedby={hEmptyContact ? 'errHrdContact' : undefined}
                        value={hrdProfileDraft.picContact || ''}
                        onChange={(e) => {
                          setHrdProfileDraft({
                            ...hrdProfileDraft,
                            picContact: e.target.value
                          });
                          if (profileFormFeedback?.type === 'error') {
                            setProfileFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: Rina Wijaya (+62 811-2233-4455)"
                        className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                          hEmptyContact ? 'field-invalid' : ''
                        }`}
                      />
                      {hEmptyContact && (
                        <span
                          id="errHrdContact"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Kontak PIC instansi wajib diisi.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="profHrdIndustry"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Bidang Industri *
                      </label>
                      <select
                        id="profHrdIndustry"
                        name="industry"
                        data-empty={hEmptyIndustry ? 'true' : 'false'}
                        aria-invalid={hEmptyIndustry ? 'true' : 'false'}
                        aria-describedby={hEmptyIndustry ? 'errHrdIndustry' : undefined}
                        value={hrdProfileDraft.industry || ''}
                        onChange={(e) => {
                          setHrdProfileDraft({
                            ...hrdProfileDraft,
                            industry: e.target.value
                          });
                          if (profileFormFeedback?.type === 'error') {
                            setProfileFormFeedback(null);
                          }
                        }}
                        className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                          hEmptyIndustry ? 'field-invalid' : ''
                        }`}
                      >
                        {renderIndustryOptions(hrdProfileDraft.industry)}
                      </select>
                      {hEmptyIndustry && (
                        <span
                          id="errHrdIndustry"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Bidang industri wajib diisi.
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="profHrdLocation"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: 'var(--text)' }}
                      >
                        Lokasi Operasional Utama
                      </label>
                      <input
                        id="profHrdLocation"
                        name="location"
                        type="text"
                        aria-invalid="false"
                        value={hrdProfileDraft.location || ''}
                        onChange={(e) =>
                          setHrdProfileDraft({
                            ...hrdProfileDraft,
                            location: e.target.value
                          })
                        }
                        placeholder="Contoh: Jakarta & Tangerang"
                        className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profHrdDesc"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: 'var(--text)' }}
                    >
                      Deskripsi Singkat Instansi *
                    </label>
                    <textarea
                      id="profHrdDesc"
                      name="description"
                      rows="3"
                      data-empty={hEmptyDesc ? 'true' : 'false'}
                      aria-invalid={hEmptyDesc ? 'true' : 'false'}
                      aria-describedby={hEmptyDesc ? 'errHrdDesc' : undefined}
                      value={hrdProfileDraft.description || ''}
                      onChange={(e) => {
                        setHrdProfileDraft({
                          ...hrdProfileDraft,
                          description: e.target.value
                        });
                        if (profileFormFeedback?.type === 'error') {
                          setProfileFormFeedback(null);
                        }
                      }}
                      placeholder="Jelaskan profil singkat perusahaan, ruang lingkup operasional, dan komitmen kerja harian..."
                      className={`frosted-input w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none ${
                        hEmptyDesc ? 'field-invalid' : ''
                      }`}
                    />
                    {hEmptyDesc && (
                      <span
                        id="errHrdDesc"
                        className="block text-[11px] font-semibold text-red-600 mt-1"
                      >
                        Deskripsi singkat instansi wajib diisi.
                      </span>
                    )}
                  </div>
                </>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE8FD]">
                <span className="text-xs text-[#526382]">
                  Tanda (*) wajib diisi sebelum menekan tombol Simpan.
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {isWorkerTab && (
                    <button
                      type="button"
                      onClick={() => setProfileStep(2)}
                      className="btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm"
                    >
                      Kelola Pengalaman &amp; Rekening &rarr;
                    </button>
                  )}
                  <button
                    type="submit"
                    className="btn-pill-primary px-7 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Simpan</span>
                  </button>
                </div>
              </div>
            </form>
            </>
          ) : (
            /* US-11: Worker Experience History & Bank Account Panel */
            <div className="space-y-6">
              {/* Sub-Card A: Nomor Rekening Bank / E-Wallet Pencairan Gaji */}
              <div
                className="p-5 sm:p-6 rounded-2xl border space-y-4"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: hasPendingFailedPayout || !isWorkerBankCurrentlyValid
                    ? '#FCA5A5'
                    : 'var(--border)'
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-accent-primary uppercase tracking-wide">
                      <Wallet className="w-3.5 h-3.5" />
                      <span>Rekening Pencairan Gaji Otomatis H+2 (US-11)</span>
                    </span>
                    <h3 className="heading-tight text-lg mt-0.5">
                      Nomor Rekening Bank / E-Wallet
                    </h3>
                    <p className="text-xs text-[#526382] mt-0.5">
                      Digunakan otomatis saat HRD menandai pekerjaan selesai (bersih 90% setelah service fee 10%).
                    </p>
                  </div>
                  <span
                    className="text-[11px] font-semibold px-3 py-1 rounded-full shrink-0"
                    style={{
                      backgroundColor: isWorkerBankCurrentlyValid
                        ? 'rgba(220, 252, 231, 0.95)'
                        : 'rgba(254, 226, 226, 0.95)',
                      color: isWorkerBankCurrentlyValid ? '#15803D' : '#B91C1C'
                    }}
                  >
                    {isWorkerBankCurrentlyValid
                      ? 'Rekening Valid • Siap Cair H+2'
                      : 'Rekening Belum Valid'}
                  </span>
                </div>

                {hasPendingFailedPayout && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border border-red-300 bg-red-50/90 text-red-900 text-xs font-semibold flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <span>
                      Ada pencairan gaji berstatus <strong>Gagal/Pending</strong>. Pastikan nomor rekening di bawah berformat valid lalu klik Simpan Rekening agar HRD dapat memproses ulang transfer H+2.
                    </span>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-white/80 border border-[#DCE8FD] text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#526382]">Rekening tersimpan saat ini:</span>
                  <strong className="font-mono-metric text-[#091326]">
                    {workerProfile.bankAccount || 'Belum diatur (tidak valid untuk transfer)'}
                  </strong>
                </div>

                {bankFormFeedback && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2"
                    style={{
                      backgroundColor:
                        bankFormFeedback.type === 'error'
                          ? 'rgba(254, 226, 226, 0.92)'
                          : 'rgba(220, 252, 231, 0.92)',
                      borderColor:
                        bankFormFeedback.type === 'error' ? '#DC2626' : '#16A34A',
                      color:
                        bankFormFeedback.type === 'error' ? '#991B1B' : '#166534'
                    }}
                  >
                    {bankFormFeedback.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    <span>{bankFormFeedback.message}</span>
                  </div>
                )}

                <form
                  ref={bankFormRef}
                  noValidate
                  onSubmit={handleSaveBankAccount}
                  className="space-y-3.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label
                        htmlFor="profBankProvider"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Bank / E-Wallet *
                      </label>
                      <span
                        id="bankProviderHint"
                        className="block text-[11px] text-[#526382] mb-1"
                      >
                        Pilih penyedia rekening tujuan
                      </span>
                      <select
                        id="profBankProvider"
                        data-invalid={errBankName ? 'true' : 'false'}
                        aria-invalid={errBankName ? 'true' : 'false'}
                        aria-describedby={
                          errBankName
                            ? 'bankProviderHint errBankProvider'
                            : 'bankProviderHint'
                        }
                        value={bankFormDraft.bankName}
                        onChange={(e) => {
                          setBankFormDraft({
                            ...bankFormDraft,
                            bankName: e.target.value
                          });
                          if (bankFormFeedback?.type === 'error') {
                            setBankFormFeedback(null);
                          }
                        }}
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none ${
                          errBankName ? 'field-invalid' : ''
                        }`}
                      >
                        {BANK_PROVIDER_OPTIONS.map((provider) => (
                          <option key={provider} value={provider}>
                            {provider}
                          </option>
                        ))}
                      </select>
                      {errBankName && (
                        <span
                          id="errBankProvider"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: {errBankName}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="profBankNumber"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Nomor Rekening *
                      </label>
                      <span
                        id="bankNumberHint"
                        className="block text-[11px] text-[#526382] mb-1"
                      >
                        Format: 8&ndash;16 digit angka
                      </span>
                      <input
                        id="profBankNumber"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{8,16}"
                        maxLength={16}
                        data-invalid={errBankNumber ? 'true' : 'false'}
                        aria-invalid={errBankNumber ? 'true' : 'false'}
                        aria-describedby={
                          errBankNumber
                            ? 'bankNumberHint errBankNumber'
                            : 'bankNumberHint'
                        }
                        value={bankFormDraft.accountNumber}
                        onChange={(e) => {
                          setBankFormDraft({
                            ...bankFormDraft,
                            accountNumber: e.target.value
                          });
                          if (bankFormFeedback?.type === 'error') {
                            setBankFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: 7410889210"
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-metric focus:outline-none ${
                          errBankNumber ? 'field-invalid' : ''
                        }`}
                      />
                      {errBankNumber && (
                        <span
                          id="errBankNumber"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: {errBankNumber}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="profBankHolder"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Nama Pemilik (Atas Nama) *
                      </label>
                      <span
                        id="bankHolderHint"
                        className="block text-[11px] text-[#526382] mb-1"
                      >
                        Sesuai buku tabungan / akun
                      </span>
                      <input
                        id="profBankHolder"
                        type="text"
                        data-invalid={errBankHolder ? 'true' : 'false'}
                        aria-invalid={errBankHolder ? 'true' : 'false'}
                        aria-describedby={
                          errBankHolder
                            ? 'bankHolderHint errBankHolder'
                            : 'bankHolderHint'
                        }
                        value={bankFormDraft.accountHolder}
                        onChange={(e) => {
                          setBankFormDraft({
                            ...bankFormDraft,
                            accountHolder: e.target.value
                          });
                          if (bankFormFeedback?.type === 'error') {
                            setBankFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: Budi Santoso"
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none ${
                          errBankHolder ? 'field-invalid' : ''
                        }`}
                      />
                      {errBankHolder && (
                        <span
                          id="errBankHolder"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: {errBankHolder}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Simpan Rekening Bank</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Sub-Card B: Riwayat Pengalaman Kerja Profesional */}
              <div
                className="p-5 sm:p-6 rounded-2xl border space-y-4"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-accent-primary uppercase tracking-wide">
                      <Award className="w-3.5 h-3.5" />
                      <span>Sinkron Otomatis ke Penilaian MFEP (Bobot 40%)</span>
                    </span>
                    <h3 className="heading-tight text-lg mt-0.5">
                      Riwayat Pengalaman Kerja Profesional
                    </h3>
                    <p className="text-xs text-[#526382] mt-0.5">
                      Tambahkan, ubah, atau hapus riwayat kerja Anda agar terdokumentasi dan langsung terbaca oleh modul penilaian MFEP.
                    </p>
                  </div>
                  <span
                    className="text-xs font-mono-metric font-bold px-3 py-1 rounded-full shrink-0"
                    style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)'
                    }}
                  >
                    Skor Pengalaman MFEP: {currentExpMfepScore}/100
                  </span>
                </div>

                {expFormFeedback && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2"
                    style={{
                      backgroundColor:
                        expFormFeedback.type === 'error'
                          ? 'rgba(254, 226, 226, 0.92)'
                          : 'rgba(220, 252, 231, 0.92)',
                      borderColor:
                        expFormFeedback.type === 'error' ? '#DC2626' : '#16A34A',
                      color:
                        expFormFeedback.type === 'error' ? '#991B1B' : '#166534'
                    }}
                  >
                    {expFormFeedback.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    <span>{expFormFeedback.message}</span>
                  </div>
                )}

                {/* Existing Experiences List */}
                <div className="space-y-2.5">
                  {workerExperiences.length === 0 ? (
                    <div className="p-5 rounded-xl border border-dashed border-[#CBDDFC] bg-white/60 text-center text-xs text-[#526382]">
                      Belum ada riwayat pengalaman kerja tersimpan. Tambahkan pengalaman pertama Anda di formulir bawah untuk menaikkan skor MFEP.
                    </div>
                  ) : (
                    workerExperiences.map((expItem) => (
                      <div
                        key={expItem.id}
                        className="p-4 rounded-xl bg-white/85 border border-[#DCE8FD] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold text-[#091326]">
                              {expItem.role}
                            </h4>
                            <span className="text-[11px] font-mono-metric px-2 py-0.5 rounded-full bg-[#EBF2FF] text-[#1D6FE8] font-semibold">
                              {expItem.period}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-[#334463]">
                            {expItem.company}
                          </div>
                          {expItem.description && (
                            <p className="text-xs text-[#526382] leading-relaxed pt-1">
                              {expItem.description}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEditExperience(expItem)}
                            className="btn-pill-secondary px-3 py-1.5 text-[11px] inline-flex items-center gap-1"
                          >
                            <Pencil className="w-3 h-3 text-accent-primary" />
                            <span>Ubah</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExperience(expItem.id)}
                            className="btn-pill-secondary px-3 py-1.5 text-[11px] inline-flex items-center gap-1 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add / Edit Experience Form */}
                <form
                  ref={expFormRef}
                  noValidate
                  onSubmit={handleSaveExperience}
                  className="pt-4 border-t border-[#DCE8FD] space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-[#091326] uppercase tracking-wide">
                      {editingExpId
                        ? 'Ubah Riwayat Pengalaman Kerja'
                        : '+ Tambah Pengalaman Kerja Baru'}
                    </h4>
                    {editingExpId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingExpId(null);
                          setExpFormDraft({
                            role: '',
                            company: '',
                            period: '',
                            description: ''
                          });
                          setExpSubmittedOnce(false);
                          setExpFormFeedback(null);
                        }}
                        className="text-xs font-semibold text-[#526382] hover:text-[#091326]"
                      >
                        Batal Ubah
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label
                        htmlFor="expRoleInput"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Posisi / Jabatan *
                      </label>
                      <input
                        id="expRoleInput"
                        type="text"
                        data-invalid={errExpRole ? 'true' : 'false'}
                        aria-invalid={errExpRole ? 'true' : 'false'}
                        aria-describedby={errExpRole ? 'errExpRole' : undefined}
                        value={expFormDraft.role}
                        onChange={(e) => {
                          setExpFormDraft({
                            ...expFormDraft,
                            role: e.target.value
                          });
                          if (expFormFeedback?.type === 'error') {
                            setExpFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: Crew Event / Packer"
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none ${
                          errExpRole ? 'field-invalid' : ''
                        }`}
                      />
                      {errExpRole && (
                        <span
                          id="errExpRole"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: Posisi kerja wajib diisi.
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="expCompanyInput"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Perusahaan / Instansi *
                      </label>
                      <input
                        id="expCompanyInput"
                        type="text"
                        data-invalid={errExpCompany ? 'true' : 'false'}
                        aria-invalid={errExpCompany ? 'true' : 'false'}
                        aria-describedby={
                          errExpCompany ? 'errExpCompany' : undefined
                        }
                        value={expFormDraft.company}
                        onChange={(e) => {
                          setExpFormDraft({
                            ...expFormDraft,
                            company: e.target.value
                          });
                          if (expFormFeedback?.type === 'error') {
                            setExpFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: PT Logistik Nusantara"
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none ${
                          errExpCompany ? 'field-invalid' : ''
                        }`}
                      />
                      {errExpCompany && (
                        <span
                          id="errExpCompany"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: Nama perusahaan wajib diisi.
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="expPeriodInput"
                        className="block text-xs font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        Periode Kerja *
                      </label>
                      <input
                        id="expPeriodInput"
                        type="text"
                        data-invalid={errExpPeriod ? 'true' : 'false'}
                        aria-invalid={errExpPeriod ? 'true' : 'false'}
                        aria-describedby={
                          errExpPeriod ? 'errExpPeriod' : undefined
                        }
                        value={expFormDraft.period}
                        onChange={(e) => {
                          setExpFormDraft({
                            ...expFormDraft,
                            period: e.target.value
                          });
                          if (expFormFeedback?.type === 'error') {
                            setExpFormFeedback(null);
                          }
                        }}
                        placeholder="Contoh: Jan 2025 - Agu 2025"
                        className={`frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none ${
                          errExpPeriod ? 'field-invalid' : ''
                        }`}
                      />
                      {errExpPeriod && (
                        <span
                          id="errExpPeriod"
                          className="block text-[11px] font-semibold text-red-600 mt-1"
                        >
                          Error: Periode kerja wajib diisi.
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="expDescInput"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Ringkasan Tugas &amp; Pencapaian (Opsional)
                    </label>
                    <textarea
                      id="expDescInput"
                      rows="2"
                      aria-invalid="false"
                      value={expFormDraft.description}
                      onChange={(e) =>
                        setExpFormDraft({
                          ...expFormDraft,
                          description: e.target.value
                        })
                      }
                      placeholder="Contoh: Mengelola sortir 400+ paket/shift dengan akurasi pemindaian barcode 99%."
                      className="frosted-input w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setProfileStep(1)}
                      className="btn-pill-secondary px-4 py-2 text-xs"
                    >
                      &larr; Kembali ke Profil Dasar
                    </button>
                    <button
                      type="submit"
                      className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                    >
                      {editingExpId ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      <span>
                        {editingExpId
                          ? 'Simpan Perubahan Pengalaman'
                          : 'Tambah Pengalaman Kerja'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  // ============================================================================
  // 12. RENDER VIEW 4: PORTAL PEKERJA HARIAN (UC-05, US-07, US-10, UC-12)
  // ============================================================================
  const renderWorkerPortalView = () => {
    const modalJob = jobDetailModalId
      ? jobs.find((j) => j.id === jobDetailModalId && j.status !== 'CLOSED') ||
        null
      : null;
    const alreadyAppliedModal = modalJob
      ? myApplications.some(
          (a) => a.jobId === modalJob.id && a.status !== 'Dibatalkan'
        )
      : false;

    return (
      <section
        className="min-h-screen pt-24 pb-20 px-4 sm:px-8 view-transition-enter"
        style={{ backgroundColor: 'var(--bg-soft)' }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Top Worker Header Card */}
          <div className="harian-surface-card p-6 sm:p-7 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-primary mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--primary)' }}
                />
                <span>
                  Portal Pekerja Harian &bull; {workerProfile.fullName} (
                  {workerProfile.city})
                </span>
              </div>
              <h2 className="heading-tight text-2xl sm:text-3xl">
                Temukan Kerja Harian Sekarang
              </h2>
              <p className="text-xs sm:text-sm mt-0.5 max-w-2xl">
                {workerProfile.bio ||
                  'Cari lowongan harian sesuai kata kunci, lokasi, shift, dan upah minimum, lalu unggah berkas persyaratan Anda.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setWorkerSubTab('explore')}
                className={
                  workerSubTab === 'explore'
                    ? 'btn-pill-primary px-5 py-2.5 text-xs sm:text-sm'
                    : 'btn-pill-secondary px-5 py-2.5 text-xs sm:text-sm'
                }
              >
                Cari &amp; Filter Lowongan ({filteredJobs.length})
              </button>
              <button
                type="button"
                onClick={() => setWorkerSubTab('applications')}
                className={
                  workerSubTab === 'applications'
                    ? 'btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2'
                    : 'btn-pill-secondary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2'
                }
              >
                <span>Status Lamaran Real-Time</span>
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-mono-metric font-bold"
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)'
                  }}
                >
                  {myApplications.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => openProfileEditor(1)}
                className="btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Pencil className="w-3.5 h-3.5 text-accent-primary" />
                <span>Perbarui Profil</span>
              </button>
              <button
                type="button"
                onClick={() => openProfileEditor(2)}
                className="btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Wallet className="w-3.5 h-3.5 text-accent-primary" />
                <span>Pengalaman &amp; Rekening</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetDemo(true)}
                className="btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 text-[#526382]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Data Akun Demo</span>
              </button>
            </div>
          </div>

          {workerSubTab === 'explore' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section className="lg:col-span-12 harian-surface-card p-5 sm:p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Sparkles className="w-5 h-5 mt-0.5 text-accent-primary shrink-0" />
                  <div>
                    <h3 className="text-base font-semibold">
                      Rekomendasi untuk Anda
                    </h3>
                    <p className="text-xs mt-1">
                      Diurutkan berdasarkan pengalaman (
                      {JOB_RECOMMENDATION_WEIGHTS.experience}%), lokasi (
                      {JOB_RECOMMENDATION_WEIGHTS.location}%), dan riwayat
                      lamaran ({JOB_RECOMMENDATION_WEIGHTS.applicationHistory}%).
                    </p>
                  </div>
                </div>

                {workerJobRecommendations.fallbackReason && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-4 p-3.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-3"
                  >
                    <span>
                      {workerJobRecommendations.fallbackReason ===
                      'profile_incomplete'
                        ? 'Profil pengalaman atau domisili belum lengkap. Berikut lowongan umum yang tersedia.'
                        : workerJobRecommendations.fallbackReason === 'no_match'
                        ? 'Belum ada lowongan yang cocok. Berikut lowongan umum yang tersedia.'
                        : 'Belum ada rekomendasi yang tersedia saat ini.'}
                    </span>
                    {workerJobRecommendations.fallbackReason ===
                      'profile_incomplete' && (
                      <button
                        type="button"
                        onClick={() =>
                          openProfileEditor(
                            workerJobRecommendations.missingExperience ? 2 : 1
                          )
                        }
                        className="font-semibold text-accent-primary hover:underline"
                      >
                        Lengkapi profil
                      </button>
                    )}
                  </div>
                )}

                {(workerJobRecommendations.fallbackReason
                  ? workerJobRecommendations.fallbackJobs
                  : workerJobRecommendations.recommendations
                ).length === 0 ? (
                  <p className="text-xs text-[#526382]">
                    Tidak ada lowongan aktif yang belum pernah Anda lamar.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {(workerJobRecommendations.fallbackReason
                      ? workerJobRecommendations.fallbackJobs
                      : workerJobRecommendations.recommendations
                    ).map((job) => {
                      const isRecommended =
                        workerJobRecommendations.fallbackReason === null;
                      const isSelected = job.id === jobDetailModalId;

                      return (
                        <button
                          key={job.id}
                          type="button"
                          onClick={() => {
                            setSelectedJobId(job.id);
                            setApplyUploadError('');
                            setJobDetailModalId(job.id);
                          }}
                          className="harian-surface-card p-4 text-left border hover:border-[#1D6FE8] transition"
                          style={{
                            borderColor: isSelected
                              ? 'var(--primary)'
                              : 'var(--border)',
                            borderWidth: isSelected ? '2px' : '1.5px'
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: 'var(--primary-light)',
                                color: 'var(--primary)'
                              }}
                            >
                              {getJobCategoryLabel(job.category)}
                            </span>
                            {isRecommended && (
                              <span className="text-[10px] font-bold text-accent-primary whitespace-nowrap">
                                Cocok {job.matchScore}%
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-semibold mt-2">
                            {job.title}
                          </h4>
                          <p className="text-[11px] mt-0.5">
                            {job.company} &bull; {job.location}
                          </p>
                          <div className="text-[10px] text-[#526382] mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="inline-flex items-center gap-1">
                              <Calendar
                                className="w-3 h-3"
                                aria-hidden="true"
                              />
                              {formatWorkDateLabel(job.workDate)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock
                                className="w-3 h-3"
                                aria-hidden="true"
                              />
                              {job.workTime || 'Waktu belum ditentukan'}
                            </span>
                          </div>
                          {isRecommended && (
                            <p className="text-[10px] text-[#526382] mt-2">
                              {job.reasons.join(' · ')}
                            </p>
                          )}
                          <div className="text-xs font-bold font-mono-metric text-accent-primary mt-3">
                            {formatRupiah(job.rate)}/hari
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Left Sidebar Filter (UC-05) */}
              <aside className="lg:col-span-3 harian-surface-card p-5 sm:p-6 self-start">
                <search className="space-y-4 block">
                  <div
                    className="flex items-center justify-between pb-3 border-b"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <h3 className="text-sm font-semibold">Filter Pencarian</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setFilterKeyword('');
                        setFilterLocation('ALL');
                        setFilterCategory('ALL');
                        setFilterShift('ALL');
                        setFilterDate('');
                        setFilterMinRate('');
                      }}
                      className="text-xs font-semibold text-accent-primary hover:underline"
                    >
                      Reset
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="filterKwInput"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Kata Kunci Posisi / Perusahaan
                    </label>
                    <input
                      id="filterKwInput"
                      type="search"
                      aria-invalid="false"
                      placeholder="Packer, SPG, Waiter..."
                      value={filterKeyword}
                      onChange={(e) => setFilterKeyword(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="filterLocSelect"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Lokasi Kerja
                    </label>
                    <select
                      id="filterLocSelect"
                      aria-invalid="false"
                      value={filterLocation}
                      onChange={(e) => setFilterLocation(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    >
                      <option value="ALL">Semua Lokasi</option>
                      <option value="Bekasi">Bekasi</option>
                      <option value="Jakarta">Jakarta</option>
                      <option value="ICE BSD">ICE BSD / Tangerang</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filterCatSelect"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Kategori Pekerjaan
                    </label>
                    <select
                      id="filterCatSelect"
                      aria-invalid="false"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    >
                      <option value="ALL">Semua Kategori</option>
                      {JOB_CATEGORIES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filterShiftSelect"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Jadwal Shift
                    </label>
                    <select
                      id="filterShiftSelect"
                      aria-invalid="false"
                      value={filterShift}
                      onChange={(e) => setFilterShift(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    >
                      <option value="ALL">Semua Shift</option>
                      <option value="Morning Shift">Shift Pagi</option>
                      <option value="Night Shift">Shift Malam</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filterDateInput"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Tanggal Kerja
                    </label>
                    <input
                      id="filterDateInput"
                      type="date"
                      aria-invalid="false"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs font-mono-metric"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="filterMinRateInput"
                      className="block text-xs font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Upah Minimum Harian (Rp)
                    </label>
                    <input
                      id="filterMinRateInput"
                      type="number"
                      step="10000"
                      aria-invalid="false"
                      placeholder="Contoh: 160000"
                      value={filterMinRate}
                      onChange={(e) => setFilterMinRate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border text-xs font-mono-metric"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)'
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      triggerToast(
                        filteredJobs.length > 0
                          ? `Filter diterapkan: ditemukan ${filteredJobs.length} lowongan sesuai kriteria.`
                          : 'Tidak ada lowongan yang sesuai dengan filter Anda. Silahkan ubah kriteria.'
                      )
                    }
                    className="btn-pill-primary w-full py-2.5 text-xs"
                  >
                    Terapkan
                  </button>
                </search>
              </aside>

              {/* Right Column: Active Job List + Apply Modal with Document Upload (US-10) */}
              <div className="lg:col-span-9 space-y-6">
                {filteredJobs.length === 0 ? (
                  <div className="harian-surface-card p-8 text-center">
                    <h4 className="text-base font-semibold mb-1">
                      {jobs.filter((j) => j.status !== 'CLOSED').length === 0
                        ? 'Belum ada pekerjaan harian tersedia saat ini'
                        : 'Tidak ada lowongan yang sesuai dengan filter Anda. Silahkan ubah kriteria.'}
                    </h4>
                    <p className="text-xs mb-4">
                      Lowongan yang telah ditutup atau dihapus oleh instansi otomatis disembunyikan dari pencarian aktif.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFilterKeyword('');
                        setFilterLocation('ALL');
                        setFilterCategory('ALL');
                        setFilterShift('ALL');
                        setFilterDate('');
                        setFilterMinRate('');
                      }}
                      className="btn-pill-secondary px-5 py-2 text-xs"
                    >
                      Reset Filter Pencarian
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredJobs.map((job) => {
                      const isSelected = job.id === jobDetailModalId;
                      return (
                        <div
                          key={job.id}
                          onClick={() => {
                            setSelectedJobId(job.id);
                            setApplyUploadError('');
                            setJobDetailModalId(job.id);
                          }}
                          className="harian-surface-card p-5 cursor-pointer hover:border-[#1D6FE8] transition"
                          style={{
                            borderColor: isSelected
                              ? 'var(--primary)'
                              : 'var(--border)',
                            borderWidth: isSelected ? '2px' : '1.5px'
                          }}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className="text-[11px] font-mono-metric font-semibold px-2.5 py-0.5 rounded-full"
                              style={{
                                backgroundColor: 'var(--primary-light)',
                                color: 'var(--primary)'
                              }}
                            >
                              {getJobCategoryLabel(job.category)}
                              {job.escrowStage === 'HELD' ? ' • Lunas' : ''}
                            </span>
                            <span className="text-[11px] font-medium">
                              {job.location}
                            </span>
                          </div>
                          <h4 className="text-base font-semibold">
                            {job.title}
                          </h4>
                          <p className="text-xs mt-0.5">{job.company}</p>

                          <div
                            className="flex items-center justify-between pt-3 mt-3 border-t"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            <div>
                              <div className="text-sm font-bold font-mono-metric text-accent-primary">
                                {formatRupiah(job.rate)}/hari
                              </div>
                              <div className="text-[11px]">
                                {formatWorkDateLabel(job.workDate)} &bull; {job.workTime}
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-accent-primary">
                              Detail &amp; Unggah Berkas &rarr;
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Popup Window Modal Detail Informasi Lowongan & Unggah Berkas Lamaran (US-10) */}
                {modalJob && (
                  <div
                    onClick={() => setJobDetailModalId(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{
                      backgroundColor: 'rgba(15, 27, 51, 0.48)',
                      backdropFilter: 'blur(6px)'
                    }}
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="harian-surface-card max-w-2xl w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto view-transition-enter"
                    >
                      <div
                        className="flex items-start justify-between gap-3 pb-4 mb-4 border-b"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span
                              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                              style={{
                                backgroundColor: 'var(--primary-light)',
                                color: 'var(--primary)'
                              }}
                            >
                              {getJobCategoryLabel(modalJob.category)}
                            </span>
                            <span className="text-[11px] font-medium text-[#526382]">
                              {modalJob.scheduleType}
                            </span>
                          </div>
                          <h3 className="heading-tight text-xl sm:text-2xl">
                            {modalJob.title}
                          </h3>
                          <p className="text-xs sm:text-sm mt-0.5">
                            {modalJob.company} &bull; Lokasi:{' '}
                            {modalJob.location}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setJobDetailModalId(null)}
                          className="p-2 rounded-full bg-white/70 hover:bg-white text-[#526382] hover:text-[#091326] transition shrink-0"
                          aria-label="Tutup detail lowongan"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <CompanyIntegrityProfile
                        company={modalJob.company}
                        ownerId={modalJob.ownerId}
                        profile={accountData[modalJob.ownerId]?.profile}
                      />

                      <div
                        className="p-3.5 rounded-2xl border mb-4 flex items-center justify-between"
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.72)',
                          borderColor: 'var(--border)'
                        }}
                      >
                        <div>
                          <div className="text-[11px]">Upah Harian</div>
                          <div className="text-lg sm:text-xl font-bold font-mono-metric text-accent-primary">
                            {formatRupiah(modalJob.rate)}{' '}
                            <span className="text-xs font-normal text-[#5B6B88]">
                              / hari
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[11px]">
                            Estimasi Bersih (Fee 10%)
                          </div>
                          <div
                            className="text-sm sm:text-base font-bold font-mono-metric"
                            style={{ color: 'var(--text)' }}
                          >
                            {formatRupiah(modalJob.rate * 0.9)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                        <div
                          className="p-3 rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--bg-soft)',
                            borderColor: 'var(--border)'
                          }}
                        >
                          <div className="text-[10px]">Tanggal Kerja</div>
                          <div
                            className="text-xs sm:text-sm font-semibold font-mono-metric mt-0.5"
                            style={{ color: 'var(--text)' }}
                          >
                            {formatWorkDateLabel(modalJob.workDate)}
                          </div>
                        </div>
                        <div
                          className="p-3 rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--bg-soft)',
                            borderColor: 'var(--border)'
                          }}
                        >
                          <div className="text-[10px]">Jadwal Shift</div>
                          <div
                            className="text-xs sm:text-sm font-semibold font-mono-metric mt-0.5"
                            style={{ color: 'var(--text)' }}
                          >
                            {modalJob.workTime}
                          </div>
                        </div>
                        <div
                          className="p-3 rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--bg-soft)',
                            borderColor: 'var(--border)'
                          }}
                        >
                          <div className="text-[10px]">Kuota &amp; Pelamar</div>
                          <div
                            className="text-xs sm:text-sm font-semibold font-mono-metric mt-0.5"
                            style={{ color: 'var(--text)' }}
                          >
                            {modalJob.applicantsCount} / {modalJob.quota} Kuota
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs leading-relaxed mb-5">
                        <p>
                          <strong style={{ color: 'var(--text)' }}>
                            Deskripsi Tugas:
                          </strong>{' '}
                          {modalJob.description}
                        </p>
                        <p>
                          <strong style={{ color: 'var(--text)' }}>
                            Perlengkapan / Dresscode Wajib:
                          </strong>{' '}
                          {modalJob.dresscode}
                        </p>
                        <p>
                          <strong style={{ color: 'var(--text)' }}>
                            Kontak Penanggung Jawab (PIC):
                          </strong>{' '}
                          {modalJob.picName} ({modalJob.picPhone})
                        </p>
                      </div>

                      {/* US-10: Unggah Dokumen Persyaratan Lamaran */}
                      {!alreadyAppliedModal && (
                        <div
                          className="p-4 rounded-2xl border mb-4 space-y-3"
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.78)',
                            borderColor: 'var(--border-subtle)'
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4
                                className="text-xs sm:text-sm font-bold"
                                style={{ color: 'var(--text)' }}
                              >
                                Unggah Dokumen Persyaratan Lamaran
                              </h4>
                              <p className="text-[11px]">
                                Format didukung: PDF, JPG, PNG, DOC, DOCX &bull; Maksimal 5 MB per berkas. Berkas otomatis terhubung ke dashboard HRD.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={handleQuickFillVerifiedDocs}
                              className="btn-pill-secondary px-3 py-1.5 text-[11px] inline-flex items-center gap-1"
                            >
                              <FileText className="w-3 h-3 text-accent-primary" />
                              <span>Gunakan Berkas Tersimpan</span>
                            </button>
                          </div>

                          {applyUploadError && (
                            <div
                              role="alert"
                              className="p-3 rounded-xl border border-red-400 bg-red-50 text-red-800 text-xs font-semibold flex items-center gap-2"
                            >
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>{applyUploadError}</span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {[
                              {
                                key: 'CV',
                                label: 'CV / Riwayat Hidup *',
                                inputId: 'applyUploadCv'
                              },
                              {
                                key: 'KTP',
                                label: 'Foto / Scan KTP *',
                                inputId: 'applyUploadKtp'
                              },
                              {
                                key: 'Surat Pendukung',
                                label: 'Surat Pendukung (Opsional)',
                                inputId: 'applyUploadSk'
                              }
                            ].map((slot) => {
                              const currentDoc = applyUploadDocs[slot.key];
                              return (
                                <div
                                  key={slot.key}
                                  className="p-3 rounded-xl border flex flex-col justify-between gap-2"
                                  style={{
                                    backgroundColor: 'var(--bg-soft)',
                                    borderColor: currentDoc
                                      ? '#16A34A'
                                      : 'var(--border)'
                                  }}
                                >
                                  <div>
                                    <div
                                      className="text-[11px] font-bold"
                                      style={{ color: 'var(--text)' }}
                                    >
                                      {slot.label}
                                    </div>
                                    {currentDoc ? (
                                      <div className="mt-1">
                                        <div className="text-[11px] font-semibold text-emerald-700 truncate">
                                          {currentDoc.fileName}
                                        </div>
                                        <div className="text-[10px] font-mono-metric text-[#526382]">
                                          {formatFileSize(currentDoc.fileSize)} &bull; Siap Unggah
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="text-[10px] text-[#526382] mt-1">
                                        Belum ada file dipilih
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-1.5">
                                    <input
                                      id={slot.inputId}
                                      type="file"
                                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                      aria-invalid="false"
                                      onChange={(e) =>
                                        handleSelectApplyFile(slot.key, e)
                                      }
                                      className="visually-hidden"
                                    />
                                    <label
                                      htmlFor={slot.inputId}
                                      className="btn-pill-secondary px-2.5 py-1.5 text-[11px] cursor-pointer inline-flex items-center gap-1 flex-1 justify-center"
                                    >
                                      <Upload className="w-3 h-3 text-accent-primary" />
                                      <span>
                                        {currentDoc ? 'Ganti File' : 'Pilih File'}
                                      </span>
                                    </label>
                                    {currentDoc && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setApplyUploadDocs((prev) => ({
                                            ...prev,
                                            [slot.key]: null
                                          }))
                                        }
                                        className="p-1.5 rounded-lg bg-white/80 hover:bg-red-50 text-red-600 border border-red-200"
                                        aria-label={`Hapus berkas ${slot.key}`}
                                      >
                                        <X className="w-3 h-3" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div
                        className="pt-4 border-t flex flex-wrap items-center justify-end gap-2.5"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => setJobDetailModalId(null)}
                          className="btn-pill-secondary px-4 py-2.5 text-xs"
                        >
                          Tutup
                        </button>
                        {alreadyAppliedModal ? (
                          <button
                            type="button"
                            onClick={() => {
                              setJobDetailModalId(null);
                              setWorkerSubTab('applications');
                            }}
                            className="btn-pill-primary px-5 py-2.5 text-xs"
                          >
                            Sudah Dilamar &bull; Pantau Status &rarr;
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              const ok = handleApplyToJob(modalJob);
                              if (ok) setJobDetailModalId(null);
                            }}
                            className="btn-pill-primary px-6 py-2.5 text-xs inline-flex items-center gap-1.5"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Unggah Berkas &amp; Lamar Sekarang</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Worker Sub-Tab: Real-Time Application Tracking, Attached Docs & H+2 Payout Status (US-15, US-16, US-19) */
            <div className="harian-surface-card p-6 sm:p-8">
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <h3 className="heading-tight text-xl">
                    Pelacakan Status Lamaran &amp; Pencairan Gaji H+2
                  </h3>
                  <p className="text-xs sm:text-sm">
                    Berkas persyaratan terhubung ke HRD. Setelah pekerjaan ditandai Selesai, gaji bersih 90% diproses otomatis maks. H+2 ke rekening Anda.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openProfileEditor(2)}
                    className="text-xs font-semibold px-3.5 py-1.5 rounded-full border inline-flex items-center gap-1.5 transition hover:opacity-90"
                    style={{
                      backgroundColor: isValidFormattedBankAccount(
                        workerProfile.bankAccount
                      )
                        ? 'rgba(220, 252, 231, 0.92)'
                        : 'rgba(254, 226, 226, 0.92)',
                      borderColor: isValidFormattedBankAccount(
                        workerProfile.bankAccount
                      )
                        ? '#86EFAC'
                        : '#FCA5A5',
                      color: isValidFormattedBankAccount(
                        workerProfile.bankAccount
                      )
                        ? '#15803D'
                        : '#B91C1C'
                    }}
                  >
                    <Wallet className="w-3.5 h-3.5" />
                    <span>
                      {isValidFormattedBankAccount(workerProfile.bankAccount)
                        ? `Rekening: ${workerProfile.bankAccount}`
                        : 'Rekening Belum Valid • Perbarui'}
                    </span>
                  </button>
                  <span
                    className="text-xs font-mono-metric font-semibold px-3.5 py-1.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)'
                    }}
                  >
                    Total Lamaran: {myApplications.length}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {myApplications.map((app) => {
                  const grossRate = Number(app.payoutGrossAmount || app.rate || 0);
                  const serviceFee =
                    app.payoutFeeAmount ?? Math.round(grossRate * 0.1);
                  const netSalary =
                    app.payoutNetAmount ?? grossRate - serviceFee;
                  const isPaidOut = app.status === 'Gaji Cair H+2';
                  const isPayoutFailed = app.status === 'Gagal/Pending';
                  const isAccepted = app.status === 'Diterima';
                  const isRejected = app.status === 'Ditolak';
                  const isCancelled = app.status === 'Dibatalkan';

                  return (
                    <div
                      key={app.id}
                      className="p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: isPayoutFailed
                          ? '#FCA5A5'
                          : isPaidOut
                          ? '#86EFAC'
                          : 'var(--border)'
                      }}
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="text-xs font-semibold px-3 py-0.5 rounded-full"
                            style={{
                              backgroundColor: isPaidOut || isAccepted
                                ? 'rgba(220, 252, 231, 0.95)'
                                : isPayoutFailed || isRejected
                                ? 'rgba(254, 226, 226, 0.95)'
                                : isCancelled
                                ? '#E2E8F0'
                                : 'var(--primary-light)',
                              color: isPaidOut || isAccepted
                                ? '#15803D'
                                : isPayoutFailed || isRejected
                                ? '#B91C1C'
                                : isCancelled
                                ? '#475569'
                                : 'var(--primary)'
                            }}
                          >
                            Status: {app.status}
                          </span>
                          <span className="text-xs">{app.appliedAt}</span>
                        </div>
                        <h4 className="text-base font-semibold">
                          {app.jobTitle}
                        </h4>
                        <div className="text-xs">
                          {app.company} &bull; Upah Harian:{' '}
                          <span className="font-mono-metric">
                            {formatRupiah(grossRate)}
                          </span>{' '}
                          &bull; Service Fee 10%:{' '}
                          <span className="font-mono-metric text-[#526382]">
                            -{formatRupiah(serviceFee)}
                          </span>{' '}
                          &bull; Bersih (90%):{' '}
                          <strong className="font-mono-metric text-accent-primary">
                            {formatRupiah(netSalary)}
                          </strong>
                        </div>

                        {isPaidOut && (
                          <div className="mt-2 p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                            <div className="font-bold text-emerald-800 inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>
                                Pekerjaan Selesai &bull; Transfer Otomatis Diproses Maksimal H+2
                              </span>
                            </div>
                            <div className="text-[11px] leading-relaxed">
                              Rekening Tujuan:{' '}
                              <strong className="font-mono-metric">
                                {app.payoutBankAccount || workerProfile.bankAccount}
                              </strong>{' '}
                              &bull; Diproses:{' '}
                              <strong>{app.payoutReleasedAt || 'Baru saja'}</strong>
                              {app.payoutEstimatedDate && (
                                <>
                                  {' '}
                                  &bull; Estimasi Tiba Maks.:{' '}
                                  <strong>{app.payoutEstimatedDate}</strong>
                                </>
                              )}
                            </div>
                          </div>
                        )}

                        {isPayoutFailed && (
                          <div
                            role="alert"
                            className="mt-2 p-3.5 rounded-xl bg-red-50/95 border border-red-300 text-xs text-red-900 space-y-2"
                          >
                            <div className="font-bold text-red-800 inline-flex items-center gap-1.5">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>
                                Transfer Gaji Gagal/Pending &mdash; Pembaruan Rekening Diperlukan
                              </span>
                            </div>
                            <p className="text-[11px] leading-relaxed">
                              {app.payoutFailureReason ||
                                'Rekening bank tujuan tidak valid atau gagal diproses. Mohon perbarui nomor rekening Anda di profil.'}
                            </p>
                            <button
                              type="button"
                              onClick={() => openProfileEditor(2)}
                              className="btn-pill-primary px-3.5 py-1.5 text-[11px] inline-flex items-center gap-1"
                            >
                              <Wallet className="w-3.5 h-3.5" />
                              <span>Perbarui Rekening Bank &rarr;</span>
                            </button>
                          </div>
                        )}

                        {Array.isArray(app.documents) &&
                          app.documents.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[11px] font-semibold text-[#526382]">
                                Berkas Terkirim:
                              </span>
                              {app.documents.map((doc) => (
                                <button
                                  key={doc.id}
                                  type="button"
                                  onClick={() =>
                                    setPreviewDocModal({
                                      doc,
                                      ownerName: workerProfile.fullName
                                    })
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-white/85 hover:bg-white border border-[#CBDDFC] text-[11px] font-semibold text-[#1D6FE8] inline-flex items-center gap-1 transition"
                                >
                                  <FileText className="w-3 h-3" />
                                  <span>
                                    {doc.docType}: {doc.fileName}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {app.status === 'Pending' ? (
                          <button
                            type="button"
                            onClick={() => setConfirmCancelAppModal(app)}
                            className="btn-pill-secondary px-4 py-2 text-xs"
                          >
                            Batalkan Lamaran
                          </button>
                        ) : isPaidOut ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-emerald-300 bg-emerald-50 text-emerald-800">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Gaji Cair Maks. H+2</span>
                          </span>
                        ) : isPayoutFailed ? (
                          <button
                            type="button"
                            onClick={() => openProfileEditor(2)}
                            className="btn-pill-secondary px-4 py-2 text-xs text-red-700 border-red-300"
                          >
                            Perbarui Rekening
                          </button>
                        ) : (
                          <span
                            className="text-xs font-semibold px-4 py-2 rounded-full border bg-white"
                            style={{
                              borderColor: 'var(--border)',
                              color: 'var(--primary)'
                            }}
                          >
                            {app.status === 'Diterima'
                              ? 'Diterima HRD • Menunggu Pekerjaan Selesai'
                              : app.status === 'Dibatalkan'
                              ? 'Dibatalkan'
                              : 'Keputusan Terkunci'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  // ============================================================================
  // 13. RENDER VIEW 5: PORTAL PERUSAHAAN / HRD (US-07, US-08, US-12, US-13, US-14, US-17, US-18, US-19, US-21)
  // ============================================================================
  const renderHrdPortalView = () => {
    const totalEscrowHeld = hrdJobs
      .filter((j) => j.escrowStage === 'HELD')
      .reduce((acc, j) => acc + Number(j.escrowHeld || 0), 0);
    const totalPaidOutGross = hrdJobs.reduce(
      (acc, j) => acc + Number(j.escrowDisbursed || 0),
      0
    );
    const totalServiceFeeCollected = Math.round(totalPaidOutGross * 0.1);
    const totalPaidOutNet = totalPaidOutGross - totalServiceFeeCollected;
    const totalPaidOutWorkers = hrdCandidates.filter(
      (c) => c.status === 'Gaji Cair H+2'
    ).length;
    const unpaidJobs = hrdJobs.filter(
      (j) =>
        j.status !== 'CLOSED' &&
        j.status !== 'COMPLETED' &&
        (j.escrowStage === 'UNPAID' || j.escrowStage === 'FAILED')
    );
    const totalUnpaidBills = unpaidJobs.reduce(
      (acc, j) => acc + Number(j.rate || 0) * Number(j.quota || 0),
      0
    );

    return (
      <section
        className="min-h-screen pt-24 pb-20 px-4 sm:px-8 view-transition-enter"
        style={{ backgroundColor: 'var(--bg-soft)' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar HRD */}
          <aside className="lg:col-span-3 harian-surface-card p-6 self-start flex flex-col justify-between min-h-[560px]">
            <div className="space-y-5">
              <div
                className="pb-4 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="text-xs font-bold text-accent-primary">
                  PORTAL INSTANSI &amp; HRD
                </div>
                <div
                  className="text-lg font-semibold mt-0.5"
                  style={{ color: 'var(--text)' }}
                >
                  {hrdProfile.companyName}
                </div>
                <div className="text-[11px] text-[#526382] mt-0.5">
                  {hrdProfile.industry} &bull; {hrdProfile.picContact}
                </div>
                <div className="text-xs mt-3">Saldo HarianPay Korporat:</div>
                <div className="text-lg font-bold font-mono-metric text-accent-primary">
                  {formatRupiah(hrdWalletBalance)}
                </div>
                <button
                  type="button"
                  onClick={() => openPaymentGatewayModal('TOPUP', 2500000)}
                  className="mt-2 text-xs font-semibold text-accent-primary hover:underline inline-flex items-center gap-1"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>+ Top-Up via Payment Gateway</span>
                </button>
              </div>

              <div className="space-y-2">
                {[
                  {
                    id: 'jobs',
                    label: 'Kelola Lowongan',
                    badge: hrdJobs.length
                  },
                  {
                    id: 'applicants',
                    label: 'Kelola Pelamar',
                    badge: hrdCandidates.length
                  },
                  {
                    id: 'mfep',
                    label: 'Seleksi Kandidat MFEP',
                    badge: 'Otomatis'
                  },
                  {
                    id: 'escrow',
                    label: 'Tagihan Pembayaran',
                    badge:
                      unpaidJobs.length > 0
                        ? `${unpaidJobs.length} Tagihan`
                        : 'HarianPay'
                  }
                ].map((tab) => {
                  const active =
                    tab.id === 'escrow'
                      ? hrdSubTab === 'escrow' || hrdSubTab === 'receipts'
                      : hrdSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHrdSubTab(tab.id)}
                      aria-expanded={
                        tab.id === 'escrow' ? active : undefined
                      }
                      className="w-full text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-between"
                      style={{
                        backgroundColor: active
                          ? 'var(--primary)'
                          : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--text)'
                      }}
                    >
                      <span>{tab.label}</span>
                      <span
                        className="text-[11px] font-mono-metric px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: active
                            ? 'rgba(255,255,255,0.2)'
                            : 'var(--primary-light)',
                          color: active ? '#FFFFFF' : 'var(--primary)'
                        }}
                      >
                        {tab.badge}
                      </span>
                    </button>
                  );
                })}
                {(hrdSubTab === 'escrow' || hrdSubTab === 'receipts') && (
                  <div className="ml-4 pl-3 border-l border-[#CBDDFC]">
                    <button
                      type="button"
                      onClick={() => setHrdSubTab('receipts')}
                      aria-current={
                        hrdSubTab === 'receipts' ? 'page' : undefined
                      }
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition"
                      style={{
                        backgroundColor:
                          hrdSubTab === 'receipts'
                            ? 'var(--primary-light)'
                            : 'transparent',
                        color:
                          hrdSubTab === 'receipts'
                            ? 'var(--primary)'
                            : 'var(--text)'
                      }}
                    >
                      Nota
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div
              className="pt-6 border-t space-y-2.5"
              style={{ borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => {
                  setCreateJobError('');
                  setShowCreateJobModal(true);
                }}
                className="btn-pill-primary w-full py-3 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Pasang Lowongan Baru</span>
              </button>
              <button
                type="button"
                onClick={() => openProfileEditor()}
                className="btn-pill-secondary w-full py-2.5 text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Pencil className="w-3.5 h-3.5 text-accent-primary" />
                <span>Perbarui Profil Instansi</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="btn-pill-secondary w-full py-2.5 text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4 text-accent-primary" />
                <span>Unduh Laporan Rekrutmen (CSV)</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetDemo(true)}
                className="btn-pill-secondary w-full py-2 text-xs inline-flex items-center justify-center gap-1.5 text-[#526382]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Data Akun Demo</span>
              </button>
            </div>
          </aside>

          {/* Right Main HRD Content */}
          <div className="lg:col-span-9">
            {myHrdNotifications.length > 0 && (
              <section
                aria-label="Notifikasi lamaran baru"
                className="space-y-2.5 mb-5"
              >
                {myHrdNotifications.slice(0, 2).map((notif) => (
                  <article
                    key={notif.id}
                    role="status"
                    className="harian-surface-card p-4 border-l-4 border-[#1D6FE8] flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold text-[#1D6FE8]">
                          Lamaran Masuk Baru
                        </span>
                        <span className="text-[11px] text-[#526382]">
                          {notif.createdAt}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed">{notif.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHrdNotifications((prev) =>
                          prev.filter((item) => item.id !== notif.id)
                        )
                      }
                      className="btn-pill-secondary px-3 py-1 text-[11px] shrink-0"
                    >
                      Tandai Dibaca
                    </button>
                  </article>
                ))}
              </section>
            )}

            {/* TAB 1: KELOLA LOWONGAN (US-08: Create, Edit, Close/Reopen, Delete) */}
            {hrdSubTab === 'jobs' && (
              <div className="harian-surface-card p-6 sm:p-8">
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <h2 className="heading-tight text-2xl">
                      Kelola Lowongan Pekerjaan
                    </h2>
                    <p className="text-xs sm:text-sm">
                      Edit detail lowongan, tutup rekrutmen, atau hapus lowongan. Lowongan yang ditutup/dihapus otomatis tidak muncul di pencarian aktif pelamar.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCreateJobError('');
                      setShowCreateJobModal(true);
                    }}
                    className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm self-start sm:self-auto"
                  >
                    + Pasang Lowongan Baru
                  </button>
                </div>

                {/* Status Filter Pills */}
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  {[
                    { id: 'ALL', label: `Semua (${hrdJobs.length})` },
                    {
                      id: 'OPEN',
                      label: `Aktif (${
                        hrdJobs.filter((j) => (j.status || 'OPEN') === 'OPEN').length
                      })`
                    },
                    {
                      id: 'COMPLETED',
                      label: `Selesai H+2 (${
                        hrdJobs.filter((j) => j.status === 'COMPLETED').length
                      })`
                    },
                    {
                      id: 'CLOSED',
                      label: `Ditutup (${
                        hrdJobs.filter((j) => j.status === 'CLOSED').length
                      })`
                    }
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setHrdJobStatusFilter(pill.id)}
                      className={
                        hrdJobStatusFilter === pill.id
                          ? 'btn-pill-primary px-3.5 py-1.5 text-xs'
                          : 'btn-pill-secondary px-3.5 py-1.5 text-xs'
                      }
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-3.5">
                  {hrdFilteredJobs.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-[#CBDDFC]">
                      <p className="text-xs sm:text-sm font-semibold">
                        Tidak ada lowongan pada kategori status ini.
                      </p>
                    </div>
                  ) : (
                    hrdFilteredJobs.map((job) => {
                      const isClosed = job.status === 'CLOSED';
                      const isCompleted =
                        job.status === 'COMPLETED' ||
                        job.escrowStage === 'PAID_H2';
                      const isUnpaid = job.escrowStage === 'UNPAID';
                      const isFailed = job.escrowStage === 'FAILED';

                      return (
                        <div
                          key={job.id}
                          className="p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                          style={{
                            backgroundColor: isClosed
                              ? 'rgba(241, 245, 249, 0.85)'
                              : 'var(--bg-soft)',
                            borderColor: 'var(--border)'
                          }}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className="text-xs font-semibold px-3 py-0.5 rounded-full"
                                style={{
                                  backgroundColor:
                                    isClosed || isFailed
                                      ? 'rgba(254, 226, 226, 0.9)'
                                      : isCompleted
                                      ? 'rgba(220, 252, 231, 0.95)'
                                      : isUnpaid
                                      ? 'rgba(254, 243, 199, 0.95)'
                                      : 'var(--primary-light)',
                                  color:
                                    isClosed || isFailed
                                      ? '#B91C1C'
                                      : isCompleted
                                      ? '#15803D'
                                      : isUnpaid
                                      ? '#B45309'
                                      : 'var(--primary)'
                                }}
                              >
                                {isClosed
                                  ? 'DITUTUP • DISEMBUNYIKAN DARI PELAMAR'
                                  : isCompleted
                                  ? 'SELESAI • GAJI CAIR H+2'
                                  : isFailed
                                  ? 'AKTIF • PEMBAYARAN BATAL/GAGAL'
                                  : isUnpaid
                                  ? 'AKTIF • MENUNGGU PEMBAYARAN'
                                  : 'AKTIF • PEMBAYARAN LUNAS'}
                              </span>
                              <span className="text-xs font-mono-metric">
                                Tagihan: {formatRupiah(Number(job.rate) * Number(job.quota))}
                              </span>
                            </div>
                            <h4 className="text-base font-semibold">
                              {job.title}
                            </h4>
                            <div className="text-xs mt-0.5">
                              {job.company} &bull; {job.location} &bull;{' '}
                              <strong className="font-mono-metric text-accent-primary">
                                {formatRupiah(job.rate)}/hari
                              </strong>{' '}
                              &bull; {formatWorkDateLabel(job.workDate)} ({job.workTime}) &bull; {job.applicantsCount}{' '}
                              Pelamar ({job.quota} Kuota)
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleOpenEditJob(job)}
                              className="btn-pill-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3.5 h-3.5 text-accent-primary" />
                              <span>Edit</span>
                            </button>

                            {isCompleted ? (
                              <button
                                type="button"
                                onClick={() => setHrdSubTab('escrow')}
                                className="btn-pill-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1 text-emerald-700"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Lihat Pencairan</span>
                              </button>
                            ) : isClosed ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmJobActionModal({
                                    mode: 'reopen',
                                    job
                                  })
                                }
                                className="btn-pill-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1 text-emerald-700"
                              >
                                <Unlock className="w-3.5 h-3.5" />
                                <span>Buka Kembali</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmJobActionModal({
                                    mode: 'close',
                                    job
                                  })
                                }
                                className="btn-pill-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1 text-amber-700"
                              >
                                <Lock className="w-3.5 h-3.5" />
                                <span>Tutup</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                setConfirmJobActionModal({
                                  mode: 'delete',
                                  job
                                })
                              }
                              className="btn-pill-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1 text-red-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Hapus</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setApplicantRoleFilter(job.title);
                                setHrdSubTab('applicants');
                              }}
                              className="btn-pill-primary px-3.5 py-2 text-xs"
                            >
                              Pelamar
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: KELOLA PELAMAR (US-12: Full CRUD + Document Links & Viewer) */}
            {hrdSubTab === 'applicants' && (
              <div className="harian-surface-card p-6 sm:p-8">
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <span className="text-xs font-semibold text-accent-primary">
                      Manajemen Kandidat &amp; Pemeriksaan Berkas Persyaratan
                    </span>
                    <h2 className="heading-tight text-2xl">Kelola Pelamar</h2>
                    <p className="text-xs sm:text-sm">
                      Lihat, tambah, ubah, dan hapus data pelamar beserta tautan berkas CV, KTP, dan Surat Pendukung secara konsisten.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenCreateApplicant}
                    className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Pelamar</span>
                  </button>
                </div>

                {/* Search & Filter Bar */}
                <search className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  <div>
                    <label
                      htmlFor="searchApplicantInput"
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Cari Nama / Kontak / Domisili
                    </label>
                    <input
                      id="searchApplicantInput"
                      type="search"
                      aria-invalid="false"
                      placeholder="Ketik nama atau nomor WA..."
                      value={applicantSearchQuery}
                      onChange={(e) => setApplicantSearchQuery(e.target.value)}
                      className="frosted-input w-full px-3.5 py-2 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="filterApplicantRole"
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Filter Posisi Lowongan
                    </label>
                    <select
                      id="filterApplicantRole"
                      aria-invalid="false"
                      value={applicantRoleFilter}
                      onChange={(e) => setApplicantRoleFilter(e.target.value)}
                      className="frosted-input w-full px-3.5 py-2 rounded-xl text-xs focus:outline-none"
                    >
                      <option value="ALL">Semua Posisi Lowongan</option>
                      {Array.from(
                        new Set([
                          ...hrdJobs.map((j) => j.title),
                          ...hrdCandidates.map((c) => c.roleTarget)
                        ])
                      ).map((roleTitle) => (
                        <option key={roleTitle} value={roleTitle}>
                          {roleTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="filterApplicantStatus"
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Filter Status Kandidat
                    </label>
                    <select
                      id="filterApplicantStatus"
                      aria-invalid="false"
                      value={applicantStatusFilter}
                      onChange={(e) => setApplicantStatusFilter(e.target.value)}
                      className="frosted-input w-full px-3.5 py-2 rounded-xl text-xs focus:outline-none"
                    >
                      <option value="ALL">Semua Status</option>
                      <option value="Pending">Pending</option>
                      <option value="Diterima">Diterima</option>
                      <option value="Gaji Cair H+2">Gaji Cair H+2</option>
                      <option value="Gagal/Pending">Gagal/Pending</option>
                      <option value="Ditolak">Ditolak</option>
                    </select>
                  </div>
                </search>

                {/* Applicants CRUD List */}
                <div className="space-y-3.5">
                  {filteredApplicantsList.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-[#CBDDFC]">
                      <p className="text-xs sm:text-sm font-semibold mb-3">
                        Tidak ada data pelamar yang cocok dengan pencarian Anda.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setApplicantSearchQuery('');
                          setApplicantRoleFilter('ALL');
                          setApplicantStatusFilter('ALL');
                        }}
                        className="btn-pill-secondary px-4 py-2 text-xs"
                      >
                        Reset Pencarian
                      </button>
                    </div>
                  ) : (
                    filteredApplicantsList.map((cand) => {
                      const liveBankAccount =
                        cand.workerId === workerProfile.id
                          ? workerProfile.bankAccount || ''
                          : cand.bankAccount || '';
                      const isBankValid =
                        isValidFormattedBankAccount(liveBankAccount);
                      const candJob = jobs.find(
                        (j) => j.id === cand.jobId || j.title === cand.roleTarget
                      );
                      const canMarkFinished =
                        candJob &&
                        candJob.status !== 'CLOSED' &&
                        (candJob.escrowStage === 'HELD' ||
                          candJob.escrowStage === 'PAID_H2') &&
                        (cand.status === 'Diterima' ||
                          cand.status === 'Gagal/Pending');

                      return (
                      <div
                        key={cand.id}
                        className="p-5 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                        style={{
                          backgroundColor: 'var(--bg-soft)',
                          borderColor:
                            cand.status === 'Gagal/Pending'
                              ? '#FCA5A5'
                              : 'var(--border)'
                        }}
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-xs font-semibold px-3 py-0.5 rounded-full"
                              style={{
                                backgroundColor:
                                  cand.status === 'Diterima' ||
                                  cand.status === 'Gaji Cair H+2'
                                    ? 'rgba(220, 252, 231, 0.92)'
                                    : cand.status === 'Ditolak' ||
                                      cand.status === 'Gagal/Pending'
                                    ? 'rgba(254, 226, 226, 0.92)'
                                    : 'var(--primary-light)',
                                color:
                                  cand.status === 'Diterima' ||
                                  cand.status === 'Gaji Cair H+2'
                                    ? '#15803D'
                                    : cand.status === 'Ditolak' ||
                                      cand.status === 'Gagal/Pending'
                                    ? '#B91C1C'
                                    : 'var(--primary)'
                              }}
                            >
                              {cand.status}
                            </span>
                            <span className="text-xs font-mono-metric font-semibold text-accent-primary">
                              Skor MFEP: {cand.mfepScore}/100
                            </span>
                            <span className="text-[11px] text-[#526382]">
                              {cand.appliedAt || 'Terdaftar'}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-semibold">
                              {cand.name}
                            </h4>
                            <WorkerIntegrityRating
                              workerId={cand.workerId}
                              ratings={workerRatings}
                            />
                          </div>

                          <div className="text-xs text-[#334463]">
                            Posisi: <strong>{cand.roleTarget}</strong> &bull;{' '}
                            {cand.phone} &bull; {cand.city}
                          </div>

                          <div className="text-[11px] flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[#526382]">
                              Rekening Gaji:
                            </span>
                            <span
                              className={`font-mono-metric font-semibold ${
                                isBankValid ? 'text-emerald-700' : 'text-red-700'
                              }`}
                            >
                              {isBankValid
                                ? liveBankAccount
                                : 'Belum valid / Belum diisi'}
                            </span>
                          </div>

                          {/* Clickable Requirement Document Links */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="text-[11px] font-semibold text-[#526382]">
                              Tautan Berkas ({(cand.documents || []).length}):
                            </span>
                            {Array.isArray(cand.documents) &&
                            cand.documents.length > 0 ? (
                              cand.documents.map((doc) => (
                                <button
                                  key={doc.id}
                                  type="button"
                                  onClick={() =>
                                    setPreviewDocModal({
                                      doc,
                                      ownerName: cand.name
                                    })
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-[#CBDDFC] text-[11px] font-semibold text-[#1D6FE8] inline-flex items-center gap-1 transition"
                                >
                                  <FileText className="w-3 h-3" />
                                  <span>
                                    {doc.docType}: {doc.fileName}
                                  </span>
                                </button>
                              ))
                            ) : (
                              <span className="text-[11px] italic text-[#526382]">
                                Belum ada berkas terlampir
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {canMarkFinished && (
                            <button
                              type="button"
                              onClick={() =>
                                handleReleaseWorkerEscrowH2(
                                  cand.id,
                                  candJob,
                                  false
                                )
                              }
                              className="btn-pill-primary px-3.5 py-2 text-xs inline-flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>
                                {cand.status === 'Gagal/Pending'
                                  ? 'Ulangi Transfer H+2'
                                  : 'Tandai Selesai (H+2)'}
                              </span>
                            </button>
                          )}
                          {/* US-23: rate worker after job is marked Selesai */}
                          {cand.status === 'Gaji Cair H+2' &&
                            candJob &&
                            (cand.hrdRating ? (
                              <span
                                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
                                title={
                                  cand.hrdRating.comment
                                    ? `Ulasan: ${cand.hrdRating.comment}`
                                    : undefined
                                }
                              >
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                                <span>
                                  Dinilai {cand.hrdRating.average.toFixed(1)}/5
                                </span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setRateWorkerModal({
                                    candidate: cand,
                                    job: candJob,
                                    scores: {},
                                    comment: '',
                                    error: ''
                                  })
                                }
                                className="btn-pill-primary px-3.5 py-2 text-xs inline-flex items-center gap-1"
                              >
                                <Star className="w-3.5 h-3.5" />
                                <span>Beri Rating</span>
                              </button>
                            ))}
                          <button
                            type="button"
                            onClick={() => handleOpenEditApplicant(cand)}
                            className="btn-pill-secondary px-3 py-2 text-xs inline-flex items-center gap-1"
                          >
                            <Pencil className="w-3.5 h-3.5 text-accent-primary" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteApplicant(cand)}
                            className="btn-pill-secondary px-3 py-2 text-xs inline-flex items-center gap-1 text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SELEKSI KANDIDAT MFEP (US-13, US-14, US-21) */}
            {hrdSubTab === 'mfep' && (
              <div className="harian-surface-card p-6 sm:p-8">
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <span className="text-xs font-semibold text-accent-primary">
                      Multi-Factor Evaluation Process (MFEP)
                    </span>
                    <h2 className="heading-tight text-2xl">
                      Pemeringkatan Kandidat Otomatis
                    </h2>
                    <p className="text-xs sm:text-sm">
                      Sistem menilai berkas pelamar secara otomatis menggunakan metode MFEP dan mengurutkannya dari skor tertinggi.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="btn-pill-secondary px-4 py-2.5 text-xs inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-accent-primary" />
                    <span>Unduh Laporan CSV (Diterima)</span>
                  </button>
                </div>

                {/* Ranked Candidates List */}
                <div className="space-y-3.5">
                  {rankedCandidates.map((cand, idx) => (
                    <div
                      key={cand.id}
                      className="p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)'
                      }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className="text-xs font-mono-metric font-bold px-3 py-0.5 rounded-full"
                            style={{
                              backgroundColor: 'var(--primary-light)',
                              color: 'var(--primary)'
                            }}
                          >
                            Rank #{idx + 1} &bull; Skor MFEP: {cand.mfepScore}/100
                          </span>
                          <span
                            className="text-xs font-semibold"
                            style={{ color: 'var(--text)' }}
                          >
                            Status: {cand.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-semibold">
                            {cand.name}
                          </h4>
                          <WorkerIntegrityRating
                            workerId={cand.workerId}
                            ratings={workerRatings}
                          />
                        </div>
                        <div className="text-xs text-[#526382]">
                          Posisi: {cand.roleTarget} &bull; Berkas:{' '}
                          {(cand.documents || []).length} Dokumen
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setMfepDetailCandidate(cand)}
                          className="btn-pill-secondary px-4 py-2 text-xs"
                        >
                          Rincian MFEP
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCandidateDecision(cand.id, 'Diterima')
                          }
                          className="btn-pill-primary px-4 py-2 text-xs"
                        >
                          Terima
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCandidateDecision(cand.id, 'Ditolak')
                          }
                          className="btn-pill-secondary px-4 py-2 text-xs"
                        >
                          Tolak
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: TAGIHAN PEMBAYARAN, VERIFIKASI GATEWAY & TRANSFER GAJI H+2 (US-17, US-18, US-19) */}
            {(hrdSubTab === 'escrow' || hrdSubTab === 'receipts') && (
              <div className="space-y-6">
                {hrdSubTab === 'escrow' && (
                  <>
                <div className="harian-surface-card p-6 sm:p-8">
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div>
                      <span className="text-xs font-semibold text-accent-primary">
                        Payment Gateway Escrow &amp; Transfer Gaji Otomatis H+2 (US-17, US-18, US-19)
                      </span>
                      <h2 className="heading-tight text-2xl">
                        Tagihan Pembayaran &amp; Pencairan Gaji Pekerja
                      </h2>
                      <p className="text-xs sm:text-sm">
                        Bayar tagihan lowongan melalui HarianPay, lalu buka daftar pekerja per lowongan untuk menandai pekerjaan <strong>Selesai</strong> dan memproses transfer otomatis maks. H+2 (potongan service fee 10%).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPaymentGatewayModal('TOPUP', 2500000)}
                      className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 self-start sm:self-auto"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>+ Top-Up via Gateway</span>
                    </button>
                  </div>

                  {/* Summary Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-2">
                    <div
                      className="p-4 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)'
                      }}
                    >
                      <div className="text-xs">Saldo Korporat Tersedia</div>
                      <div className="text-lg sm:text-xl font-bold font-mono-metric text-accent-primary mt-1">
                        {formatRupiah(hrdWalletBalance)}
                      </div>
                      <div className="text-[11px] text-[#526382] mt-1">
                        Siap digunakan untuk lowongan baru
                      </div>
                    </div>

                    <div
                      className="p-4 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)'
                      }}
                    >
                      <div className="text-xs">Dana Ditahan di Escrow</div>
                      <div className="text-lg sm:text-xl font-bold font-mono-metric text-emerald-700 mt-1">
                        {formatRupiah(totalEscrowHeld)}
                      </div>
                      <div className="text-[11px] text-[#526382] mt-1">
                        Aman terverifikasi Payment Gateway
                      </div>
                    </div>

                    <div
                      className="p-4 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)'
                      }}
                    >
                      <div className="text-xs">Gaji Diproses H+2 (Net 90%)</div>
                      <div className="text-lg sm:text-xl font-bold font-mono-metric text-[#1D6FE8] mt-1">
                        {formatRupiah(totalPaidOutNet)}
                      </div>
                      <div className="text-[11px] text-[#526382] mt-1">
                        {totalPaidOutWorkers} pekerja selesai &bull; Fee 10%:{' '}
                        <span className="font-mono-metric">
                          {formatRupiah(totalServiceFeeCollected)}
                        </span>
                      </div>
                    </div>

                    <div
                      className="p-4 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--bg-soft)',
                        borderColor: 'var(--border)'
                      }}
                    >
                      <div className="text-xs">Tagihan Belum Lunas / Gagal</div>
                      <div
                        className="text-lg sm:text-xl font-bold font-mono-metric mt-1"
                        style={{
                          color: unpaidJobs.length > 0 ? '#B45309' : 'var(--text)'
                        }}
                      >
                        {formatRupiah(totalUnpaidBills)}
                      </div>
                      <div className="text-[11px] text-[#526382] mt-1">
                        {unpaidJobs.length} lowongan belum lunas
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="harian-surface-card p-6 sm:p-8">
                  {/* Job Billing, Payment Verification & Per-Worker H+2 Payout List (US-17, US-18, US-19) */}
                  <div className="mb-4">
                    <h3 className="text-sm font-bold">
                      Daftar Tagihan &amp; Pencairan Gaji H+2 per Lowongan
                    </h3>
                    <p className="text-xs text-[#526382]">
                      Untuk lowongan berstatus Lunas, klik <strong>Buka Daftar Pekerja</strong> untuk menandai pekerjaan selesai per pekerja dan memproses transfer otomatis H+2 (potongan service fee 10%).
                    </p>
                  </div>
                  <div className="space-y-4">
                    {hrdJobs.map((job) => {
                      const isClosedRefunded = job.status === 'CLOSED';
                      const isAllPaidOut =
                        job.escrowStage === 'PAID_H2' ||
                        job.status === 'COMPLETED';
                      const isPaid =
                        job.escrowStage === 'HELD' || isAllPaidOut;
                      const isFailed = job.escrowStage === 'FAILED';
                      const totalBill = Number(job.quota || 0) * Number(job.rate || 0);
                      const jobHiredWorkers = candidates.filter(
                        (c) =>
                          (c.jobId === job.id || c.roleTarget === job.title) &&
                          ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending'].includes(
                            c.status
                          )
                      );
                      const completedWorkersCount = jobHiredWorkers.filter(
                        (c) => c.status === 'Gaji Cair H+2'
                      ).length;
                      const failedWorkersCount = jobHiredWorkers.filter(
                        (c) => c.status === 'Gagal/Pending'
                      ).length;
                      const grossPerWorker = Number(job.rate || 0);
                      const feePerWorker = Math.round(grossPerWorker * 0.1);
                      const netPerWorker = grossPerWorker - feePerWorker;

                      return (
                        <div
                          key={job.id}
                          className="p-5 rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--bg-soft)',
                            borderColor: isFailed
                              ? '#FCA5A5'
                              : isAllPaidOut
                              ? '#86EFAC'
                              : 'var(--border)'
                          }}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1">
                                <span
                                  className="px-2.5 py-0.5 rounded-full text-[11px]"
                                  style={{
                                    backgroundColor: isClosedRefunded
                                      ? '#E2E8F0'
                                      : isAllPaidOut || isPaid
                                      ? 'rgba(220, 252, 231, 0.95)'
                                      : isFailed
                                      ? 'rgba(254, 226, 226, 0.95)'
                                      : 'rgba(254, 243, 199, 0.95)',
                                    color: isClosedRefunded
                                      ? '#475569'
                                      : isAllPaidOut || isPaid
                                      ? '#15803D'
                                      : isFailed
                                      ? '#B91C1C'
                                      : '#B45309'
                                  }}
                                >
                                  {isClosedRefunded
                                    ? 'Ditutup (Escrow Dikembalikan)'
                                    : isAllPaidOut
                                    ? 'Selesai • Seluruh Escrow Cair H+2'
                                    : isPaid
                                    ? 'Lunas • Dana Pekerjaan Aman di Escrow'
                                    : isFailed
                                    ? 'Batal/Gagal (Expired)'
                                    : 'Menunggu Pembayaran'}
                                </span>
                                {isPaid && (
                                  <span className="text-[11px] font-mono-metric text-[#526382]">
                                    Sisa Escrow: {formatRupiah(job.escrowHeld || 0)}{' '}
                                    &bull; Dicairkan:{' '}
                                    {formatRupiah(job.escrowDisbursed || 0)}
                                  </span>
                                )}
                              </div>
                              <h4 className="text-base font-semibold">
                                {job.title}
                              </h4>
                              <div className="text-xs font-mono-metric mt-1 text-[#334463]">
                                Kalkulasi Otomatis: {job.quota} Pekerja &times;{' '}
                                {formatRupiah(job.rate)} ={' '}
                                <strong className="text-accent-primary">
                                  {formatRupiah(totalBill)}
                                </strong>
                              </div>
                              {isFailed && (
                                <div className="text-[11px] font-semibold text-red-700 mt-1">
                                  Peringatan: Pembayaran sebelumnya gagal atau kedaluwarsa. Silakan ulangi proses pembayaran.
                                </div>
                              )}
                            </div>

                            <div className="shrink-0">
                              {isClosedRefunded ? (
                                <span className="inline-block text-xs font-semibold px-4 py-2 rounded-full bg-slate-200 text-slate-700">
                                  Ditutup (Refunded)
                                </span>
                              ) : isAllPaidOut ? (
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Selesai &bull; Gaji Cair H+2</span>
                                </span>
                              ) : isPaid ? (
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>
                                    Lunas &bull; {completedWorkersCount}/{jobHiredWorkers.length} Selesai
                                  </span>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openPaymentGatewayModal(
                                      'PAY_BILL',
                                      totalBill,
                                      null,
                                      job
                                    )
                                  }
                                  className="btn-pill-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5"
                                >
                                  <CreditCard className="w-3.5 h-3.5" />
                                  <span>
                                    {isFailed ? 'Bayar Ulang' : 'Bayar Tagihan'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Per-Worker Expandable Disclosure for US-19 ("bisa dibuka, ada tandai selesai per pekerja") */}
                          {isPaid && !isClosedRefunded && (
                            <details className="harian-worker-disclosure mt-4 pt-3.5 border-t border-[#DCE8FD]">
                              <summary className="px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-[#CBDDFC] text-xs font-semibold text-[#091326] transition">
                                <span className="inline-flex items-center gap-2 min-w-0">
                                  <ChevronDown
                                    className="disclosure-chevron w-4 h-4 text-accent-primary"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    Buka Daftar Pekerja ({jobHiredWorkers.length}) &bull; Tandai Selesai &amp; Transfer H+2
                                  </span>
                                </span>
                                <span className="inline-flex flex-wrap items-center gap-1.5 shrink-0">
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-metric bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    {completedWorkersCount} Cair H+2
                                  </span>
                                  {failedWorkersCount > 0 && (
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-metric bg-red-50 text-red-700 border border-red-200">
                                      {failedWorkersCount} Gagal/Pending
                                    </span>
                                  )}
                                </span>
                              </summary>

                              <div className="pt-3 space-y-2.5">
                                {jobHiredWorkers.length === 0 ? (
                                  <div className="p-4 rounded-xl bg-white/75 border border-dashed border-[#CBDDFC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#526382]">
                                    <span>
                                      Belum ada pekerja berstatus Diterima pada lowongan ini. Terima kandidat di tab Seleksi MFEP terlebih dahulu.
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setHrdSubTab('mfep')}
                                      className="btn-pill-secondary px-3 py-1.5 text-[11px]"
                                    >
                                      Buka Seleksi MFEP &rarr;
                                    </button>
                                  </div>
                                ) : (
                                  jobHiredWorkers.map((worker) => {
                                    const liveBank =
                                      worker.workerId === workerProfile.id
                                        ? workerProfile.bankAccount || ''
                                        : worker.bankAccount || '';
                                    const isBankValid =
                                      isValidFormattedBankAccount(liveBank);
                                    const isWorkerPaid =
                                      worker.status === 'Gaji Cair H+2';
                                    const isWorkerFailed =
                                      worker.status === 'Gagal/Pending';

                                    return (
                                      <div
                                        key={worker.id}
                                        className="p-3.5 rounded-xl bg-white/90 border flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                                        style={{
                                          borderColor: isWorkerFailed
                                            ? '#FCA5A5'
                                            : isWorkerPaid
                                            ? '#86EFAC'
                                            : '#DCE8FD'
                                        }}
                                      >
                                        <div className="space-y-1 flex-1 min-w-0">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs sm:text-sm font-bold text-[#091326]">
                                              {worker.name}
                                            </span>
                                            <span
                                              className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                              style={{
                                                backgroundColor: isWorkerPaid
                                                  ? 'rgba(220, 252, 231, 0.95)'
                                                  : isWorkerFailed
                                                  ? 'rgba(254, 226, 226, 0.95)'
                                                  : 'var(--primary-light)',
                                                color: isWorkerPaid
                                                  ? '#15803D'
                                                  : isWorkerFailed
                                                  ? '#B91C1C'
                                                  : 'var(--primary)'
                                              }}
                                            >
                                              {worker.status}
                                            </span>
                                          </div>

                                          <div className="text-[11px] text-[#334463] font-mono-metric">
                                            Upah: {formatRupiah(grossPerWorker)}{' '}
                                            &bull; Service Fee 10%: -
                                            {formatRupiah(feePerWorker)} &bull;{' '}
                                            <strong className="text-emerald-700">
                                              Transfer Bersih (90%):{' '}
                                              {formatRupiah(netPerWorker)}
                                            </strong>
                                          </div>

                                          <div className="text-[11px] flex flex-wrap items-center gap-1.5">
                                            <span className="text-[#526382] font-semibold">
                                              Rekening Tujuan:
                                            </span>
                                            {isBankValid ? (
                                              <span className="font-mono-metric font-semibold text-emerald-700">
                                                {liveBank}
                                              </span>
                                            ) : (
                                              <span className="font-semibold text-red-700 inline-flex items-center gap-1">
                                                <AlertCircle className="w-3 h-3" />
                                                <span>
                                                  Rekening kosong / tidak valid (akan Gagal/Pending)
                                                </span>
                                              </span>
                                            )}
                                          </div>

                                          {isWorkerPaid && (
                                            <div className="text-[11px] text-emerald-700 font-medium">
                                              Diproses {worker.payoutReleasedAt || 'baru saja'} &bull; Estimasi cair maks. H+2 ({worker.payoutEstimatedDate || getHPlus2DateLabel()})
                                            </div>
                                          )}

                                          {isWorkerFailed && (
                                            <div className="text-[11px] text-red-700 font-medium leading-snug">
                                              {worker.payoutFailureReason ||
                                                'Transfer gagal/pending. Mohon perbarui rekening pekerja lalu ulangi transfer.'}
                                            </div>
                                          )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                                          {isWorkerPaid ? (
                                            <>
                                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>Selesai &bull; Cair Maks. H+2</span>
                                              </span>
                                              {worker.hrdRating ? (
                                                <span
                                                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
                                                  title={
                                                    worker.hrdRating.comment
                                                      ? `Ulasan: ${worker.hrdRating.comment}`
                                                      : undefined
                                                  }
                                                >
                                                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                                                  <span>
                                                    Dinilai {worker.hrdRating.average.toFixed(1)}/5
                                                  </span>
                                                </span>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    setRateWorkerModal({
                                                      candidate: worker,
                                                      job,
                                                      scores: {},
                                                      comment: '',
                                                      error: ''
                                                    })
                                                  }
                                                  className="btn-pill-primary px-3.5 py-2 text-[11px] inline-flex items-center gap-1"
                                                >
                                                  <Star className="w-3.5 h-3.5" />
                                                  <span>Beri Rating</span>
                                                </button>
                                              )}
                                            </>
                                          ) : (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  handleReleaseWorkerEscrowH2(
                                                    worker.id,
                                                    job,
                                                    false
                                                  )
                                                }
                                                className="btn-pill-primary px-3.5 py-2 text-[11px] inline-flex items-center gap-1"
                                              >
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>
                                                  {isWorkerFailed
                                                    ? 'Ulangi Transfer H+2'
                                                    : 'Tandai Selesai & Transfer H+2'}
                                                </span>
                                              </button>
                                              {isBankValid && !isWorkerFailed && (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    handleReleaseWorkerEscrowH2(
                                                      worker.id,
                                                      job,
                                                      true
                                                    )
                                                  }
                                                  className="btn-pill-secondary px-2.5 py-2 text-[11px] text-amber-800"
                                                  title="Uji skenario transfer ditolak bank (Gagal/Pending)"
                                                >
                                                  Uji Gagal
                                                </button>
                                              )}
                                              {!isBankValid &&
                                                worker.workerId !==
                                                  workerProfile.id && (
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      handleOpenEditApplicant(
                                                        worker
                                                      )
                                                    }
                                                    className="btn-pill-secondary px-2.5 py-2 text-[11px]"
                                                  >
                                                    Isi Rekening
                                                  </button>
                                                )}
                                            </>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            </details>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                </div>
                  </>
                )}

                {hrdSubTab === 'receipts' && (
                  <div className="harian-surface-card p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DCE8FD]">
                    <div>
                      <h3 className="heading-tight text-lg">
                        Nota &amp; Riwayat Transaksi
                      </h3>
                      <p className="text-xs">
                        Nota tersedia untuk pembayaran, top-up, refund, dan transaksi lainnya.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
                    {myPaymentTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        style={{
                          backgroundColor: 'var(--bg-soft)',
                          borderColor: 'var(--border)'
                        }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono-metric font-bold text-accent-primary">
                              {tx.invoiceId}
                            </span>
                            <span>&bull;</span>
                            <span>{tx.createdAt}</span>
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                              style={{
                                backgroundColor:
                                  tx.type === 'PAYMENT_FAILED' ||
                                  tx.type === 'PAYOUT_FAILED'
                                    ? 'rgba(254, 226, 226, 0.95)'
                                    : tx.status === 'Lunas' ||
                                      tx.type === 'PAYOUT_H2'
                                    ? 'rgba(220, 252, 231, 0.95)'
                                    : 'var(--primary-light)',
                                color:
                                  tx.type === 'PAYMENT_FAILED' ||
                                  tx.type === 'PAYOUT_FAILED'
                                    ? '#B91C1C'
                                    : tx.status === 'Lunas' ||
                                      tx.type === 'PAYOUT_H2'
                                    ? '#15803D'
                                    : 'var(--primary)'
                              }}
                            >
                              {tx.status}
                            </span>
                          </div>
                          <div
                            className="text-sm font-semibold mt-0.5"
                            style={{ color: 'var(--text)' }}
                          >
                            {tx.title}
                          </div>
                          <div className="text-xs text-[#526382]">
                            Metode: {tx.method}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span
                            className="text-sm font-bold font-mono-metric"
                            style={{
                              color:
                                tx.type === 'TOP_UP' ||
                                tx.type === 'ESCROW_REFUND'
                                  ? '#15803D'
                                  : 'var(--text)'
                            }}
                          >
                            {tx.type === 'TOP_UP' || tx.type === 'ESCROW_REFUND'
                              ? '+'
                              : ''}
                            {formatRupiah(tx.amount)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setReceiptPreviewTx(tx)}
                            className="btn-pill-secondary px-3 py-1.5 text-xs inline-flex items-center gap-1"
                          >
                            <FileText className="w-3.5 h-3.5 text-accent-primary" />
                            <span>Nota</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  };

  const receiptIsRefund = receiptPreviewTx?.type === 'ESCROW_REFUND';
  const receiptIsPayout = receiptPreviewTx?.type === 'PAYOUT_H2';
  const receiptIsPayoutFailed = receiptPreviewTx?.type === 'PAYOUT_FAILED';
  const receiptIsFailed =
    receiptPreviewTx?.status === 'Batal/Gagal' || receiptIsPayoutFailed;
  const receiptHeading = receiptIsRefund
    ? 'Bukti Pengembalian Dana'
    : receiptIsPayout
    ? 'Bukti Transfer Gaji H+2'
    : receiptIsPayoutFailed
    ? 'Bukti Transfer Gaji Tertunda'
    : receiptIsFailed
    ? 'Bukti Transaksi'
    : 'Bukti Pembayaran';
  const receiptStatusLabel =
    receiptPreviewTx?.type === 'ESCROW_LOCK' &&
    receiptPreviewTx.status === 'Lunas'
      ? 'Lunas • Dana diamankan di escrow'
      : receiptIsPayout
      ? `Diproses Cair Maks. H+2${
          receiptPreviewTx?.lineItem?.estimatedArrival
            ? ` (${receiptPreviewTx.lineItem.estimatedArrival})`
            : ''
        }`
      : receiptPreviewTx?.status;
  const receiptStampLabel = receiptIsRefund
    ? 'Dikembalikan'
    : receiptIsPayout
    ? 'Cair H+2'
    : receiptIsPayoutFailed
    ? 'Gagal/Pending'
    : receiptIsFailed
    ? 'Gagal'
    : 'Lunas';
  const receiptAmountLabel = receiptIsRefund
    ? 'Jumlah dikembalikan'
    : receiptIsPayout
    ? 'Gaji bersih ditransfer (90%)'
    : receiptIsPayoutFailed
    ? 'Nilai transfer tertunda (90%)'
    : receiptIsFailed
    ? 'Nilai tagihan'
    : 'Jumlah dibayarkan';
  const receiptItemNote =
    receiptPreviewTx?.type === 'ESCROW_LOCK'
      ? 'Dana pekerjaan diamankan sementara di escrow HarianPay.'
      : receiptPreviewTx?.type === 'ESCROW_REFUND'
      ? 'Dana dikembalikan ke saldo korporat.'
      : receiptIsPayout
      ? `Potongan service fee platform 10% (${formatRupiah(
          receiptPreviewTx?.lineItem?.serviceFee || 0
        )}). Dana bersih 90% dikirim otomatis ke ${
          receiptPreviewTx?.lineItem?.bankAccount || receiptPreviewTx?.method
        }.`
      : receiptIsPayoutFailed
      ? receiptPreviewTx?.lineItem?.failureReason ||
        'Transfer gagal diproses karena rekening tidak valid atau kendala transfer.'
      : receiptPreviewTx?.type === 'PAYMENT_FAILED'
      ? 'Transaksi tidak berhasil diproses.'
      : 'Transaksi diproses melalui HarianPay.';
  const receiptItemDescription =
    receiptPreviewTx?.lineItem?.description || receiptPreviewTx?.title;
  const receiptItemQuantity = receiptPreviewTx?.lineItem?.quantity || 1;
  const receiptItemUnitPrice =
    receiptPreviewTx?.lineItem?.unitPrice ?? receiptPreviewTx?.amount ?? 0;
  const receiptItemDetail = receiptPreviewTx?.lineItem
    ? receiptIsPayout || receiptIsPayoutFailed
      ? `Upah harian kotor ${formatRupiah(
          receiptPreviewTx.lineItem.grossAmount || receiptItemUnitPrice
        )}. ${receiptItemNote}`
      : `${receiptItemQuantity} pekerja × ${formatRupiah(
          receiptItemUnitPrice
        )} per hari. ${receiptItemNote}`
    : receiptItemNote;
  const receiptTotals = receiptPreviewTx
    ? receiptIsPayout || receiptIsPayoutFailed
      ? [
          {
            label: 'Upah kotor harian (100%)',
            amount:
              receiptPreviewTx.lineItem?.grossAmount ?? receiptPreviewTx.amount
          },
          {
            label: 'Potongan Service Fee Harian (10%)',
            amount: -(receiptPreviewTx.lineItem?.serviceFee || 0),
            isDeduction: true
          },
          {
            label: receiptIsPayout
              ? 'Total ditransfer ke pekerja (90%)'
              : 'Nilai transfer tertunda (90%)',
            amount:
              receiptPreviewTx.lineItem?.netAmount ?? receiptPreviewTx.amount,
            total: true
          }
        ]
      : [
          {
            label: receiptIsRefund ? 'Jumlah transaksi' : 'Subtotal',
            amount: receiptPreviewTx.amount
          },
          ...(receiptIsFailed
            ? [
                { label: 'Jumlah dibayar', amount: 0 },
                {
                  label: 'Sisa tagihan',
                  amount: receiptPreviewTx.amount,
                  total: true
                }
              ]
            : [
                {
                  label: receiptIsRefund
                    ? 'Total dikembalikan'
                    : 'Total dibayar',
                  amount: receiptPreviewTx.amount,
                  total: true
                }
              ])
        ]
    : [];
  const receiptFooterNote = receiptIsRefund
    ? 'Bukti ini mencatat pengembalian dana ke saldo korporat.'
    : receiptIsPayout
    ? 'Dana gaji bersih (90% setelah potongan service fee 10%) diproses otomatis ke rekening pekerja maksimal H+2 setelah pekerjaan ditandai Selesai.'
    : receiptIsPayoutFailed
    ? 'Transfer gaji berstatus Gagal/Pending. Mohon pastikan nomor rekening pekerja valid lalu ulangi pencairan dari panel Tagihan Pembayaran.'
    : receiptIsFailed
    ? 'Transaksi ini tidak berhasil diproses. Tidak ada pembayaran yang diterima.'
    : receiptPreviewTx?.type === 'ESCROW_LOCK'
    ? 'Dana telah diamankan di escrow HarianPay. Bukti ini bukan konfirmasi pencairan upah ke rekening pekerja.'
    : 'Simpan bukti transaksi ini untuk arsip pembayaran HarianPay.';

  // ============================================================================
  // 14. MAIN COMPONENT RETURN & MODALS
  // ============================================================================
  return (
    <div className="navos-ambient-canvas min-h-screen relative">
      <GlobalLightThemeStyles />
      <NavosSilkWaveBackdrop />

      {/* INITIAL WEBSITE OPEN FROSTED REVEAL CURTAIN */}
      {showInitialBootSplash && (
        <div className="initial-boot-splash">
          <div className="initial-boot-logo-pill flex flex-col items-center gap-2">
            <HarianLogo size="md" />
            <span className="text-[11px] font-mono-metric font-semibold tracking-widest uppercase text-[#1D6FE8]">
              Daily Work &bull; Payment Gateway
            </span>
          </div>
        </div>
      )}

      {renderStickyNavbar()}

      <div className="relative z-10">
        {!authenticatedRole && activeView === 'landing' && renderLandingView()}
        {!authenticatedRole && activeView === 'register' && renderRegisterView()}
        {!authenticatedRole &&
          activeView === 'onboarding-worker' &&
          renderWorkerOnboardingView()}
        {!authenticatedRole &&
          activeView === 'onboarding-hrd' &&
          renderHrdOnboardingView()}
        {!authenticatedRole && activeView === 'login' && renderLoginView()}
        {authenticatedRole && activeView === 'profile' && renderProfileView()}
        {authenticatedRole === 'worker' &&
          activeView === 'worker' &&
          renderWorkerPortalView()}
        {authenticatedRole === 'hrd' &&
          activeView === 'hrd' &&
          renderHrdPortalView()}
      </div>

      {/* MODAL: FOOTER INFO (TENTANG, KONTAK, KEBIJAKAN PRIVASI) */}
      {footerModalKey && FOOTER_INFO_CONTENT[footerModalKey] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15, 27, 51, 0.45)' }}
        >
          <div className="harian-surface-card max-w-md w-full p-6 sm:p-8 view-transition-enter">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E4EAF5]">
              <h3 className="heading-tight text-lg">
                {FOOTER_INFO_CONTENT[footerModalKey].title}
              </h3>
              <button
                type="button"
                onClick={() => setFooterModalKey(null)}
                className="p-1.5 rounded-full hover:bg-white/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed mb-6">
              {FOOTER_INFO_CONTENT[footerModalKey].body}
            </p>
            <button
              type="button"
              onClick={() => setFooterModalKey(null)}
              className="btn-pill-primary w-full py-2.5 text-xs sm:text-sm"
            >
              Tutup Informasi
            </button>
          </div>
        </div>
      )}

      {/* MODAL: SYARAT & KETENTUAN (S&K) BERGAYA DOKUMEN PDF VIEWER */}
      {showTermsServiceModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          style={{ backgroundColor: 'rgba(15, 27, 51, 0.55)' }}
        >
          <div className="harian-surface-card max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh] view-transition-enter">
            {/* PDF Viewer Top Toolbar */}
            <div
              className="px-5 py-3.5 flex items-center justify-between border-b"
              style={{
                backgroundColor: '#0F1B33',
                borderColor: 'rgba(255,255,255,0.14)',
                color: '#FFFFFF'
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2 py-0.5 rounded bg-red-600 text-[10px] font-mono-metric font-bold tracking-wider uppercase text-white">
                  PDF
                </span>
                <span className="text-xs sm:text-sm font-mono-metric truncate">
                  Syarat_dan_Ketentuan_Harian_2026.pdf
                </span>
                <span className="hidden sm:inline-block text-[11px] text-slate-300 font-mono-metric">
                  (Halaman 1 / 1 &bull; 100%)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadTermsPdfFile}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Unduh PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTermsServiceModal(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Gray Canvas Area with A4 Document Paper */}
            <div
              className="p-4 sm:p-7 overflow-y-auto flex-1 space-y-5"
              style={{ backgroundColor: '#DCE4F2' }}
            >
              <div className="bg-white text-[#0F1B33] rounded-xl shadow-xl border border-slate-200 p-6 sm:p-9 mx-auto max-w-xl font-sans">
                {/* Document Header / Letterhead */}
                <div className="flex items-start justify-between pb-4 mb-5 border-b-2 border-[#0F1B33]">
                  <div>
                    <HarianLogo size="sm" />
                    <div className="text-[11px] text-[#526382] mt-1 font-mono-metric">
                      DOKUMEN LEGAL &bull; SK-HARIAN/ESCROW/2026/V1.4
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded bg-[#DCE8FD] text-[#1D6FE8] text-[10px] font-mono-metric font-bold">
                      BERLAKU RESMI 2026
                    </span>
                  </div>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-center uppercase tracking-tight mb-4">
                  Syarat dan Ketentuan Penggunaan Platform Harian &amp; Ketentuan Service Charge 10%
                </h4>

                <div className="space-y-3.5 text-xs leading-relaxed text-slate-700">
                  <div>
                    <div className="font-bold text-[#0F1B33]">
                      PASAL 1 &mdash; DEFINISI &amp; RUANG LINGKUP PLATFORM
                    </div>
                    <p>
                      Platform Harian (&ldquo;Sistem&rdquo;) adalah ekosistem rekrutmen pekerja harian (<em>daily worker</em>) berbasis web yang menghubungkan Pencari Kerja Harian dengan Instansi Pemberi Kerja secara transparan tanpa perantara tidak resmi.
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-[#0F1B33]">
                      PASAL 2 &mdash; PENAHANAN DANA &amp; VERIFIKASI PAYMENT GATEWAY
                    </div>
                    <p>
                      Instansi Pemberi Kerja wajib menyelesaikan tagihan upah harian melalui <em>Payment Gateway HarianPay</em>. Sistem memverifikasi status transaksi secara otomatis (<strong>Lunas</strong> atau <strong>Batal/Gagal</strong>) sehingga dana pekerjaan tercatat aman.
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-[#0F1B33]">
                      PASAL 3 &mdash; KETENTUAN BIAYA LAYANAN (SERVICE CHARGE 10%)
                    </div>
                    <p>
                      Setiap pencairan upah pekerja harian dikenakan potongan biaya layanan platform (<em>Service Charge</em>) sebesar <strong>10% (sepuluh persen)</strong> untuk biaya kliring <em>Payment Gateway</em>, proteksi <em>Escrow</em>, dan pemeliharaan infrastruktur 24 jam. Pekerja menerima bersih <strong>90%</strong> dari upah kotor harian.
                    </p>
                  </div>

                  {/* Embedded Official Receipt Box inside PDF Page */}
                  <div className="p-4 rounded-xl bg-[#F5F8FF] border border-[#BFD6FA] my-3">
                    <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-dashed border-[#BFD6FA]">
                      <span className="text-[11px] font-bold text-[#0F1B33]">
                        LAMPIRAN SIMULASI NOTA UPAH &amp; SERVICE CHARGE 10%
                      </span>
                      <span className="text-[10px] font-mono-metric font-bold text-[#1D6FE8]">
                        90% Net Pekerja
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-2.5">
                      {[150000, 175000, 250000].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setSampleReceiptRate(preset)}
                          className="py-1 px-2 rounded-lg text-[11px] font-mono-metric font-semibold border transition"
                          style={{
                            backgroundColor:
                              Number(sampleReceiptRate) === preset
                                ? '#1D6FE8'
                                : '#FFFFFF',
                            borderColor:
                              Number(sampleReceiptRate) === preset
                                ? '#1D6FE8'
                                : '#CBDDFC',
                            color:
                              Number(sampleReceiptRate) === preset
                                ? '#FFFFFF'
                                : '#0F1B33'
                          }}
                        >
                          {formatRupiah(preset)}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1 text-xs font-mono-metric">
                      <div className="flex justify-between">
                        <span className="font-sans text-slate-600">
                          Upah Kotor Harian (Escrow Instansi)
                        </span>
                        <span className="font-semibold text-[#0F1B33]">
                          {formatRupiah(Number(sampleReceiptRate || 0))}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-sans text-slate-600">
                          Potongan Service Charge Harian (10%)
                        </span>
                        <span className="font-semibold text-red-600">
                          &minus;{' '}
                          {formatRupiah(
                            Math.round(Number(sampleReceiptRate || 0) * 0.1)
                          )}
                        </span>
                      </div>
                      <div className="pt-1.5 mt-1.5 border-t border-dashed border-[#BFD6FA] flex justify-between text-xs font-bold">
                        <span className="font-sans text-[#0F1B33]">
                          Estimasi Bersih Diterima Pekerja
                        </span>
                        <span className="text-[#1D6FE8]">
                          {formatRupiah(
                            Number(sampleReceiptRate || 0) -
                              Math.round(Number(sampleReceiptRate || 0) * 0.1)
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-bold text-[#0F1B33]">
                      PASAL 4 &mdash; SELEKSI OBJEKTIF METODE MFEP &amp; KEAKURATAN DATA
                    </div>
                    <p>
                      Pemeringkatan kandidat dilakukan secara otomatis menggunakan metode matematika <em>Multi-Factor Evaluation Process (MFEP)</em> berdasarkan bobot pengalaman kerja, kecocokan jadwal shift, jarak domisili, dan kelengkapan dokumen KTP.
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-[#0F1B33]">
                      PASAL 5 &mdash; PEMBATALAN LAMARAN &amp; KETENTUAN PENUTUP
                    </div>
                    <p>
                      Pekerja berhak membatalkan lamaran secara mandiri selama status masih <em>Pending</em>. Apabila lamaran telah berstatus <em>Diterima</em>, pembatalan sepihak tanpa konfirmasi PIC akan tercatat pada riwayat reputasi pekerja.
                    </p>
                  </div>
                </div>

                {/* Digital Stamp Footer inside PDF */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono-metric">
                  <span>Disahkan secara elektronik oleh Harian Legal &amp; Escrow</span>
                  <span>Halaman 1 dari 1</span>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div
              className={`px-6 py-4 bg-white border-t border-[#E4EAF5] flex flex-wrap items-center gap-3 ${
                activeView === 'register' ? 'justify-between' : 'justify-end'
              }`}
            >
              {activeView === 'register' && (
                <span className="text-xs text-[#526382]">
                  Dengan menekan tombol setuju, kotak persetujuan S&amp;K otomatis tercentang.
                </span>
              )}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowTermsServiceModal(false)}
                  className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
                >
                  Tutup Pratinjau PDF
                </button>
                {activeView === 'register' && (
                  <button
                    type="button"
                    onClick={() => {
                      setAgreeServiceFee(true);
                      setShowTermsServiceModal(false);
                      triggerToast(
                        'Anda telah menyetujui dokumen PDF Syarat & Ketentuan serta Service Charge 10%.'
                      );
                    }}
                    className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
                  >
                    Saya Setuju dengan Isi PDF S&amp;K
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PASANG LOWONGAN BARU + PENAHANAN DANA ESCROW DI AWAL */}
      {showCreateJobModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15, 27, 51, 0.35)' }}
        >
          <div className="harian-surface-card max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div
              className="flex items-center justify-between pb-4 mb-5 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <h3 className="heading-tight text-xl">
                  Pasang Lowongan Harian Baru
                </h3>
                <p className="text-xs">
                  Isi deskripsi permintaan tenaga kerja; dana upah langsung ditahan di awal.
                </p>
              </div>
              <button
                onClick={() => setShowCreateJobModal(false)}
                className="p-2 rounded-full hover:bg-[#F5F8FF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {createJobError && (
              <div
                className="mb-4 p-3.5 rounded-xl border text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--primary-light)',
                  borderColor: 'var(--primary)',
                  color: 'var(--primary-dark)'
                }}
              >
                {createJobError}
              </div>
            )}

            <form onSubmit={handleCreateJobSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Judul Posisi Pekerjaan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Crew Event Pameran"
                    value={newJobForm.title}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, title: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Lokasi Kerja *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJobForm.location}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, location: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Upah / Hari (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newJobForm.rate}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, rate: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono-metric"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Kuota Pekerja *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newJobForm.quota}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, quota: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono-metric"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Jam Kerja Shift *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJobForm.workTime}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, workTime: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Tanggal Kerja *
                  </label>
                  <input
                    type="date"
                    required
                    value={newJobForm.workDate}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, workDate: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono-metric"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Kategori Pekerjaan *
                  </label>
                  <select
                    value={newJobForm.category}
                    onChange={(e) =>
                      setNewJobForm({ ...newJobForm, category: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
                    style={{
                      backgroundColor: 'var(--bg-soft)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)'
                    }}
                  >
                    {JOB_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Deskripsi Permintaan &amp; Rincian Tugas *
                </label>
                <textarea
                  rows="2"
                  required
                  value={newJobForm.description}
                  onChange={(e) =>
                    setNewJobForm({
                      ...newJobForm,
                      description: e.target.value
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border text-xs sm:text-sm"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)'
                  }}
                />
              </div>

              <div
                className="p-4 rounded-2xl border flex items-center justify-between"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--primary-light)'
                }}
              >
                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: 'var(--text)' }}
                  >
                    Total Dana Escrow Ditahan di Awal
                  </div>
                  <div className="text-[11px]">
                    Dana diamankan melalui HarianPay Payment Gateway saat lowongan dipublikasikan
                  </div>
                </div>
                <div className="text-lg font-bold font-mono-metric text-accent-primary">
                  {formatRupiah(
                    Number(newJobForm.rate || 0) * Number(newJobForm.quota || 0)
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateJobModal(false)}
                  className="btn-pill-secondary px-5 py-2.5 text-xs sm:text-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-pill-primary px-6 py-2.5 text-xs sm:text-sm"
                >
                  Publikasi Lowongan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RINGKASAN CARA KERJA HARIAN */}
      {showHowItWorksModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15, 27, 51, 0.35)' }}
        >
          <div className="harian-surface-card max-w-lg w-full p-6 sm:p-8">
            <div
              className="flex items-center justify-between pb-4 mb-4 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <h3 className="heading-tight text-lg">
                Ringkasan Ekosistem Kerja Harian
              </h3>
              <button
                type="button"
                onClick={() => setShowHowItWorksModal(false)}
                className="p-2 rounded-full hover:bg-[#F5F8FF]"
                aria-label="Tutup panduan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs sm:text-sm mb-6">
              <div
                className="p-3.5 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <strong style={{ color: 'var(--text)' }}>
                  1. Instansi Pasang Loker &amp; Kunci Escrow:
                </strong>{' '}
                Dana upah ditahan di awal sebelum lowongan tampil di beranda pekerja.
              </div>
              <div
                className="p-3.5 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <strong style={{ color: 'var(--text)' }}>
                  2. Pekerja Filter &amp; Lamar Online:
                </strong>{' '}
                Cari lowongan sesuai lokasi, waktu shift, dan upah lalu unggah dokumen KTP &amp; CV.
              </div>
              <div
                className="p-3.5 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <strong style={{ color: 'var(--text)' }}>
                  3. Penilaian Otomatis MFEP:
                </strong>{' '}
                Sistem menghitung skor kelayakan kandidat secara objektif untuk membantu keputusan HRD.
              </div>
              <div
                className="p-3.5 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <strong style={{ color: 'var(--text)' }}>
                  4. Verifikasi Payment Gateway &amp; Laporan CSV:
                </strong>{' '}
                Instansi menyelesaikan tagihan upah melalui Payment Gateway dan dapat mengunduh rekap kandidat diterima dalam format CSV.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowHowItWorksModal(false)}
              className="btn-pill-primary w-full py-3 text-sm"
            >
              Mengerti, Tutup Panduan
            </button>
          </div>
        </div>
      )}

      {/* NATIVE MODAL (US-08): EDIT DETAIL LOWONGAN PEKERJAAN */}
      <NativeModalDialog
        open={Boolean(editingJobModal)}
        onClose={() => setEditingJobModal(null)}
        labelledBy={editJobDialogTitleId}
        maxWidthClass="max-w-2xl"
      >
        {editingJobModal && (
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DCE8FD]">
              <div>
                <h1 id={editJobDialogTitleId} className="heading-tight text-xl">
                  Edit Lowongan Pekerjaan
                </h1>
                <p className="text-xs">
                  Perubahan detail valid atau penutupan status langsung diperbarui ke database &amp; pencarian pelamar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingJobModal(null)}
                className="p-2 rounded-full hover:bg-white/80"
                aria-label="Tutup form edit lowongan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {editJobError && (
              <div
                role="alert"
                className="mb-4 p-3.5 rounded-xl border border-red-400 bg-red-50 text-red-800 text-xs font-semibold"
              >
                {editJobError}
              </div>
            )}

            <form onSubmit={handleEditJobSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="editJobTitle"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Judul Posisi Pekerjaan *
                  </label>
                  <input
                    id="editJobTitle"
                    type="text"
                    required
                    aria-invalid="false"
                    value={editingJobModal.title}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        title: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="editJobLocation"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Lokasi Kerja *
                  </label>
                  <input
                    id="editJobLocation"
                    type="text"
                    required
                    aria-invalid="false"
                    value={editingJobModal.location}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        location: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="editJobRate"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Upah / Hari (Rp) *
                  </label>
                  <input
                    id="editJobRate"
                    type="number"
                    required
                    aria-invalid="false"
                    value={editingJobModal.rate}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        rate: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-metric focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="editJobQuota"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Kuota Pekerja *
                  </label>
                  <input
                    id="editJobQuota"
                    type="number"
                    min="1"
                    required
                    aria-invalid="false"
                    value={editingJobModal.quota}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        quota: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-metric focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="editJobStatus"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Status Lowongan *
                  </label>
                  <select
                    id="editJobStatus"
                    aria-invalid="false"
                    value={editingJobModal.status || 'OPEN'}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        status: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  >
                    <option value="OPEN">Aktif (Tampil di Pencarian)</option>
                    <option value="CLOSED">
                      Ditutup (Sembunyikan dari Pencarian)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="editJobCategory"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Kategori Pekerjaan
                  </label>
                  <select
                    id="editJobCategory"
                    aria-invalid="false"
                    value={editingJobModal.category}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        category: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  >
                    {JOB_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="editJobShiftType"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Tipe Shift
                  </label>
                  <select
                    id="editJobShiftType"
                    aria-invalid="false"
                    value={editingJobModal.scheduleType}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        scheduleType: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  >
                    <option value="Morning Shift">Morning Shift</option>
                    <option value="Night Shift">Night Shift</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="editJobWorkTime"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Jam Kerja Shift *
                  </label>
                  <input
                    id="editJobWorkTime"
                    type="text"
                    required
                    aria-invalid="false"
                    value={editingJobModal.workTime}
                    onChange={(e) =>
                      setEditingJobModal({
                        ...editingJobModal,
                        workTime: e.target.value
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="editJobWorkDate"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Tanggal Kerja *
                </label>
                <input
                  id="editJobWorkDate"
                  type="date"
                  required
                  aria-invalid="false"
                  value={editingJobModal.workDate || '2026-11-28'}
                  onChange={(e) =>
                    setEditingJobModal({
                      ...editingJobModal,
                      workDate: e.target.value
                    })
                  }
                  className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-metric focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="editJobDesc"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Deskripsi Tugas &amp; Kebutuhan Tenaga Kerja *
                </label>
                <textarea
                  id="editJobDesc"
                  rows="3"
                  required
                  aria-invalid="false"
                  value={editingJobModal.description}
                  onChange={(e) =>
                    setEditingJobModal({
                      ...editingJobModal,
                      description: e.target.value
                    })
                  }
                  className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingJobModal(null)}
                  className="btn-pill-secondary px-5 py-2.5 text-xs sm:text-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-pill-primary px-6 py-2.5 text-xs sm:text-sm"
                >
                  Simpan Perubahan Lowongan
                </button>
              </div>
            </form>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-08): KONFIRMASI TUTUP / BUKA / HAPUS LOWONGAN */}
      <NativeModalDialog
        open={Boolean(confirmJobActionModal)}
        onClose={() => setConfirmJobActionModal(null)}
        labelledBy={confirmJobDialogTitleId}
        maxWidthClass="max-w-md"
      >
        {confirmJobActionModal && (
          <div>
            <h1 id={confirmJobDialogTitleId} className="heading-tight text-lg mb-2">
              {confirmJobActionModal.mode === 'delete'
                ? 'Hapus Lowongan Pekerjaan?'
                : confirmJobActionModal.mode === 'close'
                ? 'Tutup Lowongan Pekerjaan?'
                : 'Buka Kembali Lowongan Pekerjaan?'}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed mb-5">
              {confirmJobActionModal.mode === 'delete' ? (
                <>
                  Lowongan <strong>{confirmJobActionModal.job.title}</strong> akan dihapus permanen dari database dan tidak lagi muncul di pencarian aktif pelamar. Dana Escrow yang belum dicairkan otomatis dikembalikan ke Saldo HarianPay.
                </>
              ) : confirmJobActionModal.mode === 'close' ? (
                <>
                  Lowongan <strong>{confirmJobActionModal.job.title}</strong> akan diubah menjadi berstatus <strong>Ditutup</strong> dan disembunyikan dari pencarian aktif pelamar.
                </>
              ) : (
                <>
                  Lowongan <strong>{confirmJobActionModal.job.title}</strong> akan diaktifkan kembali di pencarian pelamar dengan mengunci dana Escrow sebesar{' '}
                  <strong className="font-mono-metric">
                    {formatRupiah(
                      Number(confirmJobActionModal.job.rate) *
                        Number(confirmJobActionModal.job.quota)
                    )}
                  </strong>
                  .
                </>
              )}
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmJobActionModal(null)}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmJobStatusOrDelete}
                className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
                style={
                  confirmJobActionModal.mode === 'delete'
                    ? { background: '#DC2626' }
                    : undefined
                }
              >
                {confirmJobActionModal.mode === 'delete'
                  ? 'Ya, Hapus Lowongan'
                  : confirmJobActionModal.mode === 'close'
                  ? 'Ya, Tutup Lowongan'
                  : 'Ya, Buka Kembali'}
              </button>
            </div>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-12): TAMBAH / UBAH DATA PELAMAR & BERKAS PERSYARATAN */}
      <NativeModalDialog
        open={Boolean(applicantCrudModal)}
        onClose={() => setApplicantCrudModal(null)}
        labelledBy={applicantCrudDialogTitleId}
        maxWidthClass="max-w-2xl"
      >
        {applicantCrudModal && (
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DCE8FD]">
              <div>
                <h1
                  id={applicantCrudDialogTitleId}
                  className="heading-tight text-xl"
                >
                  {applicantCrudModal.mode === 'create'
                    ? 'Tambah Data Pelamar Baru'
                    : 'Ubah Data Pelamar & Berkas Persyaratan'}
                </h1>
                {applicantCrudModal.mode === 'edit' && (
                  <div className="mt-2">
                    <WorkerIntegrityRating
                      workerId={applicantCrudModal.data.workerId}
                      ratings={workerRatings}
                    />
                  </div>
                )}
                <p className="text-xs">
                  Seluruh perubahan data kandidat dan berkas tersimpan konsisten di database.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplicantCrudModal(null)}
                className="p-2 rounded-full hover:bg-white/80"
                aria-label="Tutup form pelamar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {applicantFormError && (
              <div
                role="alert"
                className="mb-4 p-3.5 rounded-xl border border-red-400 bg-red-50 text-red-800 text-xs font-semibold"
              >
                {applicantFormError}
              </div>
            )}

            <form onSubmit={handleSaveApplicantCrud} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="candNameInput"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Nama Lengkap Kandidat *
                  </label>
                  <input
                    id="candNameInput"
                    type="text"
                    required
                    aria-invalid="false"
                    value={applicantCrudModal.data.name}
                    onChange={(e) =>
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          name: e.target.value
                        }
                      })
                    }
                    placeholder="Contoh: Raka Pratama"
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="candPhoneInput"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Kontak / WhatsApp *
                  </label>
                  <input
                    id="candPhoneInput"
                    type="tel"
                    required
                    aria-invalid="false"
                    value={applicantCrudModal.data.phone}
                    onChange={(e) =>
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          phone: e.target.value
                        }
                      })
                    }
                    placeholder="+62 812-xxxx-xxxx"
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="candEmailInput"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Alamat Email
                  </label>
                  <input
                    id="candEmailInput"
                    type="email"
                    aria-invalid="false"
                    value={applicantCrudModal.data.email || ''}
                    onChange={(e) =>
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          email: e.target.value
                        }
                      })
                    }
                    placeholder="kandidat@email.com"
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="candCityInput"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Domisili *
                  </label>
                  <input
                    id="candCityInput"
                    type="text"
                    required
                    aria-invalid="false"
                    value={applicantCrudModal.data.city || ''}
                    onChange={(e) =>
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          city: e.target.value
                        }
                      })
                    }
                    placeholder="Contoh: Bekasi / Jakarta"
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="candRoleSelect"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Posisi Lowongan Dilamar *
                  </label>
                  <select
                    id="candRoleSelect"
                    aria-invalid="false"
                    value={applicantCrudModal.data.roleTarget}
                    onChange={(e) => {
                      const chosenTitle = e.target.value;
                      const foundJob = hrdJobs.find((j) => j.title === chosenTitle);
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          roleTarget: chosenTitle,
                          jobId: foundJob?.id || applicantCrudModal.data.jobId
                        }
                      });
                    }}
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  >
                    {Array.from(
                      new Set([
                        ...hrdJobs.map((j) => j.title),
                        applicantCrudModal.data.roleTarget
                      ].filter(Boolean))
                    ).map((titleOpt) => (
                      <option key={titleOpt} value={titleOpt}>
                        {titleOpt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="candStatusSelect"
                    className="block text-xs font-semibold mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Status Seleksi Kandidat *
                  </label>
                  <select
                    id="candStatusSelect"
                    aria-invalid="false"
                    value={applicantCrudModal.data.status}
                    onChange={(e) =>
                      setApplicantCrudModal({
                        ...applicantCrudModal,
                        data: {
                          ...applicantCrudModal.data,
                          status: e.target.value
                        }
                      })
                    }
                    className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Diterima">Diterima</option>
                    <option value="Gaji Cair H+2">Gaji Cair H+2</option>
                    <option value="Gagal/Pending">Gagal/Pending</option>
                    <option value="Ditolak">Ditolak</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="candBankInput"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Rekening Pencairan Gaji (Format: Bank - 8-16 Digit (Nama))
                </label>
                <input
                  id="candBankInput"
                  type="text"
                  aria-invalid="false"
                  value={applicantCrudModal.data.bankAccount || ''}
                  onChange={(e) =>
                    setApplicantCrudModal({
                      ...applicantCrudModal,
                      data: {
                        ...applicantCrudModal.data,
                        bankAccount: e.target.value
                      }
                    })
                  }
                  placeholder="Contoh: BCA - 7410889210 (Raka Pratama Wijaya)"
                  className="frosted-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-metric focus:outline-none"
                />
              </div>

              {/* Nilai Kriteria MFEP */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'exp', label: 'Nilai Pengalaman' },
                  { key: 'avail', label: 'Nilai Shift' },
                  { key: 'dist', label: 'Nilai Domisili' },
                  { key: 'doc', label: 'Nilai Berkas' }
                ].map((metric) => (
                  <div key={metric.key}>
                    <label
                      htmlFor={`candMetric_${metric.key}`}
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      {metric.label} (0-100)
                    </label>
                    <input
                      id={`candMetric_${metric.key}`}
                      type="number"
                      min="0"
                      max="100"
                      aria-invalid="false"
                      value={applicantCrudModal.data[metric.key]}
                      onChange={(e) =>
                        setApplicantCrudModal({
                          ...applicantCrudModal,
                          data: {
                            ...applicantCrudModal.data,
                            [metric.key]: e.target.value
                          }
                        })
                      }
                      className="frosted-input w-full px-3 py-2 rounded-xl text-xs font-mono-metric focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <div>
                  <p
                    className="text-xs font-bold"
                    style={{ color: 'var(--text)' }}
                  >
                    Rating Integritas Pekerja (Demo)
                  </p>
                  <p className="text-[10px] mt-1 text-[#526382]">
                    Ubah empat kriteria dengan skala 1-5. Rata-rata rating
                    dihitung otomatis setelah disimpan.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {WORKER_RATING_CRITERIA.map((criterion) => (
                    <div key={criterion.key}>
                      <label
                        htmlFor={`workerRating_${criterion.key}`}
                        className="block text-[11px] font-semibold mb-1"
                        style={{ color: 'var(--text)' }}
                      >
                        {criterion.label} (1-5)
                      </label>
                      <input
                        id={`workerRating_${criterion.key}`}
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        required
                        value={
                          applicantCrudModal.data.demoRating?.[criterion.key] ??
                          ''
                        }
                        onChange={(e) =>
                          setApplicantCrudModal({
                            ...applicantCrudModal,
                            data: {
                              ...applicantCrudModal.data,
                              demoRating: {
                                ...applicantCrudModal.data.demoRating,
                                [criterion.key]: e.target.value
                              }
                            }
                          })
                        }
                        className="frosted-input w-full px-3 py-2 rounded-xl text-xs font-mono-metric focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="candNotesInput"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Catatan Evaluasi HRD
                </label>
                <textarea
                  id="candNotesInput"
                  rows="2"
                  aria-invalid="false"
                  value={applicantCrudModal.data.notes || ''}
                  onChange={(e) =>
                    setApplicantCrudModal({
                      ...applicantCrudModal,
                      data: {
                        ...applicantCrudModal.data,
                        notes: e.target.value
                      }
                    })
                  }
                  placeholder="Catatan tambahan mengenai kualifikasi atau kelengkapan berkas pelamar..."
                  className="frosted-input w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm focus:outline-none"
                />
              </div>

              {/* Kelola Berkas Persyaratan Kandidat */}
              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)'
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: 'var(--text)' }}
                  >
                    Berkas Persyaratan Kandidat (PDF/JPG/PNG/DOCX, maks. 5 MB)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['CV', 'KTP', 'Surat Pendukung'].map((docType) => {
                      const inputId = `hrdCandUpload_${docType.replace(/\s+/g, '_')}`;
                      return (
                        <span key={docType}>
                          <input
                            id={inputId}
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                            aria-invalid="false"
                            onChange={(e) =>
                              handleApplicantModalFileUpload(docType, e)
                            }
                            className="visually-hidden"
                          />
                          <label
                            htmlFor={inputId}
                            className="btn-pill-secondary px-2.5 py-1 text-[11px] cursor-pointer inline-flex items-center gap-1"
                          >
                            <Upload className="w-3 h-3 text-accent-primary" />
                            <span>+ {docType}</span>
                          </label>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {(applicantCrudModal.data.documents || []).length === 0 ? (
                  <p className="text-xs text-[#526382]">
                    Belum ada dokumen diunggah untuk kandidat ini. Gunakan tombol di atas untuk melampirkan berkas.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {applicantCrudModal.data.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-2.5 rounded-xl bg-white/85 border border-[#DCE8FD] flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-accent-primary">
                            [{doc.docType}]
                          </span>{' '}
                          <span className="font-medium truncate">
                            {doc.fileName}
                          </span>{' '}
                          <span className="text-[11px] font-mono-metric text-[#526382]">
                            ({formatFileSize(doc.fileSize)})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveApplicantModalDoc(doc.id)}
                          className="text-red-600 hover:underline text-[11px] font-semibold shrink-0"
                        >
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setApplicantCrudModal(null)}
                  className="btn-pill-secondary px-5 py-2.5 text-xs sm:text-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-pill-primary px-6 py-2.5 text-xs sm:text-sm"
                >
                  {applicantCrudModal.mode === 'create'
                    ? 'Simpan Pelamar Baru'
                    : 'Simpan Perubahan Pelamar'}
                </button>
              </div>
            </form>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL: RINCIAN PERHITUNGAN MFEP KANDIDAT */}
      <NativeModalDialog
        open={Boolean(mfepDetailCandidate)}
        onClose={() => setMfepDetailCandidate(null)}
        labelledBy={mfepDetailDialogTitleId}
        maxWidthClass="max-w-2xl"
      >
        {mfepDetailCandidate && (() => {
          const breakdown = getMfepBreakdown(mfepDetailCandidate);

          return (
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#DCE8FD]">
                <div>
                  <span className="text-[11px] font-semibold text-accent-primary">
                    Transparansi Penilaian
                  </span>
                  <h1 id={mfepDetailDialogTitleId} className="heading-tight text-xl">
                    Rincian Skor MFEP
                  </h1>
                  <p className="text-xs mt-1">
                    {mfepDetailCandidate.name} &bull; {mfepDetailCandidate.roleTarget}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMfepDetailCandidate(null)}
                  className="p-2 rounded-full hover:bg-white/80"
                  aria-label="Tutup rincian MFEP"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#CBDDFC]">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="bg-[#F5F8FF]">
                    <tr>
                      <th className="px-3 py-3 font-semibold">Faktor Penilaian</th>
                      <th className="px-3 py-3 text-right font-semibold">Nilai (0–100)</th>
                      <th className="px-3 py-3 text-right font-semibold">Bobot</th>
                      <th className="px-3 py-3 text-right font-semibold">Nilai × Bobot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {breakdown.factors.map((factor) => (
                      <tr key={factor.key} className="border-t border-[#DCE8FD]">
                        <th scope="row" className="px-3 py-3 font-medium">
                          {factor.label}
                        </th>
                        <td className="px-3 py-3 text-right font-mono-metric">
                          {factor.value.toFixed(2)}
                        </td>
                        <td className="px-3 py-3 text-right font-mono-metric">
                          {factor.weight}%
                        </td>
                        <td className="px-3 py-3 text-right font-mono-metric font-semibold">
                          {factor.weightedScore.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t-2 border-[#BFD6FA] bg-[#F5F8FF]">
                    <tr>
                      <th scope="row" className="px-3 py-3 font-bold">
                        Total
                      </th>
                      <td className="px-3 py-3" />
                      <td className="px-3 py-3 text-right font-mono-metric font-bold">
                        {breakdown.totalWeight}%
                      </td>
                      <td className="px-3 py-3 text-right font-mono-metric font-bold text-accent-primary">
                        {breakdown.totalScore.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="mt-4 p-4 rounded-xl border border-[#CBDDFC] bg-[#F5F8FF] space-y-2 text-xs">
                <p className="font-bold" style={{ color: 'var(--text)' }}>
                  Logika Perhitungan
                </p>
                <p>
                  Skor MFEP = Σ (nilai faktor × bobot faktor / 100). Bobot seluruh
                  faktor harus berjumlah 100%.
                </p>
                <p className="font-mono-metric leading-relaxed">
                  {breakdown.factors
                    .map(
                      (factor) =>
                        `(${factor.value.toFixed(2)} × ${factor.weight} / 100)`
                    )
                    .join(' + ')}{' '}
                  = <strong>{breakdown.totalScore.toFixed(2)} / 100</strong>
                </p>
              </div>

              <div className="flex justify-end pt-5">
                <button
                  type="button"
                  onClick={() => setMfepDetailCandidate(null)}
                  className="btn-pill-primary px-5 py-2.5 text-xs"
                >
                  Tutup
                </button>
              </div>
            </div>
          );
        })()}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-12): KONFIRMASI HAPUS PELAMAR */}
      <NativeModalDialog
        open={Boolean(confirmDeleteApplicant)}
        onClose={() => setConfirmDeleteApplicant(null)}
        labelledBy={deleteApplicantDialogTitleId}
        maxWidthClass="max-w-md"
      >
        {confirmDeleteApplicant && (
          <div>
            <h1
              id={deleteApplicantDialogTitleId}
              className="heading-tight text-lg mb-2"
            >
              Hapus Data Pelamar?
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed mb-5">
              Anda yakin ingin menghapus kandidat{' '}
              <strong>{confirmDeleteApplicant.name}</strong> ({confirmDeleteApplicant.roleTarget}) beserta tautan berkasnya dari database?
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmDeleteApplicant(null)}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteApplicantNow}
                className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
                style={{ background: '#DC2626' }}
              >
                Ya, Hapus Pelamar
              </button>
            </div>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL: KONFIRMASI RESET DATA AKUN DEMO */}
      <NativeModalDialog
        open={confirmResetDemo}
        onClose={() => setConfirmResetDemo(false)}
        labelledBy={resetDemoDialogTitleId}
        maxWidthClass="max-w-md"
      >
        {confirmResetDemo && (
          <div>
            <h1
              id={resetDemoDialogTitleId}
              className="heading-tight text-lg mb-2"
            >
              Reset Data Akun Demo?
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed mb-2">
              Profil, saldo, lowongan, lamaran, pelamar, transaksi, dan notifikasi milik{' '}
              <strong>akun demo</strong> akan dikembalikan ke data awal. Semua perubahan pada
              akun demo akan hilang.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed mb-5 text-[#526382]">
              Akun yang Anda daftarkan sendiri beserta datanya tetap tersimpan.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmResetDemo(false)}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetDemoData}
                className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
                style={{ background: '#DC2626' }}
              >
                Ya, Reset Data Demo
              </button>
            </div>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-23): HRD MEMBERI RATING PEKERJA SETELAH SELESAI */}
      <NativeModalDialog
        open={Boolean(rateWorkerModal)}
        onClose={() => setRateWorkerModal(null)}
        labelledBy={rateWorkerDialogTitleId}
        maxWidthClass="max-w-md"
      >
        {rateWorkerModal && (
          <form onSubmit={handleSubmitWorkerRating}>
            <div className="flex items-start justify-between pb-4 mb-4 border-b border-[#DCE8FD]">
              <div>
                <h1
                  id={rateWorkerDialogTitleId}
                  className="heading-tight text-lg"
                >
                  Beri Rating Pekerja
                </h1>
                <p className="text-xs mt-1">
                  <strong>{rateWorkerModal.candidate.name}</strong> &bull;{' '}
                  {rateWorkerModal.job.title}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-[#526382]">
                  <span>Rating saat ini:</span>
                  <WorkerIntegrityRating
                    workerId={rateWorkerModal.candidate.workerId}
                    ratings={workerRatings}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRateWorkerModal(null)}
                className="p-2 rounded-full hover:bg-white/80"
                aria-label="Tutup form rating"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {WORKER_RATING_CRITERIA.map((criterion) => (
                <StarRatingInput
                  key={criterion.key}
                  label={criterion.label}
                  value={rateWorkerModal.scores[criterion.key] || 0}
                  onChange={(star) =>
                    setRateWorkerModal((prev) => ({
                      ...prev,
                      error: '',
                      scores: { ...prev.scores, [criterion.key]: star }
                    }))
                  }
                />
              ))}
            </div>

            <label
              htmlFor="rateWorkerComment"
              className="block text-xs font-semibold text-[#091326] mt-4 mb-1"
            >
              Ulasan (opsional)
            </label>
            <textarea
              id="rateWorkerComment"
              rows={3}
              maxLength={300}
              value={rateWorkerModal.comment}
              onChange={(e) =>
                setRateWorkerModal((prev) => ({
                  ...prev,
                  comment: e.target.value
                }))
              }
              placeholder="Contoh: Datang tepat waktu dan bekerja rapi."
              className="w-full rounded-xl border border-[#DCE8FD] bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />

            {rateWorkerModal.error && (
              <p
                role="alert"
                className="mt-3 text-xs font-semibold text-red-700 flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {rateWorkerModal.error}
              </p>
            )}

            <p className="mt-3 text-[11px] text-[#526382]">
              Rating ini dihitung ke rata-rata rating pekerja dan hanya dapat diberikan sekali per pekerjaan.
            </p>

            <div className="flex justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setRateWorkerModal(null)}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
              >
                Simpan Rating
              </button>
            </div>
          </form>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-10 & US-12): PRATINJAU & UNDUH BERKAS PERSYARATAN */}
      <NativeModalDialog
        open={Boolean(previewDocModal)}
        onClose={() => setPreviewDocModal(null)}
        labelledBy={previewDocDialogTitleId}
        maxWidthClass="max-w-2xl"
      >
        {previewDocModal && (() => {
          const { doc, ownerName } = previewDocModal;
          const liveDataUrl = resolveDocDataUrl(doc);
          const isImage =
            liveDataUrl &&
            (doc.mimeType?.startsWith('image/') ||
              /\.(jpg|jpeg|png)$/i.test(doc.fileName || ''));
          const isPdf =
            liveDataUrl &&
            (doc.mimeType === 'application/pdf' ||
              /\.pdf$/i.test(doc.fileName || ''));

          return (
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#DCE8FD]">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-accent-primary uppercase">
                    Pemeriksaan Berkas HRD &bull; {doc.docType}
                  </span>
                  <h1
                    id={previewDocDialogTitleId}
                    className="heading-tight text-lg truncate"
                  >
                    {doc.fileName}
                  </h1>
                  <p className="text-xs text-[#526382]">
                    Kandidat: <strong>{ownerName}</strong> &bull; Ukuran:{' '}
                    {formatFileSize(doc.fileSize)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewDocModal(null)}
                  className="p-2 rounded-full hover:bg-white/80 shrink-0"
                  aria-label="Tutup pratinjau berkas"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl border border-[#CBDDFC] bg-white p-4 mb-4 max-h-[56vh] overflow-y-auto">
                {isImage ? (
                  <img
                    src={liveDataUrl}
                    alt={`Pratinjau ${doc.fileName}`}
                    className="max-h-[48vh] mx-auto rounded-xl object-contain"
                  />
                ) : isPdf ? (
                  <iframe
                    title={`Pratinjau PDF ${doc.fileName}`}
                    src={liveDataUrl}
                    className="w-full h-[48vh] rounded-xl border-0"
                  />
                ) : (
                  <div className="p-5 space-y-3 text-xs leading-relaxed">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE8FD] text-[#1D6FE8] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>BERKAS TERVERIFIKASI SISTEM HARIAN</span>
                    </div>
                    <h4 className="text-base font-bold text-[#091326]">
                      {doc.docType} &mdash; {doc.fileName}
                    </h4>
                    <div className="p-3.5 rounded-xl bg-[#F5F8FF] border border-[#DCE8FD] space-y-1 font-mono-metric text-[11px]">
                      <div>Pemilik Dokumen: {ownerName}</div>
                      <div>Ukuran Berkas: {formatFileSize(doc.fileSize)}</div>
                      <div>Waktu Unggah: {doc.uploadedAt || 'Terverifikasi'}</div>
                      <div>Status: Tersimpan &amp; Terhubung ke Data Lamaran HRD</div>
                    </div>
                    <p className="text-[#334463]">
                      Berkas persyaratan ini telah melewati validasi format dan batas ukuran (&le; 5 MB) serta siap diunduh oleh tim HRD untuk proses verifikasi kandidat.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewDocModal(null)}
                  className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
                >
                  Tutup Pratinjau
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadDocumentFile(doc, ownerName)}
                  className="btn-pill-primary px-5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Berkas</span>
                </button>
              </div>
            </div>
          );
        })()}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-17): PEMROSES PEMBAYARAN HARIANPAY PAYMENT GATEWAY */}
      <NativeModalDialog
        open={Boolean(paymentModal)}
        onClose={() => setPaymentModal(null)}
        labelledBy={paymentDialogTitleId}
        maxWidthClass="max-w-lg"
      >
        {paymentModal && (
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DCE8FD]">
              <div>
                <span className="text-[11px] font-mono-metric font-bold text-accent-primary">
                  HARIANPAY PAYMENT GATEWAY &bull; {paymentModal.invoiceId}
                </span>
                <h1 id={paymentDialogTitleId} className="heading-tight text-xl">
                  {paymentModal.purpose === 'PAY_BILL'
                    ? `Bayar Tagihan: ${paymentModal.targetJob?.title || 'Lowongan'}`
                    : paymentModal.purpose === 'JOB_ESCROW'
                    ? 'Pembayaran Penguncian Dana Escrow'
                    : 'Top-Up Saldo Escrow Korporat'}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setPaymentModal(null)}
                className="p-2 rounded-full hover:bg-white/80"
                aria-label="Tutup pemroses pembayaran"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {paymentModalError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl border border-red-400 bg-red-50 text-red-800 text-xs font-semibold"
              >
                {paymentModalError}
              </div>
            )}


            <form onSubmit={handleProcessGatewayPayment} className="space-y-4">
              {paymentModal.purpose === 'TOPUP' && (
                <div>
                  <span className="block text-xs font-semibold mb-1.5">
                    Pilih Nominal Cepat
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                    {[1000000, 2500000, 5000000, 10000000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          setPaymentModal({ ...paymentModal, amount: preset })
                        }
                        className={
                          Number(paymentModal.amount) === preset
                            ? 'btn-pill-primary py-2 px-2 text-[11px] font-mono-metric'
                            : 'btn-pill-secondary py-2 px-2 text-[11px] font-mono-metric'
                        }
                      >
                        {formatRupiah(preset)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="gatewayAmountInput"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Nominal Tagihan Pembayaran (Rp) *
                </label>
                <input
                  id="gatewayAmountInput"
                  type="number"
                  min="50000"
                  required
                  aria-invalid="false"
                  value={paymentModal.amount}
                  onChange={(e) =>
                    setPaymentModal({
                      ...paymentModal,
                      amount: e.target.value
                    })
                  }
                  className="frosted-input w-full px-4 py-2.5 rounded-xl text-sm font-mono-metric font-bold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gatewayMethodSelect"
                  className="block text-xs font-semibold mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  Kanal Pemroses Pembayaran *
                </label>
                <select
                  id="gatewayMethodSelect"
                  aria-invalid="false"
                  value={paymentModal.method}
                  onChange={(e) =>
                    setPaymentModal({
                      ...paymentModal,
                      method: e.target.value
                    })
                  }
                  className="frosted-input w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none"
                >
                  <option value="Virtual Account BCA (Escrow HarianPay)">
                    Virtual Account BCA (Escrow HarianPay)
                  </option>
                  <option value="Virtual Account Mandiri (Escrow HarianPay)">
                    Virtual Account Mandiri (Escrow HarianPay)
                  </option>
                  <option value="Virtual Account BNI Korporat">
                    Virtual Account BNI Korporat
                  </option>
                  <option value="QRIS Korporat Instan">
                    QRIS Korporat Instan
                  </option>
                  <option value="GoPay / E-Wallet Korporat">
                    GoPay / E-Wallet Korporat
                  </option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-[#BFD6FA] space-y-2 text-xs">
                {paymentModal.method.includes('QRIS') ? (
                  <div className="text-center py-2 space-y-2">
                    <div className="text-[11px] font-bold text-[#0F1B33]">
                      SCAN QRIS RESMI HARIANPAY ESCROW
                    </div>
                    <div className="w-28 h-28 mx-auto rounded-xl bg-white border-2 border-[#0F1B33] p-2 grid grid-cols-5 gap-1">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <span
                          key={i}
                          className="rounded-[2px]"
                          style={{
                            backgroundColor:
                              [0, 1, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 21, 23, 24].includes(
                                i
                              )
                                ? '#0F1B33'
                                : '#DCE8FD'
                          }}
                        />
                      ))}
                    </div>
                    <div className="text-[11px] font-mono-metric text-[#526382]">
                      NMID: ID2026088991100 &bull; {hrdProfile.companyName}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-[#526382]">
                        Nomor Virtual Account / Kode Bayar
                      </div>
                      <div className="text-sm font-mono-metric font-bold text-[#091326]">
                        {paymentModal.vaNumber}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(
                          paymentModal.vaNumber.replace(/\s+/g, '')
                        );
                        triggerToast('Nomor Virtual Account berhasil disalin.');
                      }}
                      className="btn-pill-secondary px-3 py-1.5 text-[11px] inline-flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3 text-accent-primary" />
                      <span>Salin</span>
                    </button>
                  </div>
                )}

                <div className="pt-2 border-t border-dashed border-[#BFD6FA] flex justify-between font-bold">
                  <span>Total Dibayar (Bebas Biaya Admin Gateway)</span>
                  <span className="font-mono-metric text-accent-primary">
                    {formatRupiah(paymentModal.amount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModal(null)}
                  className="btn-pill-secondary px-4 py-2.5 text-xs"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSimulateFailedPayment}
                  className="btn-pill-secondary px-3.5 py-2.5 text-xs text-red-600"
                >
                  Simulasi Gagal / Expired
                </button>
                <button
                  type="submit"
                  className="btn-pill-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    Bayar {formatRupiah(paymentModal.amount)} (Sukses)
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-17): NOTA BUKTI TRANSAKSI PEMROSES PEMBAYARAN */}
      <NativeModalDialog
        open={Boolean(receiptPreviewTx)}
        onClose={() => setReceiptPreviewTx(null)}
        labelledBy={receiptDialogTitleId}
        maxWidthClass="max-w-md"
        dialogClassName="receipt-print-dialog"
      >
        {receiptPreviewTx && (
          <div className="receipt-print-area">
            <div className="receipt-screen-view">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#DCE8FD]">
                <div>
                  <span className="text-[11px] font-mono-metric font-bold text-accent-primary">
                    BUKTI TRANSAKSI HARIANPAY
                  </span>
                  <h1
                    id={receiptDialogTitleId}
                    className="heading-tight text-lg"
                  >
                    {receiptPreviewTx.invoiceId}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setReceiptPreviewTx(null)}
                  className="receipt-print-action p-2 rounded-full hover:bg-white/80"
                  aria-label="Tutup nota transaksi"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F8FF] border border-[#CBDDFC] space-y-2 text-xs mb-5">
                <div className="flex justify-between">
                  <span className="text-[#526382]">Waktu Transaksi</span>
                  <span className="font-semibold">
                    {receiptPreviewTx.createdAt}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526382]">Instansi</span>
                  <span className="font-semibold">
                    {hrdProfile.companyName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526382]">Metode</span>
                  <span className="font-semibold text-right">
                    {receiptPreviewTx.method}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526382]">Keterangan</span>
                  <span className="font-semibold text-right max-w-[60%]">
                    {receiptPreviewTx.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526382]">Status</span>
                  <span className="font-semibold text-right">
                    {receiptStatusLabel}
                  </span>
                </div>
                {(receiptIsPayout || receiptIsPayoutFailed) && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-[#526382]">Upah Kotor (100%)</span>
                      <span className="font-mono-metric font-semibold">
                        {formatRupiah(
                          receiptPreviewTx.lineItem?.grossAmount ??
                            receiptPreviewTx.amount
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#526382]">
                        Potongan Service Fee (10%)
                      </span>
                      <span className="font-mono-metric font-semibold text-red-700">
                        -{formatRupiah(receiptPreviewTx.lineItem?.serviceFee || 0)}
                      </span>
                    </div>
                  </>
                )}
                <div className="pt-2 border-t border-dashed border-[#BFD6FA] flex justify-between text-sm font-bold">
                  <span>
                    {receiptIsPayout
                      ? 'Bersih Ditransfer (90%)'
                      : receiptIsPayoutFailed
                      ? 'Tertunda (90%)'
                      : 'Nominal'}
                  </span>
                  <span className="font-mono-metric text-accent-primary">
                    {formatRupiah(receiptPreviewTx.amount)}
                  </span>
                </div>
              </div>

              <div className="receipt-print-action flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-pill-secondary px-4 py-2.5 text-xs sm:text-sm"
                >
                  Cetak / Simpan PDF
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptPreviewTx(null)}
                  className="btn-pill-primary px-4 py-2.5 text-xs sm:text-sm"
                >
                  Tutup
                </button>
              </div>
            </div>

            <article className="receipt-page receipt-print-only">
              <header className="receipt-header">
                <div className="receipt-brand">
                  <div>
                    <p className="receipt-brand-name">HarianPay</p>
                    <p className="receipt-brand-caption">
                      Pembayaran kerja harian
                    </p>
                    <p className="receipt-brand-caption">
                      Bukti transaksi elektronik
                    </p>
                  </div>
                </div>
                <div className="receipt-heading">
                  <h1>{receiptHeading}</h1>
                  <p>No. bukti {receiptPreviewTx.invoiceId}</p>
                  <p>Diterbitkan {receiptPreviewTx.createdAt}</p>
                </div>
              </header>

              <section className="receipt-amount-panel">
                <div>
                  <p className="receipt-amount-label">{receiptAmountLabel}</p>
                  <p className="receipt-amount-value">
                    {formatRupiah(receiptPreviewTx.amount)}
                  </p>
                </div>
                <span
                  className={`receipt-status-stamp ${
                    receiptIsFailed
                      ? 'is-failed'
                      : receiptIsRefund
                      ? 'is-refunded'
                      : ''
                  }`}
                >
                  {receiptStampLabel}
                </span>
              </section>

              <section className="receipt-details-grid">
                <div>
                  <h2>{receiptIsRefund ? 'Dikembalikan kepada' : 'Dibayar oleh'}</h2>
                  <p className="receipt-company-name">
                    {hrdProfile.companyName}
                  </p>
                  <p>{hrdProfile.picContact}</p>
                  {hrdProfile.location && <p>{hrdProfile.location}</p>}
                  {hrdProfile.industry && <p>{hrdProfile.industry}</p>}
                </div>
                <div>
                  <h2>Detail pembayaran</h2>
                  <dl className="receipt-detail-list">
                    <div>
                      <dt>Tanggal</dt>
                      <dd>{receiptPreviewTx.createdAt}</dd>
                    </div>
                    <div>
                      <dt>Metode</dt>
                      <dd>{receiptPreviewTx.method}</dd>
                    </div>
                    <div>
                      <dt>ID transaksi</dt>
                      <dd>{receiptPreviewTx.id}</dd>
                    </div>
                    <div>
                      <dt>No. invoice</dt>
                      <dd>{receiptPreviewTx.invoiceId}</dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>{receiptStatusLabel}</dd>
                    </div>
                  </dl>
                </div>
              </section>

              <section className="receipt-items-section">
                <h2>Rincian transaksi</h2>
                <table className="receipt-items-table">
                  <thead>
                    <tr>
                      <th>Keterangan</th>
                      <th>Kuantitas</th>
                      <th>Harga satuan</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>{receiptItemDescription}</strong>
                        <small>{receiptItemDetail}</small>
                      </td>
                      <td>{receiptItemQuantity}</td>
                      <td>{formatRupiah(receiptItemUnitPrice)}</td>
                      <td>
                        {formatRupiah(
                          receiptIsPayout || receiptIsPayoutFailed
                            ? receiptPreviewTx.lineItem?.grossAmount ??
                                receiptPreviewTx.amount
                            : receiptPreviewTx.amount
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <dl className="receipt-totals">
                  {receiptTotals.map((row) => (
                    <div
                      key={row.label}
                      className={row.total ? 'receipt-total-final' : ''}
                    >
                      <dt>{row.label}</dt>
                      <dd>
                        {row.isDeduction
                          ? `-${formatRupiah(Math.abs(row.amount))}`
                          : formatRupiah(row.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <footer className="receipt-footer">
                <p>{receiptFooterNote}</p>
                <p className="receipt-thank-you">
                  Terima kasih telah menggunakan HarianPay.
                </p>
                <p className="receipt-footer-brand">
                  HarianPay • Layanan pembayaran kerja harian
                </p>
              </footer>
            </article>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-16): KONFIRMASI BATALKAN LAMARAN PENDING */}
      <NativeModalDialog
        open={Boolean(confirmCancelAppModal)}
        onClose={() => setConfirmCancelAppModal(null)}
        labelledBy={cancelAppDialogTitleId}
        maxWidthClass="max-w-md"
      >
        {confirmCancelAppModal && (
          <div>
            <h1 id={cancelAppDialogTitleId} className="heading-tight text-lg mb-2">
              Batalkan Lamaran?
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed mb-5">
              Anda yakin ingin membatalkan lamaran pada posisi{' '}
              <strong>{confirmCancelAppModal.jobTitle}</strong> ({confirmCancelAppModal.company})? Status akan berubah menjadi <strong>Dibatalkan</strong> dan slot antrean dikosongkan.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmCancelAppModal(null)}
                className="btn-pill-secondary px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => handleCancelApplication(confirmCancelAppModal.id)}
                className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
                style={{ background: '#DC2626' }}
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        )}
      </NativeModalDialog>

      {/* NATIVE MODAL (US-21): POP-UP LAPORAN REKRUTMEN KOSONG */}
      <NativeModalDialog
        open={emptyReportModal}
        onClose={() => setEmptyReportModal(false)}
        labelledBy={emptyReportDialogTitleId}
        maxWidthClass="max-w-md"
      >
        <div>
          <h1 id={emptyReportDialogTitleId} className="heading-tight text-lg mb-2">
            Laporan Kosong
          </h1>
          <p className="text-xs sm:text-sm leading-relaxed mb-5">
            Laporan kosong. Belum ada kandidat yang diterima untuk diekspor.
          </p>
          <div className="flex justify-end">
            <button
              type="button"
              autoFocus
              onClick={() => setEmptyReportModal(false)}
              className="btn-pill-primary px-5 py-2 text-xs sm:text-sm"
            >
              Mengerti
            </button>
          </div>
        </div>
      </NativeModalDialog>

      {/* POLITE SCREEN-READER STATUS ANNOUNCER */}
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      {/* LIGHT-THEME TOAST NOTIFICATION */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-lg view-transition-enter max-w-md"
          style={{
            backgroundColor: 'var(--surface-strong)',
            borderColor: 'var(--primary)'
          }}
        >
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--primary)' }}
          />
          <span
            className="text-xs sm:text-sm font-semibold"
            style={{ color: 'var(--text)' }}
          >
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}


