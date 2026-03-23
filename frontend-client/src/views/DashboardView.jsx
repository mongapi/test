import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Users, Play, Pause, SkipForward, Clock,
    AlertTriangle, ShieldAlert, CheckCircle2,
    WifiOff, BrainCircuit, Activity
} from "lucide-react";

// --- DATOS SIMULADOS (ESTADO DE LA SESIÓN) ---
const initialSessionState = {
    sessionId: "CYBER-99X",
    pin: "1337",
    currentPhase: "Bloque 01: Quiz Rápido",
    timeRemaining: 45, // Segundos
    isPaused: false,
    completionPercentage: 65,
    students: [
        { id: "s1", name: "Neo", score: 850, status: "responding", combo: 3 }, // respondiendo/pensando
        { id: "s2", name: "Trinity", score: 1200, status: "waiting", combo: 5 }, // ya respondió, esperando
        { id: "s3", name: "Morpheus", score: 400, status: "disconnected", combo: 0 },
        { id: "s4", name: "Link", score: 650, status: "active", combo: 1 }, // activo pero sin interactuar aún
        { id: "s5", name: "Dozer", score: 900, status: "waiting", combo: 4 },
    ],
    alerts: [
        { id: 1, type: "warning", message: "Mesa 3 (Morpheus) desconectada.", time: "10:12" },
        { id: 2, type: "error", message: "Link falló 3 veces seguidas.", time: "10:14" }
    ]
};

// --- SUBCOMPONENTES ---
const StatusBadge = ({ status }) => {
    const statusConfig = {
        responding: { color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30", icon: BrainCircuit, label: "PENSANDO", animate: "animate-pulse" },
        waiting: { color: "text-green-400 bg-green-400/10 border-green-400/30", icon: CheckCircle2, label: "LISTO", animate: "" },
        active: { color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30", icon: Activity, label: "ACTIVO", animate: "" },
        disconnected: { color: "text-red-400 bg-red-400/10 border-red-400/30", icon: WifiOff, label: "OFFLINE", animate: "" }
    };
    const config = statusConfig[status];
    const Icon = config.icon;

    return (
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold tracking-wider ${config.color} ${config.animate}`}>
            <Icon className="w-3 h-3" />
            {config.label}
        </div>
    );
};

const StudentRow = ({ student, index }) => (
    <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
    >
        <div className="flex items-center gap-4 w-1/3">
            <span className="font-bold text-lg">{student.name}</span>
        </div>

        <div className="flex items-center justify-center w-1/3">
            <StatusBadge status={student.status} />
        </div>

        <div className="flex items-center justify-end gap-6 w-1/3">
            <div className="flex flex-col items-end">
                <span className="text-xs text-zinc-500 font-bold tracking-wider">COMBO</span>
                <span className="text-cyan-400 font-black font-['Orbitron']">x{student.combo}</span>
            </div>
            <div className="flex flex-col items-end w-20">
                <span className="text-xs text-zinc-500 font-bold tracking-wider">PUNTOS</span>
                <span className="text-purple-400 font-black font-['Orbitron'] text-xl">{student.score}</span>
            </div>
        </div>
    </motion.div>
);

// --- COMPONENTE PRINCIPAL ---
export default function TeacherDashboard() {
    const [session, setSession] = useState(initialSessionState);

    // Simulación del temporizador global
    useEffect(() => {
        if (session.isPaused || session.timeRemaining <= 0) return;
        const timer = setInterval(() => {
            setSession(prev => ({ ...prev, timeRemaining: prev.timeRemaining - 1 }));
        }, 1000);
        return () => clearInterval(timer);
    }, [session.isPaused, session.timeRemaining]);

    const togglePause = () => setSession(prev => ({ ...prev, isPaused: !prev.isPaused }));
    const addTime = () => setSession(prev => ({ ...prev, timeRemaining: prev.timeRemaining + 15 }));

    return (
        <div className="min-h-screen pl-24 pr-8 py-8 relative flex flex-col gap-6">
            {/* Auroras de Fondo */}
            <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
                <motion.div animate={{ x: [0, 50, 0], y: [0, -30, 0] }} transition={{ duration: 15, repeat: Infinity }} className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
                <motion.div animate={{ x: [0, -50, 0], y: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px]" />
            </div>

            {/* HEADER: Info de Sesión y PIN */}
            <header className="flex justify-between items-end bg-zinc-950/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                <div>
                    <h1 className="text-3xl font-black font-['Orbitron'] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
                        CONTROL DE SESIÓN
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-zinc-400 font-bold tracking-wider">
                        <span className="flex items-center gap-2"><Activity className="w-4 h-4 text-green-400" /> ID: {session.sessionId}</span>
                        <span className="text-white/20">|</span>
                        <span className="text-cyan-400">{session.currentPhase}</span>
                    </div>
                </div>

                <div className="text-right">
                    <span className="text-zinc-500 font-bold text-xs tracking-widest block mb-1">ACCESO ALUMNOS</span>
                    <span className="text-4xl font-black font-['Orbitron'] tracking-[0.2em] text-white shadow-purple-500/50 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                        {session.pin}
                    </span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* COLUMNA IZQUIERDA: Mapa de Alumnos (Ranking dinámico) */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* Controles en Vivo del Profesor */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-center items-center relative overflow-hidden">
                            <span className="text-zinc-400 text-xs font-bold tracking-wider mb-2">TIEMPO GLOBAL</span>
                            <div className={`text-4xl font-['Orbitron'] font-black ${session.timeRemaining <= 10 ? 'text-red-500 animate-pulse drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'text-white'}`}>
                                {Math.floor(session.timeRemaining / 60)}:{(session.timeRemaining % 60).toString().padStart(2, '0')}
                            </div>
                        </div>

                        <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md flex items-center justify-between gap-4">
                            <div className="flex-1 space-y-2">
                                <div className="flex justify-between text-xs font-bold tracking-wider text-zinc-400">
                                    <span>PROGRESO DEL GRUPO</span>
                                    <span className="text-cyan-400">{session.completionPercentage}%</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }} animate={{ width: `${session.completionPercentage}%` }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 border-l border-white/10 pl-4">
                                <button onClick={togglePause} className={`p-3 rounded-xl transition-all ${session.isPaused ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' : 'bg-white/5 hover:bg-white/10 text-white border border-transparent'}`}>
                                    {session.isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                                </button>
                                <button onClick={addTime} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all flex items-center gap-1 font-bold text-sm">
                                    <Clock className="w-4 h-4" /> +15s
                                </button>
                                <button className="p-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 border border-purple-500/50 transition-all flex items-center gap-2 font-bold text-sm">
                                    SIGUIENTE <SkipForward className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Lista Dinámica de Alumnos */}
                    <div className="bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex-1 overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                            <h2 className="text-lg font-bold font-['Orbitron'] tracking-wider flex items-center gap-2">
                                <Users className="w-5 h-5 text-purple-400" />
                                MAPA DE ALUMNOS
                            </h2>
                            <span className="text-xs font-bold text-zinc-500 bg-white/5 px-3 py-1 rounded-full">
                                {session.students.filter(s => s.status !== 'disconnected').length} CONECTADOS
                            </span>
                        </div>

                        <div className="space-y-3 overflow-y-auto custom-scrollbar pr-2 flex-1">
                            <AnimatePresence>
                                {session.students.sort((a, b) => b.score - a.score).map((student, index) => (
                                    <StudentRow key={student.id} student={student} index={index} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                </div>

                {/* COLUMNA DERECHA: Alertas y Métricas */}
                <div className="lg:col-span-4 flex flex-col gap-6">

                    {/* Panel de Alertas en Vivo */}
                    <div className="bg-zinc-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex-1 flex flex-col">
                        <h2 className="text-lg font-bold font-['Orbitron'] tracking-wider flex items-center gap-2 mb-4 text-red-400">
                            <ShieldAlert className="w-5 h-5" />
                            NOTIFICACIONES
                        </h2>

                        <div className="space-y-3 flex-1 overflow-y-auto">
                            <AnimatePresence>
                                {session.alerts.map((alert) => (
                                    <motion.div
                                        key={alert.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className={`p-4 rounded-xl border text-sm flex gap-3 ${alert.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-200' : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200'
                                            }`}
                                    >
                                        <AlertTriangle className={`w-5 h-5 shrink-0 ${alert.type === 'error' ? 'text-red-500' : 'text-yellow-500'}`} />
                                        <div>
                                            <span className="font-bold block mb-1">{alert.message}</span>
                                            <span className="text-xs opacity-50">{alert.time}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {session.alerts.length === 0 && (
                                <div className="text-center text-zinc-600 font-bold text-sm py-10">
                                    Todo fluye correctamente. Sin alertas.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Botón de Peligro / Fin de Fase */}
                    <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl">
                        <button className="w-full py-4 bg-red-600/80 hover:bg-red-500 text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] font-['Orbitron'] tracking-widest">
                            FORZAR FIN DE FASE
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}