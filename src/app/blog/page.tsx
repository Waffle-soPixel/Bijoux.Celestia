import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Celestia Bijoux Algérie",
  description:
    "Conseils, inspirations et actualités autour des bijoux en argent 925 et moissanite. Articles par Celestia Bijoux, Algérie.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "12px",
        textAlign: "center",
        padding: "80px 24px",
        fontFamily: "var(--font-sans)",
      }}
    >
      <p
        style={{
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-text-muted)",
          margin: 0,
        }}
      >
        Celestia — Inspirations &amp; Conseils
      </p>
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(32px, 5vw, 60px)",
          fontWeight: 400,
          letterSpacing: "-0.02em",
          color: "var(--color-text)",
          margin: 0,
          lineHeight: 1.1,
        }}
      >
        Le Blog arrive bientôt.
      </h1>
      <p
        style={{
          fontSize: "15px",
          lineHeight: 1.65,
          color: "var(--color-text-muted)",
          maxWidth: "420px",
          margin: "8px 0 0",
        }}
      >
        Conseils d'entretien, inspirations bijoux et actualités Celestia — en préparation.
      </p>
    </main>
  );
}

