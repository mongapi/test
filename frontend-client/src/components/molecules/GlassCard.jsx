import { cn } from "@/lib/utils";

export const GlassCard = ({ title, value, icon: Icon, color = "purple", className }) => {
    // Diccionario de gradientes según las fotos
    const gradients = {
        purple: "from-purple-500/20 to-blue-600/20 border-purple-500/30 text-purple-200",
        cyan: "from-cyan-500/20 to-teal-600/20 border-cyan-500/30 text-cyan-200",
        orange: "from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-200",
        pink: "from-pink-500/20 to-rose-600/20 border-pink-500/30 text-pink-200",
    };

    return (
        <div className={cn(
            "relative group overflow-hidden rounded-3xl p-6 transition-all duration-500",
            "bg-white/5 backdrop-blur-xl border border-white/10", // Base Glass
            "hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)]", // Hover Effect
            className
        )}>

            {/* Gradiente sutil interno */}
            <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                gradients[color].split(" ")[0] + " " + gradients[color].split(" ")[1] // Extraemos solo el gradiente
            )} />

            <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start">
                    <div className={cn("p-3 rounded-2xl bg-white/5 border border-white/10", gradients[color].split(" ")[2])}>
                        {Icon && <Icon className="w-6 h-6" />}
                    </div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Live</span>
                </div>

                <div className="mt-8 space-y-1">
                    <h3 className="text-4xl font-bold tracking-tighter text-white font-cyber">
                        {value}
                    </h3>
                    <p className="text-sm font-medium text-zinc-400">
                        {title}
                    </p>
                </div>
            </div>
        </div>
    );
};