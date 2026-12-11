import dayjs from "dayjs";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

import { getIcon, Icons } from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import type { Certification } from "../../types/certifications";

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
            // while still allowing other links (e.g. the saved copy) inside it.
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

              <a
                href={certification.localCopyURL}
                target="_blank"
                rel="noopener"
                className="relative z-10 underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Saved copy
                <span className="sr-only"> of {certification.title}</span>
              </a>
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
