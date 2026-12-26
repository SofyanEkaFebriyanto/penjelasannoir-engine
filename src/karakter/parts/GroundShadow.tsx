import React from "react";

/** BAYANGAN TANAH — mengecil dan memudar saat badan terangkat (bodyY negatif). */
export const GroundShadow: React.FC<{ bodyY?: number }> = ({ bodyY = 0 }) => (
  <ellipse
    cx={200}
    cy={550}
    rx={Math.max(50, 98 + bodyY * 0.8)}
    ry={10}
    fill="#000000"
    opacity={Math.max(0.04, 0.13 + bodyY * 0.0015)}
  />
);
