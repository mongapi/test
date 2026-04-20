import { AuroraBackground } from "@/components/organisms/AuroraBackground";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

export default function HomePage() {
    return (
        <AuroraBackground className="pl-20"> {/* Padding left para salvar el navbar */}
            <div className="h-screen flex flex-col justify-center px-12 max-w-6xl mx-auto">

                {/* TEXTO GLITCH / HERO */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="flex items-center gap-3 text-purple-400 font-mono text-sm tracking-widest border border-purple-500/30 w-fit px-4 py-1 rounded-full bg-purple-500/10">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        MONGAME_READY // V.0.0.1
                    </div>

                    <h1 className="text-7xl md:text-9xl font-bold text-white font-cyber tracking-tighter leading-none">
                        MonGame <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                            APP
                        </span>
                    </h1>

                    <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
                        Plataforma de gamificación educativa de alto rendimiento.
                        Selecciona un protocolo para iniciar la sesión neuronal con los alumnos.
                    </p>

                </motion.div>

            </div>
        </AuroraBackground>
    );
}