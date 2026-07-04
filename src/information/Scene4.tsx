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

const SYSTEMS = [
  { logo: <TableauLogo size={40} />, name: "Tableau", color: "#E97627", tokens: "1,200 tokens", delay: 22 },
  { logo: <WorkdayLogo size={40} />, name: "Workday", color: "#F36F21", tokens: "2,600 tokens", delay: 38 },
  { logo: <SharePointLogo size={40} />, name: "SharePoint", color: "#0078D4", tokens: "1,900 tokens", delay: 54 },
  { logo: <ServiceNowLogo size={40} />, name: "ServiceNow", color: "#62D84E", tokens: "2,100 tokens", delay: 70 },
  { logo: <SalesforceLogo size={40} />, name: "Salesforce", color: "#00A1E0", tokens: "3,400 tokens", delay: 86 },
  { logo: <SnowflakeLogo size={40} />, name: "Snowflake", color: "#29B5E8", tokens: "2,800 tokens", delay: 102 },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 200 } });

  const labelOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const headlineS = s(4);

  // Token counter
  const tokenCount = Math.floor(
    interpolate(frame, [22, 145], [0, 14000], { extrapolateRight: "clamp" })
  );
  const tokenDisplay =
    tokenCount >= 1000 ? `${(tokenCount / 1000).toFixed(1)}k` : `${tokenCount}`;

  // Original instruction fade
  const instrOpacity = interpolate(frame, [60, 130], [0.85, 0.15], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const instrScale = interpolate(frame, [60, 130], [1, 0.92], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Context window label
  const ctxLabelS = s(10);

  return (
    <AbsoluteFill style={{ background: "#0a0a0a", fontFamily }}>
      {/* Scene label */}
      <div style={{
        position: "absolute", top: 168, left: 60,
        fontSize: 28, fontWeight: 600, color: ACCENT,
        letterSpacing: "0.15em", textTransform: "uppercase",
        opacity: labelOpacity,
      }}>
        Loop 6
      </div>

      {/* Headline */}
      <div style={{
        position: "absolute", top: 218, left: 60, right: 60,
        fontSize: 56, fontWeight: 800, color: "white", lineHeight: 1.25,
        opacity: headlineS,
        transform: `translateY(${interpolate(headlineS, [0, 1], [28, 0])}px)`,
      }}>
        6 tools called.{"\n"}14,000 tokens in.{"\n"}Goal is fading.
      </div>

      {/* Token counter — top right */}
      <div style={{
        position: "absolute", top: 218, right: 60,
        textAlign: "right",
        opacity: interpolate(frame, [22, 38], [0, 1], { extrapolateRight: "clamp" }),
      }}>
        <div style={{
          fontSize: 72, fontWeight: 800,
          color: ACCENT,
          fontVariantNumeric: "tabular-nums",
          lineHeight: 1,
        }}>
          {tokenDisplay}
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
          tokens used
        </div>
      </div>

      {/* Context window container */}
      <div style={{
        position: "absolute",
        top: 530,
        left: 60, right: 60,
        bottom: 200,
        border: "1px solid rgba(99,102,241,0.25)",
        borderRadius: 24,
        overflow: "hidden",
        background: "rgba(99,102,241,0.03)",
      }}>
        {/* Context window label */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          padding: "14px 22px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          fontSize: 28, fontWeight: 600,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "0.1em",
          display: "flex", justifyContent: "space-between",
          opacity: ctxLabelS,
        }}>
          <span>CONTEXT WINDOW</span>
          <span style={{ color: ACCENT }}>{tokenDisplay} / 128k</span>
        </div>

        {/* Original instruction — top, fading */}
        <div style={{
          position: "absolute", top: 60, left: 16, right: 16,
          opacity: instrOpacity,
          transform: `scale(${instrScale})`,
          transformOrigin: "top left",
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.3)",
          borderRadius: 12,
          padding: "14px 18px",
          display: "flex", alignItems: "center", gap: 14,
        }}>
          <div style={{ fontSize: 22, color: "#22c55e" }}>★</div>
          <div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#22c55e" }}>
              ORIGINAL TASK
            </div>
            <div style={{ fontSize: 28, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>
              "8 slides max, executive summary"
            </div>
          </div>
          <div style={{
            marginLeft: "auto", fontSize: 24,
            color: "rgba(255,255,255,0.3)", fontStyle: "italic",
          }}>
            buried
          </div>
        </div>

        {/* System response blocks — stack from bottom up */}
        {SYSTEMS.map((sys, i) => {
          const anim = s(sys.delay);
          // Stack bottom to top: index 0 is at bottom, index 5 at top
          const blockH = 148;
          const gap = 8;
          const bottomOffset = 16 + i * (blockH + gap);

          return (
            <div key={i} style={{
              position: "absolute",
              bottom: bottomOffset,
              left: 16, right: 16,
              height: blockH,
              opacity: anim,
              transform: `translateY(${interpolate(anim, [0, 1], [24, 0])}px)`,
              background: `${sys.color}12`,
              border: `1px solid ${sys.color}35`,
              borderRadius: 14,
              padding: "16px 18px",
              display: "flex", alignItems: "center", gap: 16,
            }}>
              {sys.logo}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 30, fontWeight: 700, color: "white" }}>
                  {sys.name}
                </div>
                <div style={{ fontSize: 26, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
                  Response appended · {sys.tokens}
                </div>
              </div>
              <div style={{
                width: 10, height: 10, borderRadius: "50%",
                background: sys.color, flexShrink: 0,
              }} />
            </div>
          );
        })}
      </div>

      {/* Bottom label */}
      <div style={{
        position: "absolute",
        bottom: 188,
        left: 60, right: 60,
        textAlign: "center",
        opacity: interpolate(frame, [140, 158], [0, 1], { extrapolateRight: "clamp" }),
        fontSize: 32, fontWeight: 600,
        color: "rgba(255,255,255,0.5)",
        fontStyle: "italic",
      }}>
        "8 slides, exec summary" — buried under 6 enterprise responses
      </div>
    </AbsoluteFill>
  );
};
