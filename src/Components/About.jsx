export default function About() {
    return (
        <div id="about" className="min-h-screen bg-emerald-950/6 px-4 py-16 sm:px-12 md:px-16 lg:px-24 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-8 text-3xl font-bold sm:mb-10"><span className="text-emerald-400">//</span> About Me</h2>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="w-full rounded-2xl border border-emerald-800/80 bg-emerald-900/70 p-3 shadow-2xl lg:col-span-8">
                        <div style={{ backgroundColor: "#020618" }} className="mockup-browser w-full border border-base-300 shadow-2xl">
                            <div className="mockup-browser-toolbar">
                                <div className="input border border-base-300">https://varun-async-portfolio.vercel.app/#about</div>
                            </div>
                            <div className="flex min-h-72 flex-col justify-center space-y-3 border-t border-base-300 p-4 sm:min-h-96 sm:space-y-4 sm:p-8 lg:p-10">
                                <p className="text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                                    Hey, I'm Varun! I'm someone who's bound towards technology and enjoys spending hours building things that I find interesting. I started coding out of curiosity, and over time it became something I genuinely enjoy doing every day.
                                </p>
                                <p className="text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                                    I'm passionate about Full-Stack Development and Cybersecurity. I enjoy experimenting with new technologies, and understanding how things work behind the scenes. Whether it's building a MERN stack project, learning a new concept in JavaScript, learning electronics or exploring cybersecurity tools, I enjoy the process of learning and improving.
                                </p>
                                <p className="hidden text-sm leading-relaxed text-slate-300 sm:block sm:text-base lg:text-lg">
                                    Apart from tech, I'm lazy but enjoy challenging myself to stay disciplined and consistent in whatever I do. I'm a big believer in continuous learning and trying new things, even if they're outside my comfort zone.
                                </p>
                                <p className="hidden text-sm leading-relaxed text-slate-300 sm:block sm:text-base lg:text-lg">
                                    For me, coding isn't just about writing programs—it's about creating, solving problems, and having fun while learning something new every day.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:col-span-4">
                        <div className="mockup-code w-full border border-slate-800 bg-[#020618] text-sm font-mono shadow-2xl">
                            <pre data-prefix="$"><code>npm i Curiosity</code></pre>
                            <pre data-prefix=">" className="text-warning"><code>installing...</code></pre>
                            <pre data-prefix=">" className="text-success"><code>Done!</code></pre>

                            <pre data-prefix="$" className="mt-2"><code>npm i Cybersecurity</code></pre>
                            <pre data-prefix=">" className="text-red-500"><code>installing vulns for CTFs...</code></pre>
                            <pre data-prefix=">" className="text-warning"><code>next time use sudo apt...</code></pre>
                            <pre data-prefix=">" className="text-success"><code>Done!</code></pre>

                            <pre data-prefix="$" className="mt-2"><code>npm i MERN-Stack</code></pre>
                            <pre data-prefix=">" className="text-warning"><code>installing with laziness...</code></pre>
                            <pre data-prefix=">" className="text-success"><code>Done!</code></pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}