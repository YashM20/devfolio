"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  LockIcon,
  Maximize2Icon,
  Minimize2Icon,
  XIcon,
} from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// Strong ease-out for enter/exit, strong ease-in-out for the on-screen resize.
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

type CertificatePreviewProps = {
  /** Path of the self-hosted file under /public (image or PDF). */
  src: string;
  /** Image to show inline when `src` isn't an image (PDFs don't render inline everywhere). */
  previewSrc?: string;
  title: string;
  issuer: string;
  children: React.ReactNode;
};

export function CertificatePreview({
  src,
  previewSrc,
  title,
  issuer,
  children,
}: CertificatePreviewProps) {
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const windowRef = useRef<HTMLDivElement>(null);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setMaximized(false);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>

      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              />
            </DialogPrimitive.Overlay>

            <div
              className={cn(
                "pointer-events-none fixed inset-0 z-50 flex items-center justify-center",
                !maximized && "p-3 sm:p-6"
              )}
            >
              <DialogPrimitive.Content
                asChild
                forceMount
                aria-describedby={undefined}
                onOpenAutoFocus={(e) => {
                  // Focus the window itself, not the first toolbar button
                  // (that would pop its tooltip as soon as the preview opens).
                  e.preventDefault();
                  windowRef.current?.focus();
                }}
              >
                <m.div
                  ref={windowRef}
                  layout
                  className={cn(
                    "pointer-events-auto flex flex-col overflow-hidden border border-popover-border bg-background shadow-2xl outline-none",
                    maximized
                      ? "h-full w-full"
                      : "h-[min(85svh,860px)] w-full max-w-5xl"
                  )}
                  style={{ borderRadius: maximized ? 0 : 12 }}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    default: { duration: 0.25, ease: EASE_OUT },
                    layout: { duration: 0.3, ease: EASE_IN_OUT },
                  }}
                >
                  <TitleBar
                    src={src}
                    maximized={maximized}
                    onToggleMaximize={() => setMaximized((v) => !v)}
                  />

                  <DialogPrimitive.Title className="sr-only">
                    {title} certificate, issued by {issuer}
                  </DialogPrimitive.Title>

                  <m.div
                    layout="position"
                    className="relative min-h-0 flex-1 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5"
                  >
                    <PreviewBody src={previewSrc ?? src} title={title} />
                  </m.div>
                </m.div>
              </DialogPrimitive.Content>
            </div>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}

function TitleBar({
  src,
  maximized,
  onToggleMaximize,
}: {
  src: string;
  maximized: boolean;
  onToggleMaximize: () => void;
}) {
  const fileName = src.split("/").pop() ?? src;
  const address =
    typeof window === "undefined" ? src : `${window.location.host}${src}`;
  const maximizeLabel = maximized ? "Exit full screen" : "Full screen";

  return (
    <m.div
      layout="position"
      className="flex h-12 shrink-0 items-center gap-2 border-b border-edge px-3 select-none"
      onDoubleClick={(e) => {
        // Like a desktop window: double-clicking the bar toggles full screen.
        if ((e.target as HTMLElement).closest("button, a")) return;
        onToggleMaximize();
      }}
    >
      <div className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-edge px-2.5 font-mono text-xs text-muted-foreground">
        <LockIcon className="size-3 shrink-0" aria-hidden />
        <span className="truncate" title={address}>
          {address}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <SimpleTooltip content="Download">
          <Button variant="outline" size="icon" className="size-8" asChild>
            <a href={src} download={fileName}>
              <DownloadIcon />
              <span className="sr-only">Download</span>
            </a>
          </Button>
        </SimpleTooltip>

        <SimpleTooltip content="Open in new tab">
          <Button variant="outline" size="icon" className="size-8" asChild>
            <a href={src} target="_blank" rel="noopener">
              <ArrowUpRightIcon />
              <span className="sr-only">Open in new tab</span>
            </a>
          </Button>
        </SimpleTooltip>

        <SimpleTooltip content={maximizeLabel}>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={onToggleMaximize}
          >
            {maximized ? <Minimize2Icon /> : <Maximize2Icon />}
            <span className="sr-only">{maximizeLabel}</span>
          </Button>
        </SimpleTooltip>

        <SimpleTooltip content="Close">
          <DialogPrimitive.Close asChild>
            <Button variant="outline" size="icon" className="size-8">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        </SimpleTooltip>
      </div>
    </m.div>
  );
}

function PreviewBody({ src, title }: { src: string; title: string }) {
  if (/\.pdf($|[?#])/i.test(src)) {
    return (
      <object
        data={`${src}#toolbar=0&navpanes=0&view=FitH`}
        type="application/pdf"
        aria-label={`${title} certificate`}
        className="size-full"
      >
        {/* Shown where the browser can't render PDFs inline (e.g. some mobile browsers). */}
        <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
          <p>This browser can&apos;t preview PDFs here.</p>
          <a
            href={src}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4"
          >
            Open the PDF
            <ArrowUpRightIcon className="size-4" aria-hidden />
          </a>
        </div>
      </object>
    );
  }

  return <ImagePreview src={src} title={title} />;
}

function ImagePreview({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="absolute inset-0 p-4 sm:p-8">
      <div
        className={cn(
          "relative size-full rounded-md",
          !loaded && "animate-pulse bg-muted"
        )}
      >
        <Image
          src={src}
          alt={`${title} certificate`}
          fill
          // Serve the original file: a certificate viewer should stay sharp when
          // maximized, and these are only fetched when someone opens the preview.
          unoptimized
          // The dialog is already on screen when this mounts; lazy loading only delays it.
          loading="eager"
          onLoad={() => setLoaded(true)}
          className={cn(
            "object-contain transition-opacity duration-200 ease-out",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    </div>
  );
}
