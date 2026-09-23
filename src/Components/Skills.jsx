import Card3D from "./Card3D";

const skillCategories = [
    {
        title: "LANGUAGES",
        skills: ["python", "c", "java", "javascript"],
        progress: 53,
        level: "Intermidiate (4 GB)"
    },
    {
        title: "FRONTEND",
        skills: ["react", "tailwind", "bootstrap", "figma"],
        progress: 68,
        level: "Advance (10 GB)"
    },
    {
        title: "BACKEND & DB",
        skills: ["node.js", "REST API", "mysql", "mongodb"],
        progress: 45,
        level: "Intermidiate (2.9 GB)"
    },
    {
        title: "TOOLING",
        skills: ["git", "github", "linux", "arduino"],
        progress: 25,
        level: "Beginner (900 MB)"
    },
];

export default function Skills() {
    return (
        <>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="my-4 text-3xl font-bold text-white">What's in my <span className="text-emerald-400">ROM</span></h2>
                <div className="mx-auto grid grid-cols-2 gap-3 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

                    {skillCategories.map((category) => (
                        <Card3D key={category.title}>
                            <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0b0f17]/90 p-5 font-mono shadow-xl backdrop-blur-md sm:p-6">
                                <div>
                                    {/* Category Header */}
                                    <div className="text-xs text-emerald-200 font-semibold tracking-widest mb-6 uppercase">
                                        {category.title}
                                    </div>
                                    <span className="text-xs">{category.level}</span>
                                    <progress className="progress progress-indigo-400 mt-2 mb-8 w-full max-w-[14rem] text-emerald-400" value={category.progress} max="100"></progress>

                                    {/* Skills List */}
                                    <ul className="space-y-3">
                                        {category.skills.map((skill) => (
                                            <li key={skill} className="flex items-center gap-2 text-sm text-slate-200">
                                                <span className="text-emerald-400 font-bold">&gt;</span>
                                                <span>{skill}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Card3D>
                    ))}
                </div>
            </div>
        </>
    );
}