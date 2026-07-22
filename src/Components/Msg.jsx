import { useState } from "react";

export default function Msg() {
    const [mountTime] = useState(() => new Date().toLocaleTimeString());
    return (
        <div className="flex w-full justify-center">
            <div className="flex w-full max-w-md flex-col space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-3 shadow-2xl backdrop-blur-sm sm:space-y-4 sm:p-6">
                <div className="chat chat-start w-full">
                    <div className="chat-image avatar">
                        <div className="avatar avatar-placeholder">
                            <div className="bg-neutral text-neutral-content w-8 rounded-full sm:w-10">
                                <span className="text-sm sm:text-base">!</span>
                            </div>
                        </div>
                    </div>
                    <div className="chat-header mb-1 text-sm font-medium text-slate-300 sm:mb-2">
                        Terminal <time className="ml-1 text-[10px] opacity-50 sm:text-xs">{mountTime}</time>
                    </div>
                    <div className="chat-bubble border border-slate-700 bg-slate-800 text-sm text-slate-100 sm:text-base">
                        Portfolio access requested. Initiating security scan...
                    </div>
                    <div className="chat-footer mt-1 opacity-50 text-slate-400">
                        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAz0lEQVR4nO2SSwrCMBCGewE3KornEOmM4A1sxi68hLhx4yU8kltduNGCr2uodbKtpLYQanw0CILkW/4M3x8y43kOx88I/LgZAI8/zUvLBfKBUCaEPHqXlyLEuEEgd0oiQEb99qX+Ki8tFyC3Jrkp/zM5gZyGvWurmAd+3CTkfSbZDDrnmiGP8tyIAJ6kmwc+6iVfkSvUgBrUS3QJgVynM92kUlr+rORBDjy7/7eF3FhSeDllN24t10sIeUHI8yGcqnmeXgzKlQBeWssdDs+GG5ArBLHwkjxhAAAAAElFTkSuQmCC" alt="external-double-check-social-media-regular-kawalan-studio" />
                    </div>
                </div>

                <div className="chat chat-end">
                    <div className="chat-image avatar">
                        <div className="w-8 rounded-full ring ring-slate-700 sm:w-10">
                            <img
                                alt="Varun"
                                src="https://res.cloudinary.com/dzm2g1ruy/image/upload/v1784630082/1729916459935_xasz1k.jpg"
                            />
                        </div>
                    </div>
                    <div className="chat-header mb-1 text-sm font-medium text-slate-300 sm:mb-2">
                        Me <time className="ml-1 text-[10px] opacity-50 sm:text-xs">{mountTime}</time>
                    </div>
                    <div className="chat-bubble bg-indigo-500 text-right text-sm text-white sm:text-base">
                        Access granted. Welcome to my portfolio!
                    </div>
                    <div className="chat-footer opacity-50 text-slate-400">
                        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAz0lEQVR4nO2SSwrCMBCGewE3KornEOmM4A1sxi68hLhx4yU8kltduNGCr2uodbKtpLYQanw0CILkW/4M3x8y43kOx88I/LgZAI8/zUvLBfKBUCaEPHqXlyLEuEEgd0oiQEb99qX+Ki8tFyC3Jrkp/zM5gZyGvWurmAd+3CTkfSbZDDrnmiGP8tyIAJ6kmwc+6iVfkSvUgBrUS3QJgVynM92kUlr+rORBDjy7/7eF3FhSeDllN24t10sIeUHI8yGcqnmeXgzKlQBeWssdDs+GG5ArBLHwkjxhAAAAAElFTkSuQmCC" alt="external-double-check-social-media-regular-kawalan-studio" />
                    </div>
                </div>
            </div>
        </div>
    )
}