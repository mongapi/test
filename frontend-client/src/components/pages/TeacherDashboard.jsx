import { AuroraBackground } from "@/components/atoms/AuroraBackground";
import { GlassCard } from "@/components/molecules/GlassCard";
import { Button } from "@/components/ui/button";
import { Users, Gamepad2, Activity, Play, Plus, Settings } from "lucide-react";
import { motion } from "motion/react"; // <--- IMPORTANTE

// Configuración de la animación (Variants)
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1, // Cada hijo tarda 0.1s más en salir que el anterior
            delayChildren: 0.3
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0, filter: "blur(10px)" }, // Empieza abajo y borroso
    visible: {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 100 } // Efecto rebote suave
    }
};

export default function TeacherDashboard() {
    return (
        <AuroraBackground>
            {/* Envolvemos todo en un motion.div inicial */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="p-8 max-w-7xl mx-auto space-y-12"
            >

                {/* HEADER */}
                <motion.header variants={itemVariants} className="flex justify-between items-end">
                    <div>
                        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 tracking-tighter font-cyber mb-2">
                            MonGame<span className="text-purple-500"> APP</span>
                        </h1>
                        <p className="text-zinc-400 text-lg">Panel de Control de Sesión v2.0</p>
                    </div>

                    <div className="flex gap-4">
                        <Button className="h-12 px-8 bg-zinc-900 border border-purple-500/50 text-purple-400 hover:bg-purple-500/20 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all rounded-xl font-bold tracking-wider">
                            <Settings className="mr-2 w-4 h-4" /> CONFIG
                        </Button>
                        <Button className="h-12 px-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:scale-105 transition-all rounded-xl font-bold tracking-wider">
                            <Plus className="mr-2 w-5 h-5" /> NUEVA SESIÓN
                        </Button>
                    </div>
                </motion.header>

                {/* STATS GRID - Animamos cada tarjeta individualmente */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <motion.div variants={itemVariants}><GlassCard title="Alumnos" value="24" icon={Users} color="cyan" /></motion.div>
                    <motion.div variants={itemVariants}><GlassCard title="Sesiones" value="03" icon={Gamepad2} color="purple" /></motion.div>
                    <motion.div variants={itemVariants}><GlassCard title="Actividad" value="98%" icon={Activity} color="pink" /></motion.div>
                    <motion.div variants={itemVariants}><GlassCard title="Tiempo" value="12:45" icon={Play} color="orange" /></motion.div>
                </section>

                {/* MAIN CONTENT */}
                <main className="grid grid-cols-3 gap-8 h-[500px]">

                    {/* Panel Izquierdo */}
                    <motion.div variants={itemVariants} className="col-span-2 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-2 h-8 bg-purple-500 rounded-full inline-block"></span>
                            Juegos Disponibles
                        </h2>
                        <div className="space-y-3">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10 group/item">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-zinc-900 flex items-center justify-center border border-zinc-700 group-hover/item:border-purple-500/50 transition-colors">
                                            <Gamepad2 className="text-zinc-400 group-hover/item:text-purple-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold">Quiz: Módulo {item}</h3>
                                            <p className="text-zinc-500 text-sm">Preguntas sobre React y Docker</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" className="text-zinc-400 hover:text-white">Editar</Button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Panel Derecho */}
                    <motion.div variants={itemVariants} className="rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-md p-8 flex flex-col justify-center items-center text-center relative">
                        <motion.div
                            className="w-40 h-40 rounded-full border-4 border-zinc-800 flex items-center justify-center relative mb-6"
                        >
                            <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
                        </motion.div>

                        <h3 className="text-xl font-bold text-white mb-2">Sistema Estable</h3>
                        <p className="text-zinc-500 text-sm px-4">Todos los servicios de backend están operativos.</p>
                    </motion.div>

                </main>
            </motion.div>
        </AuroraBackground>
    );
}