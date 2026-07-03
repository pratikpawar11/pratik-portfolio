import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import BackToTop from "@/components/BackToTop";
import MouseGlow from "@/components/MouseGlow";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background">
      <MouseGlow />
      <ScrollProgressBar />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}
