import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { Button } from "@/components/ui/button";
import { Timer, Trophy, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// --- 📝 ZONA EDITABLE (Preguntas) ---
const questions = [
    {
        id: 1,
        question: "¿Qué hook se usa para efectos secundarios en React?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        answer: 1 // Índice de la respuesta correcta (0, 1, 2, 3)
    },
    {
        id: 2,
        question: "¿Cuál es el comando para levantar contenedores en Docker?",
        options: ["docker run", "docker start", "docker-compose up", "docker build"],
        answer: 2
    },
    {
        id: 3,
        question: "En Tailwind, ¿qué clase hace el texto negrita?",
        options: ["font-bold", "text-bold", "weight-700", "bold-text"],
        answer: 0
    }
];
// ----------------------------------------------------

export default function QuizGame() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selected, setSelected] = useState(null); // Para saber qué pulsó y marcarlo
    const [timeLeft, setTimeLeft] = useState(15); // 15 segundos por pregunta

    const handleNext = useCallback(() => {
        setSelected(null);
        setTimeLeft(15);
        if (current + 1 < questions.length) {
            setCurrent(current + 1);
        } else {
            setShowResult(true);
        }
    }, [current]);

    // Temporizador
    useEffect(() => {
        if (showResult || selected !== null) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    handleNext(null, true); // Forzar siguiente por tiempo agotado
                    return 15;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [current, showResult, selected, handleNext]);

    const handleAnswer = (index) => {
        setSelected(index);
        const isCorrect = index === questions[current].answer;
        if (isCorrect) setScore(score + 100);

        // Esperar 1 segundo para que vea si acertó o falló
        setTimeout(() => {
            handleNext(index, false);
        }, 1000);
    };



    const restart = () => {
        setCurrent(0);
        setScore(0);
        setShowResult(false);
        setTimeLeft(15);
    };

    if (showResult) {
        return (
            <AuroraBackground className="pl-20 flex items-center justify-center">
                <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-12 rounded-3xl text-center max-w-lg shadow-2xl">
                    <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6 animate-bounce" />
                    <h2 className="text-4xl font-bold text-white mb-2">SESIÓN FINALIZADA</h2>
                    <p className="text-zinc-400 mb-8">Puntuación de rendimiento neuronal:</p>
                    <div className="text-6xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-8 font-bold">
                        {score} PTS
                    </div>
                    <Button onClick={restart} className="w-full h-12 text-lg font-bold bg-white text-black hover:bg-zinc-200">
                        NUEVA SIMULACIÓN
                    </Button>
                </div>
            </AuroraBackground>
        );
    }

    const questionData = questions[current];

    return (
        <AuroraBackground className="pl-20 flex flex-col items-center justify-center">
            <div className="max-w-2xl w-full">

                {/* HEADER Y TEMPORIZADOR */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <span className="text-purple-400 font-mono text-sm tracking-widest">PREGUNTA 0{current + 1} / 0{questions.length}</span>
                        <h2 className="text-2xl font-bold text-white mt-2">Protocolo de Seguridad</h2>
                    </div>
                    <div className="flex items-center gap-2 text-white font-mono bg-zinc-900 px-4 py-2 rounded-lg border border-zinc-700">
                        <Timer className={cn("w-5 h-5", timeLeft < 5 ? "text-red-500 animate-pulse" : "text-purple-500")} />
                        <span className="text-xl">{timeLeft}s</span>
                    </div>
                </div>

                {/* BARRA DE PROGRESO (FUSE) */}
                <div className="w-full h-2 bg-zinc-900 rounded-full mb-8 overflow-hidden">
                    <motion.div
                        initial={{ width: "100%" }}
                        animate={{ width: `${(timeLeft / 15) * 100}%` }}
                        transition={{ ease: "linear", duration: 1 }}
                        className={cn("h-full", timeLeft < 5 ? "bg-red-500" : "bg-purple-500")}
                    />
                </div>

                {/* TARJETA DE PREGUNTA */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-3xl mb-6">
                    <h3 className="text-2xl font-bold text-white mb-8 leading-relaxed">
                        {questionData.question}
                    </h3>

                    <div className="space-y-4">
                        {questionData.options.map((option, idx) => {
                            // Lógica de colores al seleccionar
                            let btnClass = "bg-zinc-900/50 border-zinc-700 text-zinc-300 hover:bg-white/10 hover:border-white/30";

                            if (selected !== null) {
                                if (idx === questionData.answer) btnClass = "bg-green-500/20 border-green-500 text-green-400"; // Correcta
                                else if (idx === selected) btnClass = "bg-red-500/20 border-red-500 text-red-400"; // Tu error
                                else btnClass = "opacity-50 cursor-not-allowed"; // Las demás
                            }

                            return (
                                <motion.button
                                    key={idx}
                                    whileHover={selected === null ? { scale: 1.02, x: 10 } : {}}
                                    whileTap={selected === null ? { scale: 0.98 } : {}}
                                    onClick={() => selected === null && handleAnswer(idx)}
                                    className={cn(
                                        "w-full p-6 rounded-xl border flex items-center justify-between transition-all text-left font-bold group",
                                        btnClass
                                    )}
                                >
                                    <span>{option}</span>
                                    {selected === null && <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />}
                                </motion.button>
                            )
                        })}
                    </div>
                </div>

            </div>
        </AuroraBackground>
    );
}