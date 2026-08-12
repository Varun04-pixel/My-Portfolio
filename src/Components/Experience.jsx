export default function Experience() {
    return (
        <div className="mx-auto my-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-center text-3xl font-bold text-emerald-400 underline decoration-white underline-offset-10">
                <span className="relative inline-block before:absolute before:-inset-1 before:block before:-skew-y-3 before:bg-indigo-400">
                    <span className="relative text-white dark:text-gray-950">Experience</span>
                </span>
            </h2>
            <ul className="timeline timeline-snap-icon timeline-vertical max-md:timeline-compact">
                <li>
                    <hr className="bg-slate-600"/>
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            className="h-5 w-5 fill-emerald-400 animate-pulse "
                        >

                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="timeline-start mb-10 md:text-end">
                        <time className="font-mono italic">2026 <span className="opacity-75">June-July</span></time>
                        <div className="text-lg font-black">Arduino Programming</div>
                        <time className="font-mono italic underline underline-offset-2">Pantech Solutions</time>
                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                            Explored microcontrollers using Arduino. Built hands-on hardware projects integrating sensors, actuators, and basic circuit design to bridge the gap between hardware and software logic.
                        </p>
                    </div>
                    <hr className="bg-slate-600"/>
                </li>
                <li>
                    <hr className="bg-slate-600"/>
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            className="h-5 w-5 fill-emerald-400"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="timeline-end md:mb-10">
                        <time className="font-mono italic">2026 <span className="opacity-75">April-May</span></time>
                        <div className="text-lg font-black">Prompt Engineering Intern</div>
                        <time className="font-mono italic underline underline-offset-2">Future Intern</time>
                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                            Designed, tested, and optimized structured prompts to improve LLM accuracy, output consistency, and task automation. Focused on context framing, fine-tuning responses, and integrating generative AI workflows into software applications.
                        </p>
                    </div>
                    <hr className="bg-slate-600"/>
                </li>

                <li>
                    <hr className="bg-slate-600"/>
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            className="h-5 w-5 fill-emerald-400"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="timeline-start mb-10 md:text-end">
                        <time className="font-mono italic">2025 Dec-2026 Mar</time>
                        <div className="text-lg font-black">Cybersecurity Trainee</div>
                        <time className="font-mono italic underline underline-offset-2">Theta Dyanamics Pvt Ltd</time>
                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                            Gained practical exposure to core security domains, digital forensics, and threat analysis. Worked with penetration testing tools, investigated digital evidence integrity, and explored vulnerability assessment techniques to strengthen system security.
                        </p>
                    </div>
                    <hr className="bg-slate-600"/>
                </li>
                <li>
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            className="h-5 w-5 fill-emerald-400"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                    <div className="timeline-end md:mb-10">
                        <time className="font-mono italic">2023 <span className="opacity-75">Mar-June</span></time>
                        <div className="text-lg font-black">Web Development Certification</div>
                        <time className="font-mono italic underline underline-offset-2">Edureka</time>
                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                            Completed comprehensive training in full-stack web technologies. Mastered core principles of modern frontend and backend development, responsive UI design, component structure, and web security best practices.
                        </p>
                    </div>
                </li>
            </ul>
        </div>
    )
}