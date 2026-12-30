"use client";

import { useRef } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { profile } from "@/data/profile";
import { BrandMark } from "./BrandMark";
export function Portrait() {
  const preview = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="portrait-shell group overflow-hidden">
        <div className="relative aspect-[10/11] w-full overflow-hidden bg-[var(--surface)]">
          {profile.avatar.isAvailable && profile.avatar.src ? (
            <button
              type="button"
              aria-label="Enlarge portrait of Abishek Khanal"
              aria-haspopup="dialog"
              onClick={() => preview.current?.showModal()}
              className="portrait-trigger absolute inset-0 w-full cursor-zoom-in"
            >
              <Image
                src={profile.avatar.src}
                alt={profile.avatar.alt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 740px) calc(100vw - 40px), (max-width: 1000px) 32vw, 348px"
                className="object-cover object-[75%_45%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]  dark:brightness-[0.92] dark:contrast-[1.04]"
              />
              <canvas className="portrait-wave" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/18 via-transparent to-transparent dark:from-[#080d19]/36"
              />
              <span className="expand-badge absolute bottom-4 right-4 rounded-full bg-black/65 p-3 text-white">
                <Expand size={16} aria-hidden />
              </span>
            </button>
          ) : (
            <div className="swiss-grid-pattern flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-3xl font-semibold tracking-[-0.04em] text-[var(--accent)]">
                <BrandMark size={80} />
              </div>
            </div>
          )}
        </div>
      </div>
      {profile.avatar.isAvailable && profile.avatar.src && (
        <dialog
          ref={preview}
          className="portrait-preview"
          aria-label={profile.avatar.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) preview.current?.close();
          }}
        >
          <Image
            src={profile.avatar.src}
            alt={profile.avatar.alt}
            fill
            sizes="(max-width: 960px) 92vw, 900px"
            className="object-contain"
          />
          <button
            type="button"
            aria-label="Close portrait"
            onClick={() => preview.current?.close()}
          >
            <X aria-hidden />
          </button>
        </dialog>
      )}
    </>
  );
}
