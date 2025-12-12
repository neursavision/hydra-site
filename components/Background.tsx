import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
      {/* 1. Vazio Profundo */}
      <div className="absolute inset-0 bg-black" />
      
      {/* 2. Textura de Ruído (Noise) */}
      <div className="noise-overlay"></div>

      {/* 3. Grid Perspectiva (Chão Infinito) */}
      <div className="grid-floor"></div>

      {/* 4. Núcleo Holográfico 3D */}
      <div className="ai-core-container">
          <div className="holo-ring ring-outer"></div>
          <div className="holo-ring ring-middle"></div>
          <div className="holo-ring ring-inner"></div>
          <div className="core-center"></div>
      </div>

      {/* 5. Linha de Scan Única (Diagnóstico Inicial) */}
      <div className="scan-line"></div>

      {/* 6. Vinheta Focada */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_85%)]"></div>
    </div>
  );
};

export default Background;