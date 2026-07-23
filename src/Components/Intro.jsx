import Msg from "./Msg";
import Typewriter from 'typewriter-effect';

export default function Intro() {
    return (
        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16">

            {/* --- LEFT COLUMN: INTRO TEXT --- */}
            <div className="mx-auto max-w-xl text-center pointer-events-none lg:mx-0 lg:text-left">
                <p className="mb-2 text-base font-semibold tracking-[0.25em] text-emerald-400 uppercase sm:text-lg">
                    Hello visitor
                </p>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                    I'm <span className="text-emerald-400">Varun</span>
                </h1>
                <div className="mt-3 sm:mt-4" style={{ fontSize: '20px', fontWeight: '700' }}>
                    <Typewriter
                        options={{
                            strings: ['Digital Forensics', 'MERN Stack Enthusiast', 'Cybersecurity Explorer', 'Comp. Science Student'],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base lg:text-xl">
                    A Computer Science student driven by curiosity and continuous learning.
                    Exploring MERN Stack, Cybersecurity, Electronics and innovative web technologies.
                </p>

                <div className="mt-6 flex flex-col gap-3 pointer-events-auto sm:mt-8 sm:flex-row">
                    <a
                        href="#about"
                        className="rounded-xl bg-emerald-500/20 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500 sm:px-6 sm:text-base"
                    >
                        {"$"} About Me
                    </a>
                    <a
                        href="#projects"
                        className="rounded-xl border bg-emerald-950/50 border-emerald-500/40 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-emerald-900 sm:px-6 sm:text-base"
                    >
                        View my Work
                    </a>
                </div>
            </div>

            {/* --- RIGHT COLUMN: CHAT BOX (WRAPS BOTH MESSAGES TOGETHER) --- */}
            <Msg />

        </div>
    )
}