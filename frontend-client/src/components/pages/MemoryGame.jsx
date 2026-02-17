import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { Button } from "@/components/ui/button";
import { RefreshCcw, Cpu, CheckCircle } from "lucide-react";

// --- 📝 ZONA EDITABLE (Aquí inyectarías tu JSON/Excel) ---
const initialConcepts = [
    { id: 1, content: "React", icon: "⚛️" },
    { id: 2, content: "Docker", icon: "🐳" },
    { id: 3, content: "Tailwind", icon: "🎨" },
    { id: 4, content: "Laravel", icon: "💎" },
    { id: 5, content: "API", icon: "🔌" },
    { id: 6, content: "Git", icon: "🌳" },
];
// ---------------------------------------------------------

export default function MemoryGame() {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [won, setWon] = useState(false);

    // Inicializar Juego (Barajar)
    useEffect(() => {
        resetGame();
    }, []);

    const resetGame = () => {
        const duplicated = [...initialConcepts, ...initialConcepts].map((item, index) => ({
            ...item,
            uniqueId: index, // ID único para la grid
        }));
        // Algoritmo Fisher-Yates para barajar
        for (let i = duplicated.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [duplicated[i], duplicated[j]] = [duplicated[j], duplicated[i]];
        }
        setCards(duplicated);
        setFlipped([]);
        setMatched([]);
        setWon(false);
    };

    const handleClick = (card) => {
        if (flipped.length === 2 || flipped.some(c => c.uniqueId === card.uniqueId) || matched.includes(card.id)) return;

        const newFlipped = [...flipped, card];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            if (newFlipped[0].id === newFlipped[1].id) {
                setMatched([...matched, newFlipped[0].id]);
                if (matched.length + 1 === initialConcepts.length) setWon(true);
                setFlipped([]); // Reset inmediato si aciertas
            } else {
                setTimeout(() => setFlipped([]), 1000); // 1s de castigo si fallas
            }
        }
    };

    return (
        <AuroraBackground className="pl-20 flex flex-col items-center justify-center">
            <div className="max-w-4xl w-full p-8">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-4xl font-bold text-white font-cyber tracking-tighter">DATA LINK</h2>
                        <p className="text-zinc-400">Restaura los fragmentos de memoria dañados.</p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-mono text-purple-400">
                            {matched.length} / {initialConcepts.length}
                        </div>
                        <span className="text-xs text-zinc-500 uppercase">Bloques Restaurados</span>
                    </div>
                </div>

                {/* GRID DE CARTAS */}
                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                    {cards.map((card) => {
                        const isFlipped = flipped.some(c => c.uniqueId === card.uniqueId) || matched.includes(card.id);

                        return (
                            <motion.div
                                key={card.uniqueId}
                                onClick={() => handleClick(card)}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1, rotateY: isFlipped ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                                className="relative h-32 cursor-pointer perspective-1000 group"
                            >
                                {/* LADO TRASERO (Cerrado) */}
                                <div className="absolute inset-0 bg-zinc-900 border border-zinc-700 rounded-xl flex items-center justify-center backface-hidden group-hover:border-purple-500/50 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                                    <Cpu className="w-8 h-8 text-zinc-600 group-hover:text-purple-500 animate-pulse" />
                                </div>

                                {/* LADO DELANTERO (Abierto) */}
                                <div
                                    className="absolute inset-0 bg-purple-900/80 backdrop-blur-xl border border-purple-400 rounded-xl flex flex-col items-center justify-center backface-hidden"
                                    style={{ transform: "rotateY(180deg)" }}
                                >
                                    <span className="text-4xl mb-2">{card.icon}</span>
                                    <span className="font-bold text-white text-sm">{card.content}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* WIN MODAL */}
                <AnimatePresence>
                    {won && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                        >
                            <div className="bg-zinc-900 border border-green-500 p-8 rounded-3xl text-center shadow-[0_0_50px_rgba(34,197,94,0.3)]">
                                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                <h3 className="text-3xl font-bold text-white mb-2">SISTEMA RESTAURADO</h3>
                                <p className="text-zinc-400 mb-6">Todos los datos han sido recuperados con éxito.</p>
                                <Button onClick={resetGame} className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl">
                                    <RefreshCcw className="mr-2 w-4 h-4" /> REINICIAR SISTEMA
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </AuroraBackground>
    );
}