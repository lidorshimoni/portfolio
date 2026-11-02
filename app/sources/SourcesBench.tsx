"use client";

import { useEffect, useState } from "react";
import { SOURCE_STATIONS } from "../data/sources";

const TILE_COLORS = ["#ffe14d", "#ff3d8b", "#33e3e8"];

function ChannelTile({
  name,
  handle,
  color,
}: {
  name: string;
  handle: string | null;
  color: string;
}) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const avatar =
    handle && !avatarFailed ? (
      <img
        src={`https://unavatar.io/youtube/@${handle}`}
        alt=""
        loading="lazy"
        onError={() => setAvatarFailed(true)}
        className="src-tile-img"
      />
    ) : (
      <div className="src-tile-ph" style={{ background: color }}>
        {name[0]}
      </div>
    );

  const inner = (
    <>
      {avatar}
      <div className="src-tile-nm">{name}</div>
      {handle && <div className="src-tile-go">OPEN ↗</div>}
    </>
  );

  if (!handle) {
    return <div className="src-tile src-tile-static">{inner}</div>;
  }
  return (
    <a
      className="src-tile"
      href={`https://www.youtube.com/@${handle}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {inner}
    </a>
  );
}

export function SourcesBench() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("station");
    if (q && SOURCE_STATIONS.some((s) => s.id === q)) setOpen(q);
  }, []);

  return (
    <div className="src-bench">
      <style>{`
        .src-bench{--src-bg:#1a0f33;--src-panel:#26164a;--src-cream:#fff6e0;--src-y:#ffe14d;--src-p:#ff3d8b;--src-c:#33e3e8;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
        .src-station{border:4px solid var(--src-cream);background:var(--src-panel);box-shadow:8px 8px 0 var(--src-y);cursor:pointer;transition:transform .15s;text-align:left;padding:0;font:inherit;color:inherit;width:100%}
        .src-station:hover{transform:translate(-2px,-2px)}
        .src-station .src-head{display:flex;align-items:center;gap:14px;padding:16px;min-width:0}
        .src-headtext{min-width:0;flex:1 1 auto}
        .src-headtext h2{overflow-wrap:normal;word-break:normal}
        @media (max-width:480px){.src-headtext h2{font-size:13px}.src-icon{width:52px;height:52px;font-size:18px}}
        .src-icon{width:64px;height:64px;flex:none;display:flex;align-items:center;justify-content:center;font-family:var(--font-silkscreen),monospace;font-size:22px;color:#1a0f33;border:3px solid #1a0f33}
        .src-station h2{font-family:var(--font-silkscreen),monospace;font-size:16px;letter-spacing:.06em;margin:0}
        .src-meta{font-size:12px;color:#bdaacf;margin-top:4px}
        .src-count{margin-left:auto;flex:none;white-space:nowrap;font-family:var(--font-silkscreen),monospace;font-size:11px;background:#1a0f33;border:2px solid var(--src-c);color:var(--src-c);padding:4px 8px}
        .src-hint{font-size:11px;color:#ffffff66;padding:0 16px 14px;font-family:var(--font-silkscreen),monospace;letter-spacing:.08em}
        .src-drawer{grid-column:1/-1;border:4px solid var(--src-cream);background:#1a0b3a;box-shadow:8px 8px 0 var(--src-c);padding:20px}
        .src-drawer h3{font-family:var(--font-silkscreen),monospace;font-size:14px;color:var(--src-c);letter-spacing:.1em;margin:0 0 14px}
        .src-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:12px}
        .src-tile{background:var(--src-panel);border:2px solid #ffffff2a;padding:10px 8px;text-align:center;text-decoration:none;color:var(--src-cream);display:block}
        a.src-tile:hover{border-color:var(--src-y)}
        .src-tile-img,.src-tile-ph{width:64px;height:64px;border-radius:0;object-fit:cover;margin:0 auto 8px;border:2px solid var(--src-cream);display:flex;align-items:center;justify-content:center;font-family:var(--font-silkscreen),monospace;font-size:24px;color:#1a0f33}
        .src-tile-nm{font-family:var(--font-silkscreen),monospace;font-size:10px;line-height:1.35;letter-spacing:.03em}
        .src-tile-go{font-size:10px;color:var(--src-c);margin-top:4px;font-family:var(--font-silkscreen),monospace}
        .src-tile-static{cursor:default}
      `}</style>
      {SOURCE_STATIONS.map((s) => (
        <div key={s.id} style={{ display: "contents" }}>
          <button
            type="button"
            className="src-station"
            aria-expanded={open === s.id}
            onClick={() => setOpen(open === s.id ? null : s.id)}
          >
            <div className="src-head">
              <div className="src-icon" style={{ background: s.color }}>
                {s.name.split("_").map((w) => w[0]).join("")}
              </div>
              <div className="src-headtext">
                <h2>{s.name.split("_").map((w, i, arr) => (<span key={i}>{w}{i < arr.length - 1 ? "_​" : ""}</span>))}</h2>
                <div className="src-meta">{s.tag}</div>
              </div>
              <div className="src-count">{s.channels.length} CH</div>
            </div>
            <div className="src-hint">▸ {s.hint}</div>
          </button>
          {open === s.id && (
            <div className="src-drawer">
              <h3>
                {"// DRAWER_OPEN: "}{s.name}{" - "}{s.channels.length}{" CHANNELS"}
              </h3>
              <div className="src-tiles">
                {s.channels.map((ch, i) => (
                  <ChannelTile
                    key={ch.name}
                    name={ch.name}
                    handle={ch.handle}
                    color={TILE_COLORS[i % 3]}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
