import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable — 404 | Bijoux Celestia",
  description: "Cette page n'existe pas ou a été déplacée. Retournez à l'accueil Celestia.",
};

export default function NotFound() {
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
      {/* Numéro d'erreur */}
      <p
        style={{
          fontSize: "clamp(5rem, 20vw, 10rem)",
          fontWeight: 300,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: "var(--color-accent, #c9a96e)",
          fontFamily: "'DM Serif Display', serif",
        }}
      >
        404
      </p>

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
          Cette page n&apos;existe pas
        </h1>
        <p
          style={{
            color: "var(--color-muted, #6b6b6b)",
            fontSize: "1rem",
            lineHeight: 1.6,
          }}
        >
          La page que vous cherchez a peut-être été déplacée, supprimée ou
          n&apos;a jamais existé. Retournez à l&apos;accueil pour explorer nos
          créations.
        </p>
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/"
          style={{
            display: "inline-block",
            padding: "0.75rem 2rem",
            background: "var(--color-accent, #c9a96e)",
            color: "#fff",
            textDecoration: "none",
            fontSize: "0.875rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Accueil
        </Link>
        <Link
          href="/collection"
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
          Voir les bijoux
        </Link>
      </div>
    </div>
  );
}

