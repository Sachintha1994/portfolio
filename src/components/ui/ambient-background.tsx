"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle radial dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top-left indigo/purple orb */}
      <div className="animate-blob absolute -top-32 -left-24 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-purple-500/15" />

      {/* Top-right cyan/blue orb */}
      <div className="animate-blob animation-delay-2000 absolute top-1/4 -right-24 h-96 w-96 rounded-full bg-gradient-to-bl from-cyan-400/25 via-sky-500/20 to-transparent blur-3xl dark:from-cyan-400/15 dark:via-blue-500/15" />

      {/* Bottom-center fuchsia/violet orb */}
      <div className="animate-blob animation-delay-4000 absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-gradient-to-tr from-fuchsia-500/20 via-violet-500/20 to-transparent blur-3xl dark:from-fuchsia-500/15 dark:via-violet-500/15" />
    </div>
  );
}
