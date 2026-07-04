import React from "react";
import {
  useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill,
} from "remotion";
import { fontFamily } from "../shared/fonts";

const ACCENT = "#6366f1";
const GREEN = "#22c55e";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const labelOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const h1 = s(5);
  const h2 = s(18);
  const leftS = s(30);
  const rightS = s(42);

  // Chat typing on left side
  const chatText = "Build me a presentation…";
  const charsToShow = Math.floor(
    interpolate(frame, [38, 68], [0, chatText.length], { extrapolateRight: "clamp" })
  );
  const cursorBlink = frame > 38 && frame < 72 && Math.floor(frame / 8) % 2 === 0;

  // Right cascade boxes
  const cascadeItems = [
    { label: "Decompose into sub-goals", color: ACCENT, delay: 48 },
    { label: "Query Snowflake for data", color: "#29B5E8", delay: 62 },
    { label: "Call Salesforce API", color: "#00A1E0", delay: 76 },
    { label: "Handle 401 error…", color: "#f59e0b", delay: 90 },
    { label: "Assemble output", color: GREEN, delay: 104 },
  ];

  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily }}>
      {/* Top label */}
      <div style={{
        position: "absolute",
        top: 168,
        left: 60,
        right: 60,
        textAlign: "center",
        fontSize: 28,
        fontWeight: 600,
        color: ACCENT,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        opacity: labelOpacity,
      }}>
        What actually happens
      </div>

      {/* Headline line 1 */}
      <div style={{
        position: "absolute",
        top: 222,
        left: 60,
        right: 60,
        textAlign: "center",
        fontSize: 68,
        fontWeight: 800,
        color: "white",
        lineHeight: 1.15,
        opacity: h1,
        transform: `translateY(${interpolate(h1, [0, 1], [36, 0])}px)`,
      }}>
        You give an AI agent a task.
      </div>

      {/* Headline line 2 */}
      <div style={{
        position: "absolute",
        top: 374,
        left: 60,
        right: 60,
        textAlign: "center",
        fontSize: 44,
        fontWeight: 400,
        color: "rgba(255,255,255,0.6)",
        opacity: h2,
        transform: `translateY(${interpolate(h2, [0, 1], [24, 0])}px)`,
      }}>
        What actually happens next?
      </div>

      {/* Two-column split */}
      <div style={{
        position: "absolute",
        top: 480,
        left: 60,
        right: 60,
        bottom: 190,
        display: "flex",
        gap: 18,
      }}>
        {/* LEFT — What you see */}
        <div style={{
          flex: 1,
          opacity: leftS,
          transform: `translateY(${interpolate(leftS, [0, 1], [28, 0])}px)`,
          background: "rgba(34,197,94,0.05)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: 24,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}>
          <div style={{
            fontSize: 28,
            fontWeight: 700,
            color: GREEN,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            What you see
          </div>

          {/* Chat bubble */}
          <div style={{
            background: "rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: "16px 18px",
            fontSize: 32,
            color: "rgba(255,255,255,0.88)",
            lineHeight: 1.45,
            minHeight: 90,
            fontStyle: "italic",
          }}>
            {chatText.slice(0, charsToShow)}
            {cursorBlink && (
              <span style={{ borderRight: "2px solid rgba(255,255,255,0.7)", marginLeft: 2 }} />
            )}
          </div>

          {/* Spinner */}
          <div style={{
            opacity: interpolate(frame, [72, 85], [0, 1], { extrapolateRight: "clamp" }),
            fontSize: 30,
            color: "rgba(255,255,255,0.45)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}>
            <span>⟳</span>
            <span>Working…</span>
          </div>

          {/* Result */}
          <div style={{
            marginTop: "auto",
            opacity: interpolate(frame, [85, 100], [0, 1], { extrapolateRight: "clamp" }),
            background: "rgba(34,197,94,0.12)",
            border: "1px solid rgba(34,197,94,0.35)",
            borderRadius: 14,
            padding: "16px 18px",
            fontSize: 30,
            fontWeight: 600,
            color: GREEN,
            textAlign: "center",
          }}>
            ✓ Presentation ready
          </div>

          <div style={{
            opacity: interpolate(frame, [95, 110], [0, 1], { extrapolateRight: "clamp" }),
            fontSize: 28,
            color: "rgba(255,255,255,0.35)",
            textAlign: "center",
          }}>
            Simple. Instant. Done.
          </div>
        </div>

        {/* RIGHT — What's actually happening */}
        <div style={{
          flex: 1,
          opacity: rightS,
          transform: `translateY(${interpolate(rightS, [0, 1], [28, 0])}px)`,
          background: "rgba(99,102,241,0.05)",
          border: "1px solid rgba(99,102,241,0.22)",
          borderRadius: 24,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}>
          <div style={{
            fontSize: 28,
            fontWeight: 700,
            color: ACCENT,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            What's actually happening
          </div>

          {cascadeItems.map((item, i) => {
            const anim = s(item.delay);
            return (
              <div
                key={i}
                style={{
                  opacity: anim,
                  transform: `translateX(${interpolate(anim, [0, 1], [18, 0])}px)`,
                  background: "rgba(255,255,255,0.04)",
                  borderLeft: `3px solid ${item.color}`,
                  borderRadius: "0 12px 12px 0",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: item.color, flexShrink: 0,
                }} />
                <div style={{ fontSize: 30, color: "rgba(255,255,255,0.82)" }}>
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
