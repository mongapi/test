import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, Type, PlayCircle } from "lucide-react";
import { motion } from "motion/react";

// Mini componentes visuales (Previsualización)
const GamePreview = ({ type }) => {
    if (type === 'quiz') return (
        <div className="h-32 bg-zinc-900/50 rounded-lg border border-zinc-700 p-4 flex flex-col gap-2">
            <div className="h-2 w-full bg-purple-900/30 rounded-full overflow-hidden"><div className="h-full w-2/3 bg-purple-500"></div></div>
            <div className="flex-1 flex items-center justify-center text-zinc-500 text-xs">¿Pregunta?</div>
            <div className="grid grid-cols-2 gap-2"><div className="h-6 bg-zinc-800 rounded" /><div className="h-6 bg-zinc-800 rounded" /></div>
        </div>
    );
    if (type === 'memory') return (
        <div className="h-32 bg-zinc-900/50 rounded-lg border border-zinc-700 p-4 grid grid-cols-4 gap-2">
            {[...Array(8)].map((_, i) => <div key={i} className="bg-blue-500/20 border border-blue-500/30 rounded-sm"></div>)}
        </div>
    );
    return (
        <div className="h-32 bg-zinc-900/50 rounded-lg border border-zinc-700 p-4 flex flex-col items-center justify-center gap-2">
            <div className="text-2xl font-mono text-green-500 tracking-[0.5em]">_ E _ C T</div>
        </div>
    );
}

// AHORA CADA JUEGO TIENE UNA RUTA ASOCIADA (viewTarget)
const templates = [
    { id: 'quiz', viewTarget: "ConfigQuiz", name: "Neuro-Quiz", icon: Brain, desc: "Batalla de preguntas contrarreloj.", color: "text-purple-400" },
    { id: 'memory', viewTarget: "GameMemory", name: "Data Link", icon: Search, desc: "Encuentra las parejas corruptas.", color: "text-blue-400" },
    { id: 'hangman', viewTarget: "Home", name: "Decryptor (WIP)", icon: Type, desc: "Adivina la contraseña del sistema.", color: "text-green-400" }, // Este te lleva a Home temporalmente
];

// RECIBIMOS setView COMO PROP
export default function GameTemplates({ setView }) {
    return (
        <AuroraBackground className="pl-20">
            <div className="h-screen p-12 overflow-y-auto">
                <h2 className="text-4xl font-bold text-white mb-2 font-cyber">LIBRERÍA DE JUEGOS</h2>
                <p className="text-zinc-400 mb-12">Selecciona la estructura base del juego para iniciar simulación.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates.map((t) => (
                        <motion.div
                            key={t.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Card
                                onClick={() => setView(t.viewTarget)} // <--- LA MAGIA ESTÁ AQUÍ
                                className="bg-black/40 backdrop-blur-xl border-zinc-800 hover:border-purple-500/50 transition-all cursor-pointer group h-full"
                            >
                                <CardContent className="p-6 space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg bg-white/5 ${t.color}`}><t.icon /></div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{t.name}</h3>
                                        </div>
                                        <Badge variant="outline" className="border-white/10 text-zinc-400 group-hover:border-purple-500 group-hover:text-purple-300">JUGAR</Badge>
                                    </div>

                                    {/* Preview con overlay de "Play" al hacer hover */}
                                    <div className="relative group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-shadow rounded-lg overflow-hidden">
                                        <GamePreview type={t.id} />
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <PlayCircle className="w-12 h-12 text-white" />
                                        </div>
                                    </div>

                                    <p className="text-sm text-zinc-400">{t.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AuroraBackground>
    );
}