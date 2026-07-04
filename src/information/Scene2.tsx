import React from "react";
import {
  useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill,
} from "remotion";
import { fontFamily } from "../shared/fonts";
import {
  SnowflakeLogo, SalesforceLogo, ServiceNowLogo, PowerPointLogo,
} from "./logos";

const ACCENT = "#6366f1";

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const labelOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const headline = s(5);

  // Typing animation
  const msgText = '"Build me a presentation on Q3 sales results"';
  const chatS = s(12);
  const charsToShow = Math.floor(
    interpolate(frame, [16, 55], [0, msgText.length], { extrapolateRight: "clamp" })
  );
  const cursorBlink = frame > 16 && frame < 58 && Math.floor(frame / 8) % 2 === 0;

  // Arrow + AGENT
  const arrowS = s(60);
  const agentS = s(68);

  // Sub-goal stagger
  const goals = [
    { logo: <SnowflakeLogo size={48} />, num: "①", label: "Get Q3 data from Snowflake", color: "#29B5E8", delay: 82 },
    { logo: <SalesforceLogo size={48} />, num: "②", label: "Pull account list from Salesforce", color: "#00A1E0", delay: 96 },
    { logo: <ServiceNowLogo size={48} />, num: "③", label: "Retrieve last deck via ServiceNow", color: "#62D84E", delay: 110 },
    { logo: <PowerPointLogo size={48} />, num: "④", label: "Generate PowerPoint slides", color: "#D04423", delay: 124 },
  ];

  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily }}>
      {/* Scene label */}
      <div style={{
        position: "absolute", top: 168, left: 60,
        fontSize: 28, fontWeight: 600, color: ACCENT,
        letterSpacing: "0.15em", textTransform: "uppercase",
        opacity: labelOpacity,
      }}>
        The Task
      </div>

      {/* Headline */}
      <div style={{
        position: "absolute", top: 218, left: 60, right: 60,
        fontSize: 62, fontWeight: 800, color: "white", lineHeight: 1.2,
        opacity: headline,
        transform: `translateY(${interpolate(headline, [0, 1], [32, 0])}px)`,
      }}>
        The agent gets to work.
      </div>

      {/* Chat message bubble */}
      <div style={{
        position: "absolute", top: 380, left: 60, right: 60,
        opacity: chatS,
        transform: `translateY(${interpolate(chatS, [0, 1], [20, 0])}px)`,
        background: "rgba(99,102,241,0.12)",
        border: "1px solid rgba(99,102,241,0.4)",
        borderRadius: 20,
        padding: "28px 32px",
      }}>
        <div style={{
          fontSize: 38, fontWeight: 400,
          color: "rgba(255,255,255,0.9)",
          lineHeight: 1.5, fontStyle: "italic",
        }}>
          {msgText.slice(0, charsToShow)}
          {cursorBlink && (
            <span style={{ borderRight: "2px solid rgba(99,102,241,0.8)", marginLeft: 3 }} />
          )}
        </div>
        <div style={{ marginTop: 10, fontSize: 28, color: "rgba(255,255,255,0.38)" }}>
          — User message
        </div>
      </div>

      {/* Arrow down */}
      <svg style={{ position: "absolute", top: 580, left: "50%", transform: "translateX(-50%)" }}
        width="40" height="64" viewBox="0 0 40 64">
        <line x1="20" y1="0" x2="20" y2="48"
          stroke={ACCENT} strokeWidth="3" strokeLinecap="round"
          pathLength="1" strokeDasharray="1"
          strokeDashoffset={interpolate(arrowS, [0, 1], [1, 0])}
        />
        <polyline points="10,38 20,52 30,38"
          fill="none" stroke={ACCENT} strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round"
          opacity={arrowS}
        />
      </svg>

      {/* AGENT box */}
      <div style={{
        position: "absolute", top: 646, left: "50%",
        transform: `translateX(-50%) scale(${interpolate(agentS, [0, 1], [0.82, 1])})`,
        opacity: agentS,
        background: "linear-gradient(135deg, #6366f1 0%, #818cf8 100%)",
        borderRadius: 20, padding: "18px 52px",
        fontSize: 42, fontWeight: 800, color: "white",
        letterSpacing: "0.1em", whiteSpace: "nowrap",
        boxShadow: "0 0 60px rgba(99,102,241,0.4)",
      }}>
        AGENT
      </div>

      {/* Sub-goals */}
      <div style={{
        position: "absolute", top: 770, left: 60, right: 60,
        display: "flex", flexDirection: "column", gap: 16,
      }}>
        {goals.map((g, i) => {
          const anim = s(g.delay);
          return (
            <div key={i} style={{
              opacity: anim,
              transform: `translateX(${interpolate(anim, [0, 1], [28, 0])}px)`,
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${g.color}35`,
              borderRadius: 18,
              padding: "18px 22px",
              display: "flex", alignItems: "center", gap: 18,
            }}>
              <div style={{
                fontSize: 32, fontWeight: 800, color: g.color, width: 36, flexShrink: 0,
              }}>
                {g.num}
              </div>
              {g.logo}
              <div style={{ fontSize: 34, fontWeight: 600, color: "white" }}>
                {g.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
