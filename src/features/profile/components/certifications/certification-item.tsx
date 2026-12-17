import dayjs from "dayjs";
import { ArrowUpRightIcon, EyeIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

import { getIcon, Icons } from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import type { Certification } from "../../types/certifications";
import { CertificatePreview } from "./certificate-preview";

export function CertificationItem({
  className,
  certification,
}: {
  className?: string;
  certification: Certification;
}) {
  return (
    <div
      className={cn("group/cert relative flex items-center pr-2", className)}
    >
      {certification.issuerLogoURL ? (
        <Image
          src={certification.issuerLogoURL}
          alt={certification.issuer}
          width={32}
          height={32}
          quality={100}
          className="mx-4 flex size-6 shrink-0"
          unoptimized
          aria-hidden
        />
      ) : (
        <div
          className="mx-4 flex size-6 shrink-0 items-center justify-center [&_svg]:size-5 [&_svg]:text-muted-foreground"
          aria-hidden
        >
          {getIcon(certification.issuerIconName) ?? <Icons.certificate />}
        </div>
      )}

      <div className="flex-1 space-y-1 border-l border-dashed border-edge p-4 pr-2">
        <h3 className="leading-snug font-medium text-balance underline-offset-4 group-hover/cert:underline">
          {certification.credentialURL ? (
            // Stretched link: the ::after overlay makes the whole row clickable
            // while still allowing other links (e.g. the certificate preview button) inside it.
            <a
              href={certification.credentialURL}
              target="_blank"
              rel="noopener"
              className="after:absolute after:inset-0"
            >
              {certification.title}
            </a>
          ) : (
            certification.title
          )}
        </h3>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <div>
            <dt className="sr-only">Issued by</dt>
            <dd>
              <span aria-hidden>@</span>
              <span className="ml-0.5">{certification.issuer}</span>
            </dd>
          </div>

          <Separator
            className="data-[orientation=vertical]:h-4"
            orientation="vertical"
          />

          <div>
            <dt className="sr-only">Issued on</dt>
            <dd>
              <time dateTime={dayjs(certification.issueDate).toISOString()}>
                {dayjs(certification.issueDate).format("DD.MM.YYYY")}
              </time>
            </dd>
          </div>

          {certification.localCopyURL && (
            <>
              <Separator
                className="data-[orientation=vertical]:h-4"
                orientation="vertical"
              />

              <CertificatePreview
                src={certification.localCopyURL}
                previewSrc={certification.localCopyPreviewURL}
                title={certification.title}
                issuer={certification.issuer}
              >
                <button
                  type="button"
                  className="relative z-10 inline-flex cursor-pointer items-center gap-1 rounded-sm underline-offset-4 transition-colors outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <EyeIcon className="size-3.5" aria-hidden />
                  View certificate
                  <span className="sr-only"> for {certification.title}</span>
                </button>
              </CertificatePreview>
            </>
          )}
        </div>
      </div>

      {certification.credentialURL && (
        <ArrowUpRightIcon
          className="size-4 text-muted-foreground"
          aria-hidden
        />
      )}
    </div>
  );
}
