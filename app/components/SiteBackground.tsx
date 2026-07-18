"use client";

export default function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.3_0.06_245),transparent_55%)]" />

      <div className="orb-a absolute -top-32 left-[10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.12_245_/_0.22),transparent_65%)] blur-3xl" />
      <div className="orb-b absolute top-[35%] -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,oklch(0.45_0.1_230_/_0.2),transparent_65%)] blur-3xl" />
      <div className="orb-c absolute -bottom-40 left-[25%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,oklch(0.4_0.08_260_/_0.16),transparent_65%)] blur-3xl" />

      <div className="bg-grid absolute inset-0" />
      <div className="bg-noise absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.1_0.02_250_/_0.85)_100%)]" />
    </div>
  );
}
