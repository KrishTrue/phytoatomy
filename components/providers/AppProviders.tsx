"use client";

import React from "react";
import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { phytoatomyTheme } from "@/themes/phytoatomy";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Theme theme={phytoatomyTheme} mode="light">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
