"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, CheckCircle2, XCircle, ArrowDown } from "lucide-react";
import ContactButtons from "@/components/ContactButtons";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const profileImg = "/ud-profile.png";

export default function PortfolioPage() {
    return (
        <main className="min-h-screen">
            <LanguageSwitcher />

            {/* Hero Section */}
            <section className="bg-bg-lavender px-5 md:px-20 lg:px-32 pt-16 md:pt-24 flex items-center relative overflow-hidden">
                <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex-1 space-y-8 z-10">
                        <header className="space-y-4">
                            <h1 className="heading-lg text-text-primary">
                                Hallo, ich bin <span className="block italic mt-2">Udita.</span>
                            </h1>
                            <p className="text-xl md:text-2xl font-medium text-text-primary/70 max-w-3xl leading-relaxed">
                                Professionelle Sozialarbeiterin (MSW) für spezialisierte Betreuung und Begleitung von Familien in Berlin. Aktuell bin ich für Kinderbetreuung mit flexiblen Zeiten verfügbar (Honorierung auf Verhandlungsbasis).
                                <span className="block mt-4">
                                    Mit über vier Jahren Erfahrung in Berlin bringe ich Engagement und Zuverlässigkeit in jede Familie ein. Ursprünglich aus Indien, spreche ich fließend Englisch und Hindi und stelle auf Anfrage gerne Referenzschreiben zur Verfügung.
                                </span>
                                <span className="block mt-4">
                                    Ergänzend zur Kinderbetreuung stehe ich als Begleiterin für Senioren zur Verfügung, unterstütze im Alltag, bei Terminen und sorge für eine aufmerksame, herzliche Betreuung.
                                </span>
                            </p>
                        </header>

                        <div className="flex flex-wrap items-center gap-5">
                            <HeroButton label="Gemeinsam arbeiten" href="#approach" />
                            <HeroButton label="Childcare" href="#childcare" isSecondary />
                            <HeroButton label="Senior Care" href="#seniorcare" isSecondary />
                        </div>
                    </div>

                    <div className="relative w-full lg:w-[650px] aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
                        <Image
                            src={profileImg}
                            alt="Udita Saikia"
                            fill
                            className="object-cover scale-105"
                            priority
                        />
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 animate-bounce hidden lg:block">
                    <ArrowDown size={32} />
                </div>
            </section>

            {/* Approach Section */}
            <section id="approach" className="bg-bg-beige section-padding scroll-mt-10">
                <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16 items-stretch">
                    <div className="lg:col-span-5 bg-bg-lavender p-8 md:p-12 rounded-[3.5rem] flex flex-col justify-center shadow-lg text-text-primary">
                        <h2 className="heading-md mb-4">Lass uns sprechen</h2>
                        <p className="text-xl opacity-80 mb-8 font-medium">
                            I am available for an initial conversation to understand your family's needs.
                        </p>
                        <div className="bg-white/95 backdrop-blur p-6 rounded-[2.5rem] w-full shadow-inner">
                            <ContactButtons />
                        </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-center space-y-10 lg:pl-10">
                        <h2 className="heading-lg">Mein Ansatz</h2>

                        <div className="grid md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <div className="w-12 h-12 rounded-full bg-service-green-dark/10 flex items-center justify-center text-service-green-dark">
                                    <span className="font-bold">01</span>
                                </div>
                                <h3 className="text-2xl font-bold uppercase tracking-widest text-service-green-dark">Empathisch</h3>
                                <p className="text-lg text-text-secondary leading-relaxed">
                                    With my Master's in Social Work (MSW), I bring professional empathy and therapeutic understanding to every engagement, ensuring your loved ones feel truly seen.
                                </p>
                            </div>
                            <div className="space-y-6">
                                <div className="w-12 h-12 rounded-full bg-service-green-dark/10 flex items-center justify-center text-service-green-dark">
                                    <span className="font-bold">02</span>
                                </div>
                                <h3 className="text-2xl font-bold uppercase tracking-widest text-service-green-dark">Verlässlich</h3>
                                <p className="text-lg text-text-secondary leading-relaxed">
                                    Reliability is the foundation of care. I provide consistent, high-trust support that allows families to find peace of mind and focus on their own well-being.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Childcare Section */}
            <section id="childcare" className="bg-white section-padding scroll-mt-20">
                <ScopeOfService
                    category="CHILDCARE SPECIALIST"
                    title="Care for Children"
                    intro="Professional engagement designed to foster growth and creativity in a safe environment."
                    items={[
                        { label: "Creative Engagement", sub: "Reading, games, and artistic activities" },
                        { label: "Educational Support", sub: "Homework help and school preparation" },
                        { label: "Healthy Meal Prep", sub: "Nutritious cooking and snack prep" },
                        { label: "Outdoor Supervision", sub: "Active park visits and playground time" },
                        { label: "Routine Stability", sub: "Consistent evening and bedtime routines" },
                        { label: "Mindful Care", sub: "A watchful and professional presence" }
                    ]}
                    disclaimers={[
                        { label: "Medical Support", sub: "Not a pediatric nursing agency" },
                        { label: "Housekeeping", sub: "Focus is primarily on child-related tasks" },
                        { label: "Subject Tutoring", sub: "Educational support, not formal tutoring" },
                        { label: "Night Monitoring", sub: "Daytime and evening care focus" }
                    ]}
                    theme="green"
                />
            </section>

            {/* Senior Care Section */}
            <section id="seniorcare" className="bg-[#F4F4F4] section-padding scroll-mt-20">
                <ScopeOfService
                    category="SENIOR COMPANIONSHIP"
                    title="Care for Seniors"
                    intro="Dedicated daily assistance and companionship to maintain independence and happiness."
                    items={[
                        { label: "Companionship", sub: "Mental stimulation and active conversation" },
                        { label: "Mobility Support", sub: "Accompaniment to appointments and cafes" },
                        { label: "Household Help", sub: "Practical assistance within the home" },
                        { label: "Daily Organization", sub: "Managing schedules and reminders" },
                        { label: "Safety Presence", sub: "Monitoring and ensuring a secure environment" },
                        { label: "Compassionate Care", sub: "Personalized attention and dignity" }
                    ]}
                    disclaimers={[
                        { label: "Medical Nursing", sub: "Bandages, injections, or clinical tasks" },
                        { label: "Personal Hygiene", sub: "Intimate care or clinical lifting" },
                        { label: "Medication Admin", sub: "Professional clinical administration" },
                        { label: "24/7 Monitoring", sub: "Scheduled shift-based companionship" }
                    ]}
                    legal="Legal notice: Udita Saikia operates as an independent Everyday Companion (Alltagsbegleiter) under applicable local law."
                    theme="red"
                />
            </section>

            {/* FAQ Section */}
            <section className="bg-bg-beige section-padding-last px-4">
                <div className="max-w-[1200px] mx-auto space-y-10 text-center">
                    <h2 className="heading-lg uppercase tracking-widest opacity-5">Questions</h2>

                    <div className="grid lg:grid-cols-2 gap-12 items-start text-left">
                        <div className="space-y-0 border-t border-text-primary/10">
                            <FaqItem
                                question="Where are you based?"
                                answer="I live in Tegel, but I am flexible and available to support families throughout all of Berlin."
                            />
                            <FaqItem
                                question="What are your rates?"
                                answer="My rates are personalized based on the level of care and frequency required. Let's discuss your specific needs."
                            />
                            <FaqItem
                                question="Are references available?"
                                answer="Yes, I can provide professional references from families I've supported in Berlin upon request."
                            />
                        </div>
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-xl border border-black/5 bg-white/50">
                            <Image
                                src="/faq-concept.png"
                                alt="Questions and support concept"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white py-16 px-8 md:px-20 text-center border-t border-black/5">
                <div className="space-y-6">
                    <div className="text-xl font-bold tracking-tight uppercase">Udita Saikia</div>
                    <p className="text-sm opacity-50 tracking-[0.4em] uppercase">Berlin • MSW Social Worker • Care Specialist</p>
                </div>
            </footer>

        </main>
    );
}


function HeroButton({ label, href, isSecondary }: { label: string, href: string, isSecondary?: boolean }) {
    return (
        <a
            href={href}
            className={`
            py-6 px-12 rounded-full text-lg font-bold transition-all duration-300 shadow-xl
            ${isSecondary
                    ? 'bg-white text-text-primary hover:bg-white/80'
                    : 'bg-accent-pink text-text-primary hover:scale-[1.02] active:scale-95'}
          `}
        >
            {label}
        </a>
    );
}

function ScopeOfService({ category, title, intro, items, disclaimers, legal, theme }: any) {
    const isGreen = theme === 'green';
    return (
        <div className="max-w-[1300px] mx-auto">
            <div className="text-center mb-12 space-y-3">
                <span className={`text-sm font-black uppercase tracking-[0.5em] ${isGreen ? 'text-service-green-dark' : 'text-service-red-dark'}`}>
                    {category}
                </span>
                <h3 className="heading-md">{title}</h3>
                <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    {intro}
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Provided Card */}
                <div className={`${isGreen ? 'bg-service-green border-service-green-dark/10' : 'bg-white border-black/5'} border rounded-[3.5rem] p-12 md:p-16 shadow-sm`}>
                    <div className="flex items-center gap-5 mb-12">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${isGreen ? 'bg-service-green-dark' : 'bg-text-primary'}`}>
                            <CheckCircle2 size={24} />
                        </div>
                        <h4 className="text-3xl font-bold">What I Provide</h4>
                    </div>
                    <ul className="grid sm:grid-cols-1 gap-8">
                        {items.map((item: any, i: number) => (
                            <li key={i} className="flex items-start gap-4">
                                <CheckCircle2 size={20} className={`${isGreen ? 'text-service-green-dark' : 'text-text-primary'} mt-0.5 shrink-0`} />
                                <div className="space-y-1">
                                    <span className="block text-xl font-bold text-text-primary leading-tight">{item.label}</span>
                                    <span className="text-base opacity-60 block leading-tight">{item.sub}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Disclaimer Card */}
                <div className="bg-service-red border-service-red-dark/10 border rounded-[3.5rem] p-12 md:p-16 shadow-sm">
                    <div className="flex items-center gap-5 mb-12">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-service-red-dark">
                            <XCircle size={24} />
                        </div>
                        <h4 className="text-3xl font-bold">Scope Notice</h4>
                    </div>
                    <ul className="grid sm:grid-cols-1 gap-8 mb-12">
                        {disclaimers.map((item: any, i: number) => (
                            <li key={i} className="flex items-start gap-4 opacity-80">
                                <XCircle size={20} className="text-service-red-dark mt-0.5 shrink-0" />
                                <div className="space-y-1">
                                    <span className="block text-xl font-bold text-text-primary leading-tight">{item.label}</span>
                                    <span className="text-base opacity-60 block leading-tight">{item.sub}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {legal && (
                        <div className="mt-auto bg-white/50 p-6 rounded-2xl border border-black/5 text-sm opacity-50 italic">
                            {legal}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function FaqItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-text-primary/10 py-10">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full text-left group"
            >
                <span className="text-2xl font-bold tracking-tight group-hover:opacity-60 transition-opacity">{question}</span>
                <div className="w-8 h-8 rounded-full border border-text-primary/20 flex items-center justify-center group-hover:bg-text-primary group-hover:text-white transition-all">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="pt-8 text-xl text-text-secondary max-w-3xl leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
