import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactSection() {
    const formRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            )
            .then(
                () => {
                    setLoading(false);
                    setStatus({
                        type: "success",
                        message: "MESSAGE TRANSMITTED SUCCESSFULLY.",
                    });
                    formRef.current.reset();
                    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
                },
                (error) => {
                    setLoading(false);
                    setStatus({
                        type: "error",
                        message: "TRANSMISSION FAILED. PLEASE TRY AGAIN.",
                    });
                    console.error("EmailJS Error:", error);
                }
            );
    };

    return (
        <section id="contact" className="py-20 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent font-mono">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-12 flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
                            COMMUNICATION CHANNEL
                        </div>
                        <h2 className="text-3xl font-bold tracking-wide text-white sm:text-3xl">
                            Contact
                        </h2>
                    </div>
                    <div className="hidden text-xs font-bold text-emerald-400 sm:block">
                        ● AVAILABLE FOR OPPORTUNITIES
                    </div>
                </div>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">

                    {/* Left Column: Desktop cards / Mobile icon buttons */}
                    <div className="flex flex-col gap-3 lg:col-span-5 lg:gap-4">
                        <div className="hidden h-full flex-col gap-4 lg:flex">
                            <div className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b0f17] p-6 shadow-lg transition-colors hover:border-slate-700 lg:flex-[0.5] lg:min-h-[220px]">
                                <div>
                                    <div className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                                        EMAIL
                                    </div>
                                    <a
                                        href="mailto:varunshinde04vrn@gmail.com"
                                        className="text-sm font-bold text-slate-100 transition hover:text-emerald-400 sm:text-base"
                                    >
                                        varunshinde04vrn@gmail.com
                                    </a>
                                </div>
                                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                                    <span className="font-bold text-emerald-400">&gt;</span>
                                    <span>send direct msg from side channel</span>
                                </div>
                            </div>

                            <div className="grid flex-1 gap-4 lg:grid-cols-2 lg:grid-rows-1">
                                <a
                                    href="https://github.com/Varun04-pixel"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative block min-h-[140px] overflow-hidden rounded-2xl border border-slate-800/80 bg-cover bg-center bg-no-repeat p-5 shadow-lg transition-colors hover:border-slate-700 bg-[url('https://res.cloudinary.com/dzm2g1ruy/image/upload/v1784728020/Primer_lner9w.jpg')] bg-[length:100%_100%]"
                                >
                                    <div className="pointer-events-none absolute inset-0 bg-slate-950/75 transition-colors group-hover:bg-slate-950/60" />
                                    <div className="relative z-10">
                                        <div className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                            GITHUB
                                        </div>
                                        <div className="text-xs font-bold text-slate-100 transition group-hover:text-emerald-300">
                                            varun_async
                                        </div>
                                    </div>
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/varun-shinde-7340783aa/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative block min-h-[140px] overflow-hidden rounded-2xl border border-slate-800/80 bg-cover bg-center bg-no-repeat p-5 shadow-lg transition-colors hover:border-slate-700 bg-[url('https://res.cloudinary.com/dzm2g1ruy/image/upload/v1784727652/download_2_i9ihnx.jpg')] bg-[length:100%_100%]"
                                >
                                    <div className="pointer-events-none absolute inset-0 bg-slate-950/75 transition-colors group-hover:bg-slate-950/60" />
                                    <div className="relative z-10">
                                        <div className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                            LINKEDIN
                                        </div>
                                        <div className="text-xs font-bold text-slate-100 transition group-hover:text-emerald-300">
                                            Varun Shinde
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:hidden">
                            <a
                                href="mailto:varunshinde04vrn@gmail.com"
                                className="flex items-center justify-center rounded-2xl border border-slate-800/80 bg-[#0b0f17] p-3 text-slate-100 shadow-lg transition hover:border-slate-700 hover:text-indigo-400"
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                            <a
                                href="https://github.com/Varun04-pixel"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center justify-center rounded-2xl border border-slate-800/80 bg-[#0b0f17] p-3 text-slate-100 shadow-lg transition hover:border-slate-700 hover:text-indigo-400"
                            >
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/varun-shinde-7340783aa/"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center justify-center rounded-2xl border border-slate-800/80 bg-[#0b0f17] p-3 text-slate-100 shadow-lg transition hover:border-slate-700 hover:text-indigo-400"
                            >
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12zM5.5 9.5h2.88V18H5.5zM10.9 9.5h2.76v1.16h.04c.38-.72 1.32-1.48 2.72-1.48 2.9 0 3.44 1.9 3.44 4.38V18h-2.88v-7.56h-2.76v1.04h-.04c-.4-.76-1.3-1.56-2.68-1.56-2.8 0-3.2 1.84-3.2 4.24V18H10.9z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="w-full h-full bg-[#0b0f17] border border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                            <div>
                                <div className="text-[11px] text-slate-500 font-semibold tracking-widest uppercase mb-6 pb-3 border-b border-slate-800/80">
                                    SEND MESSAGE
                                </div>

                                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                                    {/* Name Input */}
                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2 flex items-center gap-2">
                                            <span className="text-emerald-400 font-bold">&gt;</span>
                                            <span>NAME</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="from_name"
                                            required
                                            placeholder="your name"
                                            className="w-full bg-[#0b0f17] border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/80 transition-colors"
                                        />
                                    </div>

                                    {/* Email Input */}
                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2 flex items-center gap-2">
                                            <span className="text-emerald-400 font-bold">&gt;</span>
                                            <span>EMAIL</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="from_email"
                                            required
                                            placeholder="your email address"
                                            className="w-full bg-[#0b0f17] border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/80 transition-colors"
                                        />
                                    </div>

                                    {/* Message Input */}
                                    <div>
                                        <label className="block text-xs text-slate-400 mb-2 flex items-center gap-2">
                                            <span className="text-emerald-400 font-bold">&gt;</span>
                                            <span>MESSAGE</span>
                                        </label>
                                        <textarea
                                            name="message"
                                            required
                                            rows="4"
                                            placeholder="write your message here..."
                                            className="w-full bg-[#0b0f17] border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/80 transition-colors resize-none"
                                        ></textarea>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-400 disabled:bg-indigo-900/50 text-white font-bold text-xs tracking-wider transition-colors flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <span>SENDING...</span>
                                        ) : (
                                            <>
                                                <span>SEND MESSAGE</span>
                                                <span>&rarr;</span>
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>

                            {/* Status Toast */}
                            {status.message && (
                                <div
                                    className={`mt-4 p-3 rounded-xl text-xs flex items-center gap-2 ${status.type === "success"
                                        ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                                        : "bg-red-500/10 border border-red-500/30 text-red-400"
                                        }`}
                                >
                                    <span className="font-bold">&gt;</span>
                                    {status.message}
                                </div>
                            )}

                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}