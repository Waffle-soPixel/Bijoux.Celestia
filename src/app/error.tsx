"use client"; // Les Error Boundaries doivent être des Client Components

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    // Log côté client — remplacer par un service comme Sentry en production
    console.error("[Celestia Error]", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "4rem 1.5rem",
        textAlign: "center",
      }}
    >
      {/* Icône */}
      <svg
        width="56"
        height="56"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-accent, #c9a96e)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>

      <div style={{ maxWidth: "36rem" }}>
        <h1
          style={{
            fontSize: "clamp(1.25rem, 4vw, 1.75rem)",
            fontWeight: 400,
            marginBottom: "0.75rem",
            fontFamily: "'DM Serif Display', serif",
            color: "var(--color-text, #1a1a1a)",
          }}
        >
          Une erreur s&apos;est produite
        </h1>
        <p
          style={{
            color: "var(--color-muted, #6b6b6b)",
            fontSize: "1rem",
            lineHeight: 1.6,
            marginBottom: "0.5rem",
          }}
        >
          Notre atelier a rencontré un problème inattendu. Vous pouvez
          réessayer ou revenir à l&apos;accueil.
        </p>
        {/* Afficher le message d'erreur en dev uniquement */}
        {process.env.NODE_ENV === "development" && error?.message && (
          <p style={{ fontSize: "0.75rem", color: "#999", fontFamily: "monospace" }}>
            {error.message}
          </p>
        )}
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          onClick={retry}
          style={{
            display: "inline-block",
            padding: "0.75rem 2rem",
            background: "var(--color-accent, #c9a96e)",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: "0.875rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Réessayer
        </button>
        <Link
          href="/"
          style={{
            display: "inline-block",
            padding: "0.75rem 2rem",
            border: "1px solid currentColor",
            color: "var(--color-text, #1a1a1a)",
            textDecoration: "none",
            fontSize: "0.875rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Accueil
        </Link>
      </div>
    </div>
  );
}

