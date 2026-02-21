"use client";

import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function FlyerPage() {
    // Fix hydration: Start with a stable default, then update on client
    const [baseUrl, setBaseUrl] = useState("udita-portfolio.app");
    const [fullUrl, setFullUrl] = useState("https://udita-portfolio.app/portfolio");

    useEffect(() => {
        if (typeof window !== "undefined") {
            const origin = window.location.origin;
            setFullUrl(`${origin}/portfolio`);
            setBaseUrl(window.location.hostname);
        }
    }, []);

    return (
        <div className="min-h-screen bg-[#F8F6F2] py-12 px-4 sm:px-12 selection:bg-black selection:text-white print:p-0 print:bg-white">
            <LanguageSwitcher />

            {/* Main Flyer Container */}
            <div id="flyer-content" className="max-w-[850px] mx-auto bg-white p-8 md:p-16 flex flex-col items-center justify-between min-h-[95vh] relative shadow-2xl rounded-[2.5rem] border border-black/5 print:shadow-none print:border-none print:rounded-none print:p-8 print:w-full print:min-h-screen print:mx-0">

                {/* Header Card */}
                <div className="bg-[#BAB6C2] w-full p-10 rounded-[2rem] text-center mb-10 print:mb-8 print:p-8">
                    <h1 className="text-5xl md:text-7xl font-bold italic mb-3 leading-tight tracking-tight print:text-5xl">
                        Hallo, ich bin Udita.
                    </h1>
                    <div className="text-lg font-bold tracking-[0.2em] uppercase opacity-60">
                        Professionelle Betreuung • Berlin
                    </div>
                </div>

                {/* Content Section */}
                <section className="text-center w-full px-4 mb-10 print:mb-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight print:mb-6 print:text-3xl">
                        Kinder- & Seniorenbetreuung
                    </h2>

                    <div className="grid grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto print:mb-8 print:gap-6">
                        <div className="text-left space-y-3">
                            <h3 className="text-xs font-black uppercase tracking-widest opacity-40">Kinderbetreuung</h3>
                            <p className="text-lg font-bold leading-snug">
                                4+ Jahre Erfahrung <br />
                                Master Soziale Arbeit <br />
                                Kreativ & Zuverlässig
                            </p>
                        </div>
                        <div className="text-left space-y-3">
                            <h3 className="text-xs font-black uppercase tracking-widest opacity-40">Seniorenhilfe</h3>
                            <p className="text-lg font-bold leading-snug">
                                Alltagsbegleitung <br />
                                Einkaufshilfe <br />
                                Einfühlsame Betreuung
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#F4C7C3] py-6 px-10 rounded-2xl inline-block shadow-sm print:py-4 print:px-8">
                        <p className="text-xl font-bold italic">
                            Verfügbar in ganz Berlin
                        </p>
                    </div>
                </section>

                {/* QR Section */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full pt-10 border-t border-black/5 print:pt-6 print:gap-8">
                    <div className="text-center md:text-left">
                        <p className="text-2xl font-black uppercase leading-[0.9] mb-3 tracking-tighter italic print:text-xl">
                            Scan für <br /> Referenzen & <br /> Kontakt
                        </p>
                        <div className="text-[#C5B98A] text-xl font-bold tracking-widest print:text-lg">
                            {baseUrl}
                        </div>
                    </div>

                    <div className="shrink-0 p-3 bg-[#F8F6F2] rounded-2xl border border-black/5 print:p-2">
                        <QRCodeSVG
                            value={fullUrl}
                            size={160}
                            level="H"
                            includeMargin={false}
                        />
                    </div>
                </div>

                <footer className="mt-12 text-[10px] font-bold uppercase tracking-[0.4em] opacity-20 print:mt-6">
                    Udita Saikia • MSW Sozialarbeiterin • Aus Berlin-Tegel
                </footer>
            </div>

            {/* Print Button - hidden strictly on print */}
            <div className="print:hidden fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
                <button
                    onClick={() => window.print()}
                    className="bg-[#1A1A1A] text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
                >
                    Flyer drucken
                </button>
            </div>

            <style jsx global>{`
                @media print {
                    @page {
                        margin: 0;
                        size: portrait;
                    }
                    body * {
                        visibility: hidden;
                    }
                    #flyer-content, #flyer-content * {
                        visibility: visible;
                    }
                    #flyer-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100% !important;
                        height: 100% !important;
                        margin: 0 !important;
                        padding: 1.5cm !important;
                        border: none !important;
                        box-shadow: none !important;
                        background: white !important;
                        visibility: visible !important;
                    }
                    * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    /* Aggressively hide Google Translate UI in print */
                    .goog-te-banner-frame, 
                    .goog-te-banner,
                    .skiptranslate,
                    #google_translate_element,
                    .goog-te-balloon-frame,
                    .goog-te-menu-value,
                    .goog-te-menu-frame,
                    .goog-te-spinner-pos,
                    iframe[class*="goog-te-banner-frame"] {
                        display: none !important;
                        visibility: hidden !important;
                        height: 0 !important;
                        width: 0 !important;
                        opacity: 0 !important;
                    }
                    body {
                        top: 0 !important;
                        position: static !important;
                        margin-top: 0 !important;
                    }
                    html {
                        margin-top: 0 !important;
                    }
                }
            `}</style>
        </div>
    );
}
