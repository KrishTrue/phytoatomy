import type { Metadata } from "next";
import React from "react";
import MedicinesSection from "@/components/sections/MedicinesSection";

export const metadata: Metadata = {
  title: "All Formulations | Phytoatomy",
  description:
    "Explore all Phyto Signature Ayurvedic formulations crafted for digestion, immunity, circulation, respiratory care, and hormonal balance.",
};

export default function MedicinesPage() {
  return <MedicinesSection mode="catalog" />;
}
