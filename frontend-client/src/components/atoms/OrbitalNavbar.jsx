import { motion } from "motion/react";
import { Home, Gamepad2, Upload, Layout, Settings, Power } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <motion.button
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={cn(
            "relative p-3 rounded-xl transition-all duration-300 group flex items-center gap-4 w-full overflow-hidden",
            active ? "bg-purple-500/20 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "text-zinc-500 hover:text-white hover:bg-white/5"
        )}
    >
        <Icon className="w-6 h-6 z-10 relative" />
        <span className={cn("text-sm font-bold tracking-wider whitespace-nowrap transition-all duration-300 absolute left-14",
            "opacity-0 group-hover:opacity-100" // Solo se ve al pasar el mouse (efecto expansión)
        )}>
            {label}
        </span>
        {active && <div className="absolute inset-0 border-l-2 border-purple-500" />}
    </motion.button>
);

export const OrbitalNavbar = () => {
    const [active, setActive] = useState("Home");

    return (
        <motion.nav
            className="fixed left-0 top-0 h-screen w-20 hover:w-64 bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 z-50 flex flex-col items-center py-8 transition-all duration-500 ease-out group"
        >
            {/* EL NÚCLEO (La Rueda) */}
            <div className="mb-12 relative">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 rounded-full border-2 border-dashed border-purple-500 flex items-center justify-center"
                >
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 blur-md absolute" />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                </div>
            </div>

            {/* ITEMS */}
            <div className="flex-1 w-full px-4 space-y-4">
                <NavItem icon={Home} label="INICIO" active={active === "Home"} onClick={() => setActive("Home")} />
                <NavItem icon={Gamepad2} label="JUEGOS" active={active === "Games"} onClick={() => setActive("Games")} />
                <NavItem icon={Layout} label="AMBIENTES" active={active === "Environments"} onClick={() => setActive("Environments")} />
                <NavItem icon={Upload} label="DATOS" active={active === "Upload"} onClick={() => setActive("Upload")} />
            </div>

            {/* FOOTER */}
            <div className="w-full px-4 mt-auto space-y-4">
                <NavItem icon={Settings} label="AJUSTES" />
                <NavItem icon={Power} label="SALIR" />
            </div>
        </motion.nav>
    );
};