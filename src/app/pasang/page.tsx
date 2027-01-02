import type { Metadata } from "next";
import { Brand } from "@/components/brand";
import { InstallGuide } from "./install-guide";

export const metadata: Metadata = { title: "Pasang THR di iPhone" };

export default function InstallPage() {
  return (
    <main className="page">
      <Brand />
      <InstallGuide />
    </main>
  );
}
