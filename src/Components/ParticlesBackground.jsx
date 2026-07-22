import { useEffect } from "react";

const ParticlesBackground = () => {
  useEffect(() => {
    if (window.particlesJS) {
      window.particlesJS.load("particles-js", "/particles.json", () => {
        console.log("particles.js active for hero!");
      });
    }
  }, []);

  return (
    <div
      id="particles-js"
      className="absolute inset-0 w-full h-full z-0 pointer-events-auto"
    />
  );
};

export default ParticlesBackground;