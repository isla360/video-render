import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const DemoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titlePop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 25% 20%, #1e1b4b 0%, #090d1a 60%, #05070e 100%)",
        color: "#f8fafc",
        fontFamily: '"Noto Sans Arabic", "Noto Sans", system-ui, sans-serif',
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          padding: "16px 36px",
          borderRadius: 999,
          border: "2px solid rgba(168, 85, 247, 0.65)",
          background: "rgba(15, 23, 42, 0.8)",
          color: "#d8b4fe",
          fontSize: 32,
          fontWeight: 700,
          marginBottom: 42,
        }}
      >
        Remotion · React Engine
      </div>

      <h1
        dir="rtl"
        style={{
          fontSize: 88,
          lineHeight: 1.3,
          fontWeight: 800,
          textAlign: "center",
          transform: `scale(${0.85 + titlePop * 0.15})`,
          margin: 0,
        }}
      >
        صناعة الفيديو بالكود
      </h1>

      <p
        style={{
          marginTop: 28,
          fontSize: 40,
          color: "#94a3b8",
          opacity: subtitleOpacity,
        }}
      >
        isla360/video-render · 1080×1920
      </p>

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 110,
          height: 14,
          borderRadius: 999,
          background: "rgba(148, 163, 184, 0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: "linear-gradient(90deg, #8b5cf6, #38bdf8)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
