import { useState } from "react";
import { motion } from "motion/react";
import { Home, Gamepad2, Upload, Layout, Activity, Settings, Power } from "lucide-react";
import { cn } from "@/lib/utils";

// Importamos todas las páginas
import HomePage from "@/components/pages/HomePage";
import TeacherDashboard from "@/components/pages/TeacherDashboard";
import EnvironmentSelector from "@/components/pages/EnvironmentSelector";
import DataUpload from "@/components/pages/DataUpload";
import GameTemplates from "@/components/pages/GameTemplates";
import MemoryGame from "@/components/pages/MemoryGame";
import QuizGame from "@/components/pages/QuizGame";
import GameConfig from "@/components/pages/GameConfig";
import SessionLobby from "@/components/pages/SessionLobby";
import ARGame from "@/components/pages/ARGame";

// --- NAVBAR COMPONENT (Interno) ---
// NavItem extracted to avoid re-creation on render
const NavItem = ({ icon: Icon, label, viewName, activeView, setView }) => (
  <motion.button
    whileHover={{ scale: 1.1, x: 5 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setView(viewName)}
    className={cn(
      "relative p-3 rounded-xl transition-all duration-300 group flex items-center gap-4 w-full overflow-hidden",
      activeView === viewName || (activeView.startsWith("Game") && viewName === "Games") // Mantiene "Juegos" activo si estás dentro de uno
        ? "bg-purple-500/20 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        : "text-zinc-500 hover:text-white hover:bg-white/5"
    )}
  >
    <Icon className="w-6 h-6 z-10 relative" />
    <span className="text-sm font-bold tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 absolute left-14">{label}</span>
    {(activeView === viewName || (activeView.startsWith("Game") && viewName === "Games")) && <div className="absolute inset-0 border-l-2 border-purple-500" />}
  </motion.button>
);

const CustomNavbar = ({ setView, activeView }) => {
  return (
    <motion.nav className="fixed left-0 top-0 h-screen w-20 hover:w-64 bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 z-50 flex flex-col items-center py-8 transition-all duration-500 ease-out group">
      <div className="mb-12 relative cursor-pointer" onClick={() => setView("Home")}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="w-12 h-12 rounded-full border-2 border-dashed border-purple-500 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-purple-500/20 blur-md absolute" />
        </motion.div>
      </div>
      <div className="flex-1 w-full px-4 space-y-4">
        <NavItem icon={Home} label="INICIO" viewName="Home" activeView={activeView} setView={setView} />
        <NavItem icon={Activity} label="DASHBOARD" viewName="Dashboard" activeView={activeView} setView={setView} />
        <NavItem icon={Gamepad2} label="JUEGOS" viewName="Games" activeView={activeView} setView={setView} />
        <NavItem icon={Layout} label="AMBIENTES" viewName="Environments" activeView={activeView} setView={setView} />
        <NavItem icon={Upload} label="DATOS" viewName="Upload" activeView={activeView} setView={setView} />
        <NavItem icon={Gamepad2} label="AR" viewName="AR" activeView={activeView} setView={setView} />
      </div>
    </motion.nav>
  );
};

// --- APP PRINCIPAL ---
function App() {
  const [currentView, setCurrentView] = useState("Home");

  // El Router Switch
  const renderView = () => {
    switch (currentView) {
      case "Home": return <HomePage />;
      case "Dashboard": return <TeacherDashboard />;
      case "Environments": return <EnvironmentSelector />;
      case "Upload": return <DataUpload />;
      case "AR": return <ARGame />;
      case "ConfigQuiz": return <GameConfig setView={setCurrentView} />; // 1. Configurar
      case "Lobby": return <SessionLobby setView={setCurrentView} />;

      // Pasamos setCurrentView a GameTemplates para que pueda navegar
      case "Games": return <GameTemplates setView={setCurrentView} />;

      // Vistas de los Juegos Específicos
      case "GameMemory": return <MemoryGame />;
      case "GameQuiz": return <QuizGame />;

      default: return <HomePage />;
    }
  };

  return (
    <div className="font-sans bg-zinc-950 min-h-screen text-white overflow-x-hidden selection:bg-purple-500/30">
      <CustomNavbar setView={setCurrentView} activeView={currentView} />
      <main className="w-full">
        {renderView()}
      </main>
    </div>
  );
}

export default App;