"use client";

import { useEffect } from "react";

/**
 * SmoothScroll — Effet de défilement premium avec interpolation linéaire (lerp)
 *
 * Principe : à chaque frame, on avance de (target - current) * EASE vers la cible.
 * Plus EASE est petit (ex: 0.08), plus le scroll est lent et luxueux.
 * window.scrollY reste natif → les listeners dans Header.tsx et HeroSection.tsx
 * continuent de fonctionner sans modification.
 */

const EASE = 0.08; // 0.08 = très fluide et réactif

export default function SmoothScroll() {
  useEffect(() => {
    // Accumule le delta de la molette
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId: number | null = null;
    let isRunning = false;

    function lerp(from: number, to: number, factor: number): number {
      return from + (to - from) * factor;
    }

    function clamp(value: number, min: number, max: number): number {
      return Math.min(Math.max(value, min), max);
    }

    function maxScroll(): number {
      return document.documentElement.scrollHeight - window.innerHeight;
    }

    function tick() {
      currentY = lerp(currentY, targetY, EASE);

      // Arrondi sub-pixel pour éviter le tremblement
      const diff = Math.abs(targetY - currentY);
      if (diff < 0.5) {
        currentY = targetY;
        isRunning = false;
        rafId = null;
        return;
      }

      window.scrollTo({ top: currentY, behavior: "instant" } as ScrollToOptions);
      rafId = requestAnimationFrame(tick);
    }

    function onWheel(e: WheelEvent) {
      // Si une modale est ouverte (body / html bloqué) ou si la souris est au-dessus d'une modale / drawer, priorité totale au scroll de la modale
      const isLocked =
        document.body.style.overflow === "hidden" ||
        document.documentElement.style.overflow === "hidden";

      if (isLocked) {
        if (isRunning) {
          isRunning = false;
          if (rafId !== null) cancelAnimationFrame(rafId);
        }
        return;
      }

      const target = e.target as Element;
      if (
        target &&
        target.closest &&
        target.closest("[data-scroll-container], [role='dialog'], [data-modal]")
      ) {
        return;
      }

      e.preventDefault();

      // Accélération naturelle : deltaY peut être en pixels, lignes ou pages
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;  // lignes → px
      if (e.deltaMode === 2) delta *= window.innerHeight; // pages → px

      targetY = clamp(targetY + delta, 0, maxScroll());

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    }

    // Synchro si l'utilisateur utilise la scrollbar native, le tactile ou les flèches clavier
    function onScroll() {
      // Si la différence est grande, c'est un saut externe (ancre, flèche, scrollbar)
      // → on resync la cible pour ne pas "tirer en arrière"
      if (Math.abs(window.scrollY - currentY) > 60) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    }

    function onKeydown(e: KeyboardEvent) {
      const isLocked =
        document.body.style.overflow === "hidden" ||
        document.documentElement.style.overflow === "hidden";
      if (isLocked) return;

      const scrollKeys: Record<string, number> = {
        ArrowDown: 80,
        ArrowUp: -80,
        PageDown: window.innerHeight * 0.88,
        PageUp: -(window.innerHeight * 0.88),
        End: maxScroll(),
        Home: -maxScroll(),
      };

      const delta = scrollKeys[e.code];
      if (delta === undefined) return;
      if ((e.target as Element).matches("input,textarea,select,[contenteditable]")) return;

      e.preventDefault();
      targetY = clamp(
        e.code === "End" ? maxScroll() : e.code === "Home" ? 0 : targetY + delta,
        0,
        maxScroll()
      );

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeydown, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeydown);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return null; // Composant invisible — effet pur
}

