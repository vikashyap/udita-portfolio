"use client";

import React from "react";

export default function LanguageSwitcher() {
    const switchLanguage = (lang: string) => {
        const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
        if (select) {
            select.value = lang;
            select.dispatchEvent(new Event('change'));
        }
    };

    return (
        <div className="fixed top-8 right-8 z-[100] flex gap-2 no-print">
            <button
                onClick={() => switchLanguage('de')}
                className="bg-white/80 backdrop-blur border border-black/5 px-4 py-2 rounded-full text-xs font-bold hover:bg-white transition-all shadow-sm"
            >
                DE
            </button>
            <button
                onClick={() => switchLanguage('en')}
                className="bg-white/80 backdrop-blur border border-black/5 px-4 py-2 rounded-full text-xs font-bold hover:bg-white transition-all shadow-sm"
            >
                EN
            </button>
        </div>
    );
}
