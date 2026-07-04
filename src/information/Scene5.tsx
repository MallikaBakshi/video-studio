import React from "react";
import {
  useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill,
} from "remotion";
import { fontFamily } from "../shared/fonts";
import {
  SnowflakeLogo, SalesforceLogo, ServiceNowLogo,
  SharePointLogo, WorkdayLogo, TableauLogo,
} from "./logos";

const ACCENT = "#6366f1";
const GREEN = "#22c55e";

// Particle definitions (deterministic)
const PARTICLES = [
  { x: 120, size: 10, color: ACCENT, speed: 0.85, delay: 0, opacity: 0.6 },
  { x: 240, size: 6, color: GREEN, speed: 1.1, delay: 12, opacity: 0.45 },
  { x: 360, size: 14, color: "#818cf8", speed: 0.72, delay: 5, opacity: 0.35 },
  { x: 480, size: 8, color: ACCENT, speed: 0.95, delay: 20, opacity: 0.55 },
  { x: 600, size: 12, color: GREEN, speed: 1.2, delay: 8, opacity: 0.4 },
  { x: 720, size: 7, color: "#818cf8", speed: 0.88, delay: 16, opacity: 0.5 },
  { x: 840, size: 11, color: ACCENT, speed: 1.05, delay: 3, opacity: 0.45 },
  { x: 960, size: 9, color: GREEN, speed: 0.78, delay: 24, opacity: 0.38 },
  { x: 180, size: 5, color: "#818cf8", speed: 1.15, delay: 18, opacity: 0.6 },
  { x: 440, size: 13, color: ACCENT, speed: 0.65, delay: 10, opacity: 0.3 },
  { x: 680, size: 7, color: GREEN, speed: 0.92, delay: 28, opacity: 0.5 },
  { x: 900, size: 10, color: "#818cf8", speed: 1.08, delay: 6, opacity: 0.42 },
];

// Logo constellation positions (2 columns)
const LOGOS = [
  { logo: <SnowflakeLogo size={64} />, name: "Snowflake", color: "#29B5E8", x: 200, y: 700, delay: 52 },
  { logo: <SalesforceLogo size={64} />, name: "Salesforce", color: "#00A1E0", x: 880, y: 700, delay: 62 },
  { logo: <ServiceNowLogo size={64} />, name: "ServiceNow", color: "#62D84E", x: 160, y: 920, delay: 72 },
  { logo: <SharePointLogo size={64} />, name: "SharePoint", color: "#0078D4", x: 920, y: 920, delay: 82 },
  { logo: <WorkdayLogo size={64} />, name: "Workday", color: "#F36F21", x: 220, y: 1140, delay: 92 },
  { logo: <TableauLogo size={64} />, name: "Tableau", color: "#E97627", x: 860, y: 1140, delay: 102 },
];

// Lines connecting the constellation (pairs of indices)
const CONNECTIONS = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [0, 3], [1, 2],
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  // Particles
  const particleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // Headline
  const headlineS = s(5);

  // Original message
  const msgS = s(22);

  // Counter
  const steps = Math.floor(
    interpolate(frame, [120, 160], [0, 47], { extrapolateRight: "clamp" })
  );
  const systems = Math.floor(
    interpolate(frame, [125, 162], [0, 6], { extrapolateRight: "clamp" })
  );
  const tokens = Math.floor(
    interpolate(frame, [130, 165], [0, 14000], { extrapolateRight: "clamp" })
  );

  // Arrow + deck
  const arrowS = s(168);

  // Taglines
  const tag1S = s(178);
  const tag2S = s(192);

  // Lines draw progress
  const linesProgress = interpolate(frame, [38, 115], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily }}>
      {/* Particles */}
      <div style={{ opacity: particleOpacity }}>
        {PARTICLES.map((p, i) => {
          const localFrame = Math.max(0, frame - p.delay);
          const y = interpolate(localFrame, [0, 208], [1950, -60], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const pulse = 0.5 + 0.5 * Math.sin(localFrame * 0.06 + i);
          return (
            <div key={i} style={{
              position: "absolute",
              left: p.x - p.size / 2,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity: p.opacity * pulse,
            }} />
          );
        })}
      </div>

      {/* Headline */}
      <div style={{
        position: "absolute", top: 168, left: 60, right: 60,
        textAlign: "center",
        fontSize: 56, fontWeight: 800, color: "white", lineHeight: 1.2,
        opacity: headlineS,
        transform: `translateY(${interpolate(headlineS, [0, 1], [28, 0])}px)`,
      }}>
        One sentence.{"\n"}Six systems.{"\n"}Dozens of steps.
      </div>

      {/* Original message */}
      <div style={{
        position: "absolute", top: 448, left: 60, right: 60,
        opacity: msgS,
        transform: `translateY(${interpolate(msgS, [0, 1], [16, 0])}px)`,
        background: "rgba(99,102,241,0.1)",
        border: "1px solid rgba(99,102,241,0.35)",
        borderRadius: 16,
        padding: "16px 24px",
        fontSize: 32, fontStyle: "italic",
        color: "rgba(255,255,255,0.75)",
        textAlign: "center",
      }}>
        "Build me a presentation on Q3 sales results"
      </div>

      {/* Constellation SVG lines */}
      <svg style={{
        position: "absolute", top: 0, left: 0,
        width: 1080, height: 1920, pointerEvents: "none",
      }}>
        {CONNECTIONS.map(([a, b], i) => {
          const lineDelay = i / CONNECTIONS.length;
          const lineProgress = Math.max(0, Math.min(1, (linesProgress - lineDelay * 0.4) / 0.6));
          return (
            <line key={i}
              x1={LOGOS[a].x} y1={LOGOS[a].y}
              x2={LOGOS[b].x} y2={LOGOS[b].y}
              stroke={`rgba(99,102,241,0.3)`}
              strokeWidth="1.5"
              pathLength="1" strokeDasharray="1"
              strokeDashoffset={1 - lineProgress}
            />
          );
        })}
      </svg>

      {/* Logo nodes */}
      {LOGOS.map((node, i) => {
        const anim = s(node.delay);
        return (
          <div key={i} style={{
            position: "absolute",
            left: node.x - 40,
            top: node.y - 40,
            opacity: anim,
            transform: `scale(${interpolate(anim, [0, 1], [0.6, 1])})`,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          }}>
            {node.logo}
            <div style={{
              fontSize: 26, fontWeight: 600, color: node.color,
              whiteSpace: "nowrap",
            }}>
              {node.name}
            </div>
          </div>
        );
      })}

      {/* Step counter */}
      <div style={{
        position: "absolute",
        top: 1290,
        left: 60, right: 60,
        opacity: interpolate(frame, [120, 135], [0, 1], { extrapolateRight: "clamp" }),
        display: "flex", justifyContent: "center", gap: 40,
      }}>
        {[
          { value: steps, label: "steps", suffix: "" },
          { value: systems, label: "systems", suffix: "" },
          { value: tokens >= 1000 ? parseFloat((tokens / 1000).toFixed(1)) : tokens, label: "tokens", suffix: tokens >= 1000 ? "k" : "" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{
              fontSize: 64, fontWeight: 800, color: ACCENT,
              fontVariantNumeric: "tabular-nums", lineHeight: 1,
            }}>
              {stat.value}{stat.suffix}
            </div>
            <div style={{ fontSize: 28, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Arrow + deck */}
      <div style={{
        position: "absolute",
        top: 1430,
        left: "50%",
        transform: "translateX(-50%)",
        opacity: arrowS,
        display: "flex", alignItems: "center", gap: 20,
      }}>
        <div style={{
          fontSize: 36, color: "rgba(255,255,255,0.4)",
          letterSpacing: "0.05em",
        }}>
          condensed into
        </div>
        <svg width="56" height="56" viewBox="0 0 56 56">
          {/* Slide deck icon */}
          <rect x="6" y="10" width="44" height="32" rx="5" fill="none"
            stroke={ACCENT} strokeWidth="2.5" />
          <rect x="12" y="18" width="16" height="3" rx="1.5" fill={ACCENT} opacity="0.7" />
          <rect x="12" y="25" width="24" height="3" rx="1.5" fill={ACCENT} opacity="0.5" />
          <rect x="12" y="32" width="18" height="3" rx="1.5" fill={ACCENT} opacity="0.35" />
          <line x1="28" y1="42" x2="28" y2="50" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="18" y1="50" x2="38" y2="50" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div style={{ fontSize: 36, fontWeight: 700, color: GREEN }}>
          1 presentation
        </div>
      </div>

      {/* Taglines */}
      <div style={{
        position: "absolute",
        bottom: 300,
        left: 60, right: 60,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 56, fontWeight: 800, color: "white",
          lineHeight: 1.3,
          opacity: tag1S,
          transform: `translateY(${interpolate(tag1S, [0, 1], [24, 0])}px)`,
        }}>
          You typed one sentence.
        </div>
        <div style={{
          fontSize: 56, fontWeight: 800,
          background: `linear-gradient(90deg, ${ACCENT}, ${GREEN})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.3, marginTop: 8,
          opacity: tag2S,
          transform: `translateY(${interpolate(tag2S, [0, 1], [24, 0])}px)`,
        }}>
          The agent moved mountains.
        </div>
      </div>
    </AbsoluteFill>
  );
};
