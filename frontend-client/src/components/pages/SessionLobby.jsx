import { useState, useEffect } from "react";
import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { Button } from "@/components/ui/button";
import { Users, QrCode, ArrowRight, Music } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SessionLobby({ setView }) {
    const [students, setStudents] = useState([]);

    // SIMULACIÓN: Alumnos uniéndose automáticamente
    useEffect(() => {
        const names = ["Alex.Dev", "Sara_JS", "HackerM", "CodeNinja", "ReactLover", "ViteUser"];
        let i = 0;
        const interval = setInterval(() => {
            if (i < names.length) {
                setStudents(prev => [...prev, names[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 1500); // Entra uno cada 1.5 segundos
        return () => clearInterval(interval);
    }, []);

    return (
        <AuroraBackground className="pl-20 flex flex-col items-center justify-center">
            <div className="w-full max-w-6xl flex flex-col items-center">

                {/* PIN CODE GIGANTE */}
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center mb-12"
                >
                    <p className="text-zinc-400 text-lg uppercase tracking-[0.5em] mb-4">Únete en synapse.app con el código</p>
                    <div className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 font-mono tracking-tighter drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] animate-pulse">
                        X79-B22
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">

                    {/* LADO IZQUIERDO: QR y Estado */}
                    <div className="flex flex-col items-center justify-center space-y-8">
                        <div className="bg-white p-4 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.2)] transform hover:scale-105 transition-transform duration-500">
                            <QrCode className="w-64 h-64 text-zinc-900" />
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" className="border-zinc-700 text-zinc-300 gap-2">
                                <Music className="w-4 h-4" /> Música de Sala: ON
                            </Button>
                            <Button variant="outline" className="border-zinc-700 text-zinc-300 gap-2">
                                Bloquear Sala
                            </Button>
                        </div>
                    </div>

                    {/* LADO DERECHO: Grid de Alumnos */}
                    <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-[500px] relative overflow-hidden flex flex-col">
                        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                            <div className="flex items-center gap-3">
                                <Users className="w-6 h-6 text-purple-400" />
                                <h3 className="text-xl font-bold text-white">{students.length} JUGADORES</h3>
                            </div>
                            <span className="text-xs text-green-400 font-mono animate-pulse">● ESPERANDO JUGADORES...</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 overflow-y-auto content-start">
                            <AnimatePresence>
                                {students.map((name, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        className="bg-zinc-800/80 border border-zinc-700 p-3 rounded-xl flex items-center gap-3"
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${idx % 2 === 0 ? 'bg-purple-500 text-white' : 'bg-cyan-500 text-black'}`}>
                                            {name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <span className="text-white font-bold">{name}</span>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* BOTÓN START */}
                        <div className="absolute bottom-8 left-8 right-8">
                            <Button
                                onClick={() => setView("GameQuiz")} // <--- ESTO LLEVA AL JUEGO
                                className="w-full h-16 text-2xl font-bold bg-white text-black hover:bg-zinc-200 shadow-[0_0_30px_white] transition-all hover:scale-[1.02]"
                            >
                                INICIAR JUEGO <ArrowRight className="ml-2 w-6 h-6" />
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
        </AuroraBackground>
    );
}