import { AuroraBackground } from "@/components/organisms/AuroraBackground";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const environments = [
    { id: 1, name: "Neon City", color: "from-blue-600 to-purple-600", image: "bg-[url('https://images.unsplash.com/photo-1577017040065-65052831a153?q=80&w=2070&auto=format&fit=crop')]" },
    { id: 2, name: "Mars Base", color: "from-orange-600 to-red-600", image: "bg-[url('https://images.unsplash.com/photo-1614728853913-1e22ba61d52b?q=80&w=2070&auto=format&fit=crop')]" },
    { id: 3, name: "Deep Ocean", color: "from-cyan-600 to-blue-800", image: "bg-[url('https://plus.unsplash.com/premium_photo-1661962360527-393c8374d6c7?q=80&w=2070&auto=format&fit=crop')]" },
    { id: 4, name: "Forest Lab", color: "from-green-600 to-emerald-800", image: "bg-[url('https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1974&auto=format&fit=crop')]" },
];

export default function EnvironmentSelector() {
    return (
        <AuroraBackground className="pl-20">
            <div className="h-screen flex flex-col justify-center px-12">
                <h2 className="text-4xl font-bold text-white mb-12 font-cyber">SELECCIONA ENTORNO</h2>

                {/* SCROLLER HORIZONTAL */}
                <div className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide">
                    {environments.map((env) => (
                        <motion.div
                            key={env.id}
                            className="relative min-w-[300px] h-[500px] rounded-3xl overflow-hidden cursor-pointer snap-center group"
                            whileHover={{ scale: 1.05, minWidth: "400px" }} // Efecto acordeón
                            transition={{ duration: 0.4 }}
                        >
                            {/* IMAGEN DE FONDO */}
                            <div className={cn("absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110", env.image)} />

                            {/* GRADIENTE SUPERPUESTO */}
                            <div className={cn("absolute inset-0 opacity-60 bg-gradient-to-t", env.color, "to-transparent")} />

                            {/* CONTENIDO */}
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <h3 className="text-3xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {env.name}
                                </h3>
                                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    Cargar assets y configuración
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AuroraBackground>
    );
}