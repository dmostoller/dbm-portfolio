"use client";

interface CRTOverlayProps {
  showScanlines?: boolean;
  showVignette?: boolean;
  showScanlineBar?: boolean;
}

export default function CRTOverlay({
  showScanlines = true,
  showVignette = true,
  showScanlineBar = true,
}: CRTOverlayProps) {
  return (
    <>
      {showScanlines && <div className="crt-scanlines" aria-hidden="true" />}
      {showScanlineBar && (
        <div className="crt-scanline-bar" aria-hidden="true" />
      )}
      {showVignette && <div className="crt-vignette" aria-hidden="true" />}
    </>
  );
}
