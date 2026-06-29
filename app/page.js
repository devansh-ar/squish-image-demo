"use client";

import { useState } from "react";
import { squish } from "squish-image";

export default function Home() {
  const [original, setOriginal] = useState(null);
  const [compressed, setCompressed] = useState(null);

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  }

  async function handleChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setOriginal({
      url: URL.createObjectURL(file),
      size: file.size,
      type: file.type,
    });

    const result = await squish(file);

    setCompressed({
      url: URL.createObjectURL(result.blob),
      size: result.compressedSize,
      format: result.format,
      savedPercent: result.savedPercent,
      width: result.width,
      height: result.height,
    });
  }

  return (
    <div style={{ background: "#0a0a0a", color: "#e5e5e5", minHeight: "100vh", padding: 40, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>squish-image</h1>
      <code style={{ color: "#7dd3fc", fontSize: 13 }}>npm i squish-image</code>
      <p style={{ color: "#888", margin: "8px 0 32px" }}>Pick an image. See the difference.</p>

      <label style={{ background: "#fff", color: "#000", padding: "12px 28px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 16 }}>
        Choose Image
        <input type="file" accept="image/*" onChange={handleChange} style={{ display: "none" }} />
      </label>

      {original && compressed && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, maxWidth: 1200, marginTop: 40 }}>
            <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: 20 }}>
              <h2 style={{ fontSize: 18 }}>Original</h2>
              <p style={{ fontSize: 32, fontWeight: 700, color: "#ef4444", margin: "12px 0" }}>{formatSize(original.size)}</p>
              <p style={{ color: "#888", fontSize: 14, marginBottom: 16 }}>{original.type}</p>
              <img src={original.url} style={{ width: "100%", borderRadius: 8 }} />
            </div>
            <div style={{ background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: 20 }}>
              <h2 style={{ fontSize: 18 }}>Compressed</h2>
              <p style={{ fontSize: 32, fontWeight: 700, color: "#22c55e", margin: "12px 0" }}>{formatSize(compressed.size)}</p>
              <p style={{ color: "#888", fontSize: 14, marginBottom: 16 }}>{compressed.width} x {compressed.height} — {compressed.format}</p>
              <img src={compressed.url} style={{ width: "100%", borderRadius: 8 }} />
            </div>
          </div>

          <div style={{ background: "#0f2a1a", border: "1px solid #166534", borderRadius: 12, padding: 20, marginTop: 24, maxWidth: 1200, textAlign: "center" }}>
            <p style={{ fontSize: 48, fontWeight: 700, color: "#22c55e" }}>{compressed.savedPercent}%</p>
            <p style={{ color: "#888", fontSize: 14 }}>smaller file size</p>
          </div>
        </>
      )}
    </div>
  );
}
