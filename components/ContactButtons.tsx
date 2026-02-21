"use client";

import React from "react";
import { MessageCircle, Send, Download, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactButtons() {
  const phoneNumber = "4915566433601";

  const handleContact = (type: "whatsapp" | "telegram") => {
    if (type === "whatsapp") {
      window.open(`https://wa.me/${phoneNumber}`, "_blank");
    } else if (type === "telegram") {
      window.open(`https://t.me/+${phoneNumber}`, "_blank");
    }
  };

  const handleLinkedin = () => {
    window.open("https://www.linkedin.com/in/udita-saikia-a68770b6/", "_blank");
  };

  const generateVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Udita Saikia
ORG:Professional Caregiver
TITLE:Social Worker (MSW)
TEL;TYPE=CELL,VOICE:+4915566433601
EMAIL:udita.saikia@outlook.com
URL:https://udita-portfolio.app
NOTE:Professional Social Worker (MSW) providing childcare and senior care in Berlin.
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Udita_Saikia_Contact.vcf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      <ContactButton
        label="WhatsApp"
        icon={<MessageCircle size={20} />}
        onClick={() => handleContact("whatsapp")}
        brandColor="bg-[#25D366] hover:bg-[#20bd5a]"
      />
      <ContactButton
        label="Telegram"
        icon={<Send size={20} />}
        onClick={() => handleContact("telegram")}
        brandColor="bg-[#0088cc] hover:bg-[#0077b5]"
      />
      <ContactButton
        label="LinkedIn"
        icon={<Linkedin size={20} />}
        onClick={handleLinkedin}
        brandColor="bg-[#0077B5] hover:bg-[#006396]"
      />
      <ContactButton
        label="Save vCard"
        icon={<Download size={20} />}
        onClick={generateVCard}
        brandColor="bg-text-primary hover:bg-black"
      />
    </div>
  );
}

function ContactButton({ label, icon, onClick, brandColor }: { label: string, icon: React.ReactNode, onClick: () => void, brandColor: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex items-center justify-center gap-3 py-4 px-6 rounded-2xl text-white font-bold border border-black/5 shadow-md transition-all ${brandColor}`}
    >
      <span className="opacity-90">{icon}</span>
      <span className="text-base">{label}</span>
    </motion.button>
  );
}
