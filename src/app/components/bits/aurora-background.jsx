/**
 * A quiet, moving backdrop: two aurora washes, a technical grid and a grain
 * layer. Everything animates with transforms/opacity so the page still scrolls
 * smoothly on a phone.
 */
export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas"
    >
      <div className="absolute inset-0 bg-[radial-gradient(85%_60%_at_50%_-12%,rgba(215,255,95,0.13),transparent_62%),radial-gradient(60%_50%_at_100%_8%,rgba(124,232,255,0.08),transparent_60%)]" />
      {/* The radial gradients are already soft. A 64px blur filter on each
          blob forced three oversized texture layers and caused one-frame
          colour tearing while scrolling on Windows GPUs. */}
      <div className="aurora-blob aurora-blob-a absolute -left-[18%] top-[8%] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(circle,rgba(215,255,95,0.16),transparent_62%)]" />
      <div className="aurora-blob aurora-blob-b absolute -right-[14%] top-[28%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(124,232,255,0.13),transparent_64%)]" />
      <div className="aurora-blob aurora-blob-c absolute bottom-[-18%] left-[28%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(255,122,69,0.08),transparent_66%)]" />
      <div className="absolute inset-0 grid-lines opacity-[0.45] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div className="noise absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
