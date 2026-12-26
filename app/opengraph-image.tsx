import { ImageResponse } from "next/og";

export const alt = "Robostral — Trois robots. Une seule intelligence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111210", color: "#F3F1E9", padding: "56px 64px", fontFamily: "Arial, sans-serif", border: "1px solid #3b3c37" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #4a4b45", paddingBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: "28px", fontWeight: 700 }}>
            <div style={{ width: "34px", height: "34px", background: "#FFD800", marginRight: "16px" }} />
            ROBOSTRAL
          </div>
          <div style={{ fontSize: "16px", color: "#A6A79F", fontFamily: "monospace" }}>CONCEPT / 01</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: "760px" }}>
            <div style={{ fontSize: "72px", lineHeight: 1.02, letterSpacing: "-4px", fontWeight: 600 }}>Trois robots.</div>
            <div style={{ fontSize: "72px", lineHeight: 1.02, letterSpacing: "-4px", fontWeight: 600, color: "#FFD800" }}>Une seule intelligence.</div>
            <div style={{ fontSize: "22px", color: "#A6A79F", marginTop: "28px" }}>H1 / R1 / AIR — Flotte coordonnée supervisée</div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "12px" }}>
            {["H1", "R1", "AIR"].map((robot, index) => (
              <div key={robot} style={{ width: "84px", height: `${170 + index * 35}px`, display: "flex", flexDirection: "column", justifyContent: "flex-end", border: "1px solid #5b5c55", background: index === 1 ? "#FFD800" : "#F3F1E9", color: "#111210", padding: "12px", fontFamily: "monospace", fontSize: "18px" }}>{robot}</div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: "14px", color: "#A6A79F", borderTop: "1px solid #4a4b45", paddingTop: "20px" }}>
          <span>CONCEPT FICTIF / NAVIGATE EST UN MODÈLE MISTRAL RÉEL</span>
          <span>RGB — SUPERVISION HUMAINE</span>
        </div>
      </div>
    ),
    size,
  );
}
