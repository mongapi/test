import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Home, Gamepad2, Upload, Layout, Activity, Settings, Power, Library, Box } from "lucide-react";
import { cn } from "@/lib/utils";

// 1. IMPORTACIÓN AUTOMÁTICA USANDO VITE (import.meta.glob)
// Esto lee tu disco duro y elimina la necesidad de importar cada archivo manualmente.
const viewsModules = import.meta.glob('./views/*.jsx', { eager: true });
const gamesModules = import.meta.glob('./games/*.jsx', { eager: true });

// Extraer vistas estructurales de la carpeta views/
const getView = (filename) => viewsModules[`./views/${filename}.jsx`]?.default || (() => <div>Error: Falta {filename}.jsx</div>);

const HomeView = getView('HomeView');
const DashboardView = getView('DashboardView');
const GameEditorView = getView('GameEditorView');
const GameChooserView = getView('GameChooserView');
const ConfigView = getView('ConfigView');
const LoginView = getView('LoginView');
const RegisterView = getView('RegisterView');
const UIKitView = getView('UIKitView');

// Componente especial utilitario de config
const GameConfig = gamesModules['./games/GameConfig.jsx']?.default || (() => <div>Error: Falta GameConfig</div>);

// Extraer dinámica e inteligentemente todos los juegos en la carpeta games/
const gameRoutes = Object.entries(gamesModules)
  .filter(([path]) => !path.includes('GameConfig')) // Sacamos la de config
  .map(([path, module]) => {
    // Convierte './games/MemoryGame3D.jsx' en 'MemoryGame3D'
    const name = path.split('/').pop().replace('.jsx', '');
    // Captura el Componente (soporta si usas 'export default' o 'export const')
    const Component = module.default || Object.values(module)[0] || (() => <div>Empty</div>);

    return {
      name,
      path: `/jugar/${name.toLowerCase()}`, // Ejemplo de ruta: /jugar/memorygame3d
      Component
    };
  });

// --- NAVBAR COMPONENT (Interno) ---
const NavItem = ({ icon: Icon, label, viewName, activeView, setView }) => (
  <motion.button
    whileHover={{ scale: 1.1, x: 5 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setView(viewName)}
    className={cn(
      "relative p-3 rounded-xl transition-all duration-300 group flex items-center gap-4 w-full overflow-hidden",
      activeView === viewName || (activeView.startsWith("Game") && viewName === "Games") || (activeView.startsWith("Config") && viewName === "Config")
        ? "bg-blue-500/20 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
        : "text-zinc-500 hover:text-white hover:bg-white/5"
    )}
  >
    <Icon className="w-6 h-6 z-10 relative" />
    <span className="text-sm font-bold tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 absolute left-14">{label}</span>
    {(activeView === viewName || (activeView.startsWith("Game") && viewName === "Games") || (activeView.startsWith("Config") && viewName === "Config")) && <div className="absolute inset-0 border-l-2 border-blue-500" />}
  </motion.button>
);

const CustomNavbar = ({ setView, activeView }) => {
  return (
    <motion.nav className="fixed left-0 top-0 h-screen w-20 hover:w-64 bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 z-50 flex flex-col items-center py-8 transition-all duration-500 ease-out group">
      <div className="mb-12 relative cursor-pointer" onClick={() => setView("Home")}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="w-12 h-12 rounded-full border-2 border-dashed border-blue-500 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 blur-md absolute" />
        </motion.div>
      </div>
      <div className="flex-1 w-full px-4 space-y-4">
        <NavItem icon={Home} label="INICIO" viewName="Home" activeView={activeView} setView={setView} />
        <NavItem icon={Activity} label="DASHBOARD" viewName="Dashboard" activeView={activeView} setView={setView} />
        <NavItem icon={Gamepad2} label="JUEGOS" viewName="Games" activeView={activeView} setView={setView} />
        <NavItem icon={Library} label="PLANTILLAS" viewName="Templates" activeView={activeView} setView={setView} />
        <NavItem icon={Box} label="UI KIT" viewName="UIKit" activeView={activeView} setView={setView} />
        <NavItem icon={Settings} label="CONFIG" viewName="Config" activeView={activeView} setView={setView} />
        <NavItem icon={Power} label="PERFIL" viewName="Login" activeView={activeView} setView={setView} />
      </div>
    </motion.nav>
  );
};

// --- CONTENIDO ENRUTADO ---
function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // Diccionario base estático para vistas estructurales e identificadores legacy antiguos
  const baseViewToPath = {
    "Home": "/",
    "Dashboard": "/dashboard",
    "Login": "/login",
    "Register": "/registro",
    "Games": "/juegos",
    "Templates": "/plantillas",
    "UIKit": "/uikit",
    "Config": "/config",
    "ConfigQuiz": "/config/crear-quiz",
    "Lobby": "/lobby",
    // Sobrescribimos y mantenemos tus antiguos nombres estáticos de GameChooserView para no romper nada viejo:
    "GameQuiz": "/jugar/fastquiz",
    "GameMemory": "/jugar/memorygame",
    "GameMemory3D": "/jugar/memorygame3d",
    "GameSortingGame": "/jugar/sortinggame",
    "GameCompletarEnunciado": "/jugar/completarenunciado",
    "GameOrdenarCronologias": "/jugar/ordenarcronologias",
    "GameShooter3D": "/jugar/shooter3d",
    "GameAdivinaQue3D": "/jugar/adivinaque3d",
    "GameOrbitalOrder": "/jugar/orbitalorder"
  };

  // Añadimos dinámicamente las rutas de todo lo demás
  const viewToPath = { ...baseViewToPath };
  gameRoutes.forEach(game => {
    // Ahora si en el futuro haces setView('MySuperJuego'), sabrá ir a /jugar/mysuperjuego automáticamente
    viewToPath[game.name] = game.path;
  });

  const setView = (viewName) => {
    const route = viewToPath[viewName];
    if (route) {
      navigate(route);
    } else {
      console.warn("Ruta no encontrada para:", viewName);
      navigate("/");
    }
  };

  let activeView = "Home";
  for (const [viewName, path] of Object.entries(baseViewToPath)) {
    if (location.pathname === path) {
      activeView = viewName;
    }
  }

  if (location.pathname.startsWith('/jugar/')) {
    activeView = Object.keys(viewToPath).find(k => viewToPath[k] === location.pathname) || activeView;
  }

  return (
    <div className="font-sans bg-zinc-950 min-h-screen text-white overflow-x-hidden selection:bg-blue-500/30 w-full flex">
      <CustomNavbar setView={setView} activeView={activeView} />
      <main className="flex-1 min-w-0 relative">
        <Routes>
          {/* Rutas Críticas Fijas */}
          <Route path="/" element={<HomeView setView={setView} />} />
          <Route path="/dashboard/:sessionId?" element={<DashboardView setView={setView} />} />
          <Route path="/login" element={<LoginView setView={setView} />} />
          <Route path="/registro" element={<RegisterView setView={setView} />} />
          <Route path="/juegos" element={<GameEditorView setView={setView} />} />
          <Route path="/plantillas" element={<GameEditorView setView={setView} />} />
          <Route path="/uikit" element={<UIKitView setView={setView} />} />
          <Route path="/config" element={<ConfigView setView={setView} />} />
          <Route path="/config/crear-quiz" element={<GameConfig setView={setView} />} />
          <Route path="/lobby" element={<GameChooserView setView={setView} />} />

          {/* RUTAS GENERADAS MÁGICAMENTE */}
          {/* Por cada archivo .jsx en la carpeta games/, se crea una ruta de Router transparente */}
          {gameRoutes.map(({ name, path, Component }) => (
            <Route
              key={name}
              path={path}
              element={<Component setView={setView} />}
            />
          ))}

          <Route path="*" element={<HomeView setView={setView} />} />
        </Routes>
      </main>
    </div>
  );
}

// --- APP PRINCIPAL ---
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}