import React from 'react';

export default function Header({ dark, onToggleDark, t }) {
  const S = {
    hdr: { background: t.hdr, borderBottom: `1px solid ${t.border}`, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 },
    logo: { fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: t.accent },
    sub: { fontSize: 11, color: t.sub, marginTop: 2 },
    tgl: { background: dark ? '#1a3224' : '#d1f0e0', border: 'none', borderRadius: 20, padding: '7px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: t.accent, fontWeight: 600, fontSize: 12, transition: 'all .2s' },
  };

  return (
    <header style={S.hdr}>
      <div>
        <div style={S.logo}>🌿 ZameenAI</div>
        <div style={S.sub}>Smart Soil Advisor for Farmers</div>
      </div>
      <button style={S.tgl} onClick={onToggleDark}>
        {dark ? '☀️ Roshni' : '🌙 Raat'}
      </button>
    </header>
  );
}
