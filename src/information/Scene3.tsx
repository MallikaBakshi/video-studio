import React from "react";
import {
  useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill,
} from "remotion";
import { fontFamily } from "../shared/fonts";
import { SnowflakeLogo, SalesforceLogo, ServiceNowLogo } from "./logos";

const ACCENT = "#6366f1";
const RED = "#ef4444";

// Tool card layout: 3 columns
const CARD_WIDTH = 280;
const CARD_CENTERS = [220, 540, 860];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const labelOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const headlineS = s(4);

  // AGENT box
  const agentS = s(18);
  const AGENT_CY = 470; // center Y of agent box

  // Lines draw
  const line1S = s(30);
  const line2S = s(38);
  const line3S = s(46);

  // Tool cards appear
  const tool1S = s(54);
  const tool2S = s(62);
  const tool3S = s(70);

  // Error badges
  const err1S = s(88);
  const err2S = s(96);
  const err3S = s(104);

  // Hallucinated labels
  const lbl1S = s(118);
  const lbl2S = s(126);
  const lbl3S = s(134);

  // Bottom note
  const noteOpacity = interpolate(frame, [145, 162], [0, 1], { extrapolateRight: "clamp" });

  const TOOL_TOP = 570;
  const TOOL_CARD_H = 130;

  const tools = [
    {
      logo: <SnowflakeLogo size={44} />, name: "Snowflake",
      errCode: "rev_usd = NULL", errLabel: '"Silent data error"',
      color: "#29B5E8",
      toolS: tool1S, errS: err1S, lblS: lbl1S,
      lineS: line1S,
    },
    {
      logo: <ServiceNowLogo size={44} />, name: "ServiceNow",
      errCode: "401 Unauthorized", errLabel: '"Hallucinated fix"',
      color: "#62D84E",
      toolS: tool2S, errS: err2S, lblS: lbl2S,
      lineS: line2S,
    },
    {
      logo: <SalesforceLogo size={44} />, name: "Salesforce",
      errCode: "429 Rate Limit", errLabel: '"Fabricated data"',
      color: "#00A1E0",
      toolS: tool3S, errS: err3S, lblS: lbl3S,
      lineS: line3S,
    },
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
        Loop 3
      </div>

      {/* Headline */}
      <div style={{
        position: "absolute", top: 218, left: 60, right: 60,
        fontSize: 64, fontWeight: 800, color: "white", lineHeight: 1.2,
        opacity: headlineS,
        transform: `translateY(${interpolate(headlineS, [0, 1], [30, 0])}px)`,
      }}>
        3 tools called.{"\n"}3 quiet failures.
      </div>

      {/* SVG connecting lines */}
      <svg style={{
        position: "absolute", top: 0, left: 0,
        width: 1080, height: 1920, pointerEvents: "none",
      }}>
        {CARD_CENTERS.map((cx, i) => {
          const lineS = [line1S, line2S, line3S][i];
          return (
            <line key={i}
              x1={540} y1={AGENT_CY + 42}
              x2={cx} y2={TOOL_TOP + 10}
              stroke={`rgba(99,102,241,0.45)`} strokeWidth="2.5"
              strokeLinecap="round"
              pathLength="1" strokeDasharray="1"
              strokeDashoffset={interpolate(lineS, [0, 1], [1, 0])}
            />
          );
        })}
      </svg>

      {/* AGENT box */}
      <div style={{
        position: "absolute",
        top: AGENT_CY - 42,
        left: "50%",
        transform: `translateX(-50%) scale(${interpolate(agentS, [0, 1], [0.82, 1])})`,
        opacity: agentS,
        background: "linear-gradient(135deg, #6366f1, #818cf8)",
        borderRadius: 18, padding: "16px 48px",
        fontSize: 40, fontWeight: 800, color: "white",
        letterSpacing: "0.1em", whiteSpace: "nowrap",
        boxShadow: "0 0 50px rgba(99,102,241,0.35)",
      }}>
        AGENT
      </div>

      {/* Tool columns */}
      {tools.map((tool, i) => {
        const cx = CARD_CENTERS[i];
        const left = cx - CARD_WIDTH / 2;

        return (
          <div key={i} style={{
            position: "absolute",
            top: TOOL_TOP,
            left,
            width: CARD_WIDTH,
          }}>
            {/* Tool card */}
            <div style={{
              opacity: tool.toolS,
              transform: `translateY(${interpolate(tool.toolS, [0, 1], [18, 0])}px)`,
              background: "rgba(255,255,255,0.05)",
              border: `1px solid ${tool.color}40`,
              borderRadius: 18, padding: "18px 16px",
              display: "flex", flexDirection: "column",
              alignItems: "center", gap: 10,
              height: TOOL_CARD_H,
              justifyContent: "center",
            }}>
              {tool.logo}
              <div style={{ fontSize: 28, fontWeight: 700, color: "white" }}>
                {tool.name}
              </div>
            </div>

            {/* Error badge */}
            <div style={{
              marginTop: 14,
              opacity: tool.errS,
              transform: `scale(${interpolate(tool.errS, [0, 1], [0.85, 1])})`,
              background: "rgba(239,68,68,0.14)",
              border: `1px solid ${RED}60`,
              borderRadius: 12,
              padding: "10px 12px",
              fontSize: 26, fontWeight: 700, color: RED,
              textAlign: "center", lineHeight: 1.3,
            }}>
              ⚠ {tool.errCode}
            </div>

            {/* Hallucinated label */}
            <div style={{
              marginTop: 10,
              opacity: tool.lblS,
              fontSize: 26, color: "rgba(255,255,255,0.45)",
              textAlign: "center", fontStyle: "italic",
              lineHeight: 1.4,
            }}>
              {tool.errLabel}
            </div>
          </div>
        );
      })}

      {/* Bottom note */}
      <div style={{
        position: "absolute",
        bottom: 200,
        left: 60, right: 60,
        opacity: noteOpacity,
        background: "rgba(239,68,68,0.08)",
        border: "1px solid rgba(239,68,68,0.28)",
        borderRadius: 18,
        padding: "22px 28px",
        fontSize: 34, fontWeight: 600,
        color: "rgba(255,255,255,0.82)",
        textAlign: "center", lineHeight: 1.5,
      }}>
        It doesn't stop. It hallucinates and continues.
      </div>
    </AbsoluteFill>
  );
};
