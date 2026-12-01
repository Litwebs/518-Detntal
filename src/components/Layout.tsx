import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ConsultationCTA from "./ConsultationCTA";
import { useLocation } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const showConsultationCTA = !["/", "/free-consultation", "/dental-referral"].includes(pathname.replace(/\/$/, "") || "/");
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}{showConsultationCTA && <ConsultationCTA />}</main>
      <Footer />
    </div>
  );
}
