import React from "react";

type LogoProps = { size?: number };

const IconWrap: React.FC<{ bg: string; size: number; children: React.ReactNode }> = ({
  bg, size, children,
}) => (
  <div style={{
    width: size, height: size,
    borderRadius: size * 0.22,
    background: bg,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
  }}>
    {children}
  </div>
);

export const SnowflakeLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.6;
  const c = size / 2;
  return (
    <IconWrap bg="#29B5E8" size={size}>
      <svg width={s} height={s} viewBox="0 0 40 40">
        {/* Main cross */}
        <line x1="20" y1="2" x2="20" y2="38" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <line x1="2" y1="20" x2="38" y2="20" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <line x1="6" y1="6" x2="34" y2="34" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <line x1="34" y1="6" x2="6" y2="34" stroke="white" strokeWidth="4" strokeLinecap="round" />
        {/* Branch tips */}
        <line x1="20" y1="2" x2="15" y2="8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="20" y1="2" x2="25" y2="8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="20" y1="38" x2="15" y2="32" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="20" y1="38" x2="25" y2="32" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="2" y1="20" x2="8" y2="15" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="2" y1="20" x2="8" y2="25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="38" y1="20" x2="32" y2="15" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="38" y1="20" x2="32" y2="25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        {/* Center dot */}
        <circle cx="20" cy="20" r="3.5" fill="white" />
      </svg>
    </IconWrap>
  );
};

export const SalesforceLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.68;
  return (
    <IconWrap bg="#00A1E0" size={size}>
      <svg width={s} height={s} viewBox="0 0 50 40">
        {/* Salesforce cloud */}
        <path
          d="M20,32 C14,32 9,27 9,21 C9,15 14,10 20,10 C22,7 25,5 29,5 C35,5 40,10 40,16 C43,17 46,20 46,24 C46,28 43,32 39,32 Z"
          fill="white"
        />
      </svg>
    </IconWrap>
  );
};

export const ServiceNowLogo: React.FC<LogoProps> = ({ size = 48 }) => (
  <IconWrap bg="#62D84E" size={size}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 44 30">
      <text x="22" y="22" textAnchor="middle" fill="white"
        fontSize="16" fontWeight="800" fontFamily="Arial, sans-serif"
        letterSpacing="1">
        NOW
      </text>
    </svg>
  </IconWrap>
);

export const SharePointLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.62;
  return (
    <IconWrap bg="#0078D4" size={size}>
      <svg width={s} height={s} viewBox="0 0 40 40">
        <circle cx="20" cy="14" r="12" fill="rgba(255,255,255,0.25)" />
        <circle cx="26" cy="26" r="10" fill="rgba(255,255,255,0.5)" />
        <circle cx="16" cy="28" r="10" fill="white" />
        <text x="16" y="33" textAnchor="middle" fill="#0078D4"
          fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif">
          S
        </text>
      </svg>
    </IconWrap>
  );
};

export const WorkdayLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.62;
  return (
    <IconWrap bg="#F36F21" size={size}>
      <svg width={s} height={s} viewBox="0 0 40 40">
        {/* Workday abstract "W" / circular mark */}
        <circle cx="20" cy="20" r="16" fill="rgba(255,255,255,0.2)" />
        <path d="M11,14 L15,26 L20,18 L25,26 L29,14" fill="none"
          stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </IconWrap>
  );
};

export const TableauLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.62;
  return (
    <IconWrap bg="#1F3864" size={size}>
      <svg width={s} height={s} viewBox="0 0 40 40">
        {/* Simplified Tableau cross of bars */}
        <rect x="17" y="4" width="6" height="14" rx="2" fill="#E8762D" />
        <rect x="17" y="22" width="6" height="14" rx="2" fill="#E8762D" />
        <rect x="4" y="17" width="14" height="6" rx="2" fill="white" />
        <rect x="22" y="17" width="14" height="6" rx="2" fill="white" />
        <rect x="17" y="17" width="6" height="6" rx="1" fill="#E8762D" />
      </svg>
    </IconWrap>
  );
};

export const PowerPointLogo: React.FC<LogoProps> = ({ size = 48 }) => {
  const s = size * 0.62;
  return (
    <IconWrap bg="#D04423" size={size}>
      <svg width={s} height={s} viewBox="0 0 40 40">
        <rect x="6" y="6" width="28" height="28" rx="4" fill="rgba(255,255,255,0.2)" />
        <text x="20" y="28" textAnchor="middle" fill="white"
          fontSize="22" fontWeight="800" fontFamily="Arial, sans-serif">
          P
        </text>
      </svg>
    </IconWrap>
  );
};
