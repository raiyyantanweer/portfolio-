import Image from "next/image";

interface DeviceFrameProps {
  src: string;
  alt: string;
  label?: string;
}

/**
 * Rounded neo-brutalist laptop-style screenshot frame with thick outline and hard shadow.
 */
export function DeviceFrame({ src, alt, label }: DeviceFrameProps) {
  return (
    <div className="overflow-hidden rounded-[16px] border-2 border-[var(--line)] bg-[var(--surface)] shadow-[4px_4px_0_var(--line)]">
      {/* Top browser/laptop bezel */}
      <div className="flex items-center justify-between border-b-2 border-[var(--line)] bg-[var(--bg)] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--accent)]" />
          <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--surface)]" />
          <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--surface)]" />
        </div>
        {label && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {label}
          </span>
        )}
      </div>

      {/* Screen viewport */}
      <div className="bg-[var(--surface)]">
        <Image
          src={src}
          alt={alt}
          width={1535}
          height={864}
          sizes="(max-width: 800px) 100vw, 480px"
          className="block aspect-[16/9] h-auto w-full object-contain bg-[var(--surface)]"
        />
      </div>

      {/* Bottom laptop chin */}
      <div
        aria-hidden="true"
        className="flex h-3.5 items-center justify-center border-t-2 border-[var(--line)] bg-[var(--bg)]"
      >
        <span className="h-1 w-12 rounded-full bg-[var(--line)]/30" />
      </div>
    </div>
  );
}
