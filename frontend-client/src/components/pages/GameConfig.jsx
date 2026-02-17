import { useState } from "react";
import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Play, Plus, Trash2, GripVertical } from "lucide-react";
import { motion } from "motion/react";

export default function GameConfig({ setView }) {
    // Datos falsos para simular que ya hay preguntas cargadas
    const [questions, setQuestions] = useState([
        { id: 1, text: "¿Qué hook controla el estado?", options: ["useState", "useEffect", "useRef"], correct: 0 },
        { id: 2, text: "¿Comando para iniciar Docker?", options: ["docker-compose up", "npm start", "go run"], correct: 0 },
    ]);

    return (
        <AuroraBackground className="pl-20">
            <div className="h-screen p-8 flex flex-col max-w-7xl mx-auto">

                {/* HEADER: Título y Acciones */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-4xl font-bold text-white font-cyber mb-2">CONFIGURAR: NEURO-QUIZ</h2>
                        <div className="flex items-center gap-4">
                            <Input
                                className="bg-white/5 border-white/10 text-white w-96 h-12 text-lg focus-visible:ring-purple-500"
                                defaultValue="Examen Final: Desarrollo Web"
                            />
                            <span className="text-zinc-500 text-sm">Ultima edición: Hace 2 min</span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                            <Save className="mr-2 w-4 h-4" /> GUARDAR BORRADOR
                        </Button>
                        <Button
                            onClick={() => setView("Lobby")} // <--- ESTO LLEVA AL LOBBY
                            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 shadow-[0_0_20px_rgba(34,197,94,0.4)] animate-pulse"
                        >
                            <Play className="mr-2 w-4 h-4" /> LANZAR SESIÓN
                        </Button>
                    </div>
                </div>

                {/* ZONA DE TRABAJO (2 Columnas) */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">

                    {/* COLUMNA IZQUIERDA: Lista de Preguntas */}
                    <div className="lg:col-span-1 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 overflow-y-auto space-y-3">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-zinc-400 font-bold text-sm uppercase tracking-wider">Banco de Preguntas</h3>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700 h-8"><Plus className="w-4 h-4" /></Button>
                        </div>

                        {questions.map((q, idx) => (
                            <div key={q.id} className={`p-4 rounded-xl border cursor-pointer transition-all group ${idx === 0 ? 'bg-purple-500/20 border-purple-500/50' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-mono text-zinc-500">PREGUNTA {idx + 1}</span>
                                    <GripVertical className="w-4 h-4 text-zinc-600 cursor-move" />
                                </div>
                                <p className="text-white font-medium truncate">{q.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* COLUMNA DERECHA: Editor de la Pregunta Seleccionada */}
                    <div className="lg:col-span-2 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 overflow-y-auto">
                        <div className="max-w-2xl mx-auto space-y-8">

                            {/* Input Pregunta */}
                            <div className="space-y-2">
                                <Label className="text-zinc-400">Enunciado de la Pregunta</Label>
                                <Input
                                    className="bg-black/50 border-zinc-700 text-white h-14 text-xl"
                                    defaultValue="¿Qué hook controla el estado en componentes funcionales?"
                                />
                            </div>

                            {/* Opciones */}
                            <div className="space-y-4">
                                <Label className="text-zinc-400">Opciones de Respuesta (Marca la correcta)</Label>
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="flex gap-4 items-center">
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer ${i === 1 ? 'border-green-500' : 'border-zinc-700'}`}>
                                            {i === 1 && <div className="w-3 h-3 bg-green-500 rounded-full" />}
                                        </div>
                                        <Input
                                            className={`flex-1 bg-black/50 border-zinc-700 text-white ${i === 1 ? 'border-green-500/50 text-green-400' : ''}`}
                                            defaultValue={i === 1 ? "useState" : i === 2 ? "useEffect" : "Opción " + i}
                                        />
                                        <Button variant="ghost" size="icon" className="text-zinc-600 hover:text-red-500"><Trash2 className="w-4 h-4" /></Button>
                                    </div>
                                ))}
                            </div>

                            {/* Ajustes Extra */}
                            <div className="pt-6 border-t border-white/5 flex gap-8">
                                <div className="space-y-2">
                                    <Label className="text-zinc-400">Tiempo Límite</Label>
                                    <div className="flex gap-2">
                                        <Button variant="outline" className="border-purple-500 text-purple-400 bg-purple-500/10">15s</Button>
                                        <Button variant="outline" className="border-zinc-700 text-zinc-400">30s</Button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-zinc-400">Puntos</Label>
                                    <div className="flex gap-2">
                                        <Button variant="outline" className="border-zinc-700 text-zinc-400">Estándar</Button>
                                        <Button variant="outline" className="border-yellow-500 text-yellow-400 bg-yellow-500/10">x2 Doble</Button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </AuroraBackground>
    );
}