"use client"; // global-error remplace TOUT le layout, doit être Client Component

// Ce fichier gère les erreurs qui surviennent dans le layout racine lui-même.
// Il DOIT inclure ses propres balises <html> et <body>.

export default function GlobalError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="fr-DZ">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, sans-serif",
          background: "#faf9f7",
          color: "#1a1a1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "32rem" }}>
          <p
            style={{
              fontSize: "4rem",
              margin: "0 0 1rem",
              color: "#c9a96e",
            }}
          >
            ✦
          </p>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.75rem" }}>
            Celestia rencontre une difficulté
          </h1>
          <p style={{ color: "#6b6b6b", lineHeight: 1.6, marginBottom: "1.5rem" }}>
            Une erreur critique s&apos;est produite. Veuillez rafraîchir la page
            ou réessayer dans quelques instants.
          </p>
          <button
            onClick={retry}
            style={{
              padding: "0.75rem 2rem",
              background: "#c9a96e",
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
        </div>
      </body>
    </html>
  );
}

