
import { Phone } from "lucide-react";
import { siteData } from "../data/siteData";

export default function FloatingContact() {
  return (
    <a
      href={`tel:${siteData.phoneLink}`}
      aria-label="Call Apex Home Services"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#2675ff] text-white shadow-xl shadow-blue-500/30 grid place-items-center hover:bg-blue-700 hover:scale-110 transition-all"
    >
      <Phone size={23} />
    </a>
  );
}
