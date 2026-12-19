"use client";

import React from "react";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import RollingButtonLabel from "@/components/ui/RollingButtonLabel";

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 10h12m0 0l-4-4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroCta() {
  return (
    <Button
      variant="cream"
      size="lg"
      href="#shop"
      label="Shop by Need"
      className="group animate-hero-cta mt-1"
      endContent={
        <Icon
          icon={ArrowRightIcon}
          size="sm"
          className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-move)] group-hover:translate-x-1"
        />
      }
    >
      <RollingButtonLabel text="Shop by Need" />
    </Button>
  );
}
