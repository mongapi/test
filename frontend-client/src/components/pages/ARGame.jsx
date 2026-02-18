import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ScanLine } from "lucide-react";

export default function ARGame({ setView }) {

    // Limpieza al salir: AR.js a veces deja la cámara encendida, esto fuerza el apagado
    useEffect(() => {
        return () => {
            const video = document.querySelector('video');
            if (video) {
                video.srcObject.getTracks().forEach(track => track.stop());
                video.remove();
            }
        };
    }, []);

    return (
        <div className="h-screen w-full bg-black relative overflow-hidden">

            {/* UI SUPERPUESTA (HUD) */}
            <div className="absolute top-0 left-0 w-full z-50 p-4 flex justify-between items-start pointer-events-none">
                <Button
                    onClick={() => window.location.reload()} // Hack rápido para limpiar escena AR
                    className="pointer-events-auto bg-black/50 backdrop-blur border border-white/20 text-white"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> SALIR
                </Button>
                <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-1 rounded animate-pulse font-mono text-xs">
                    REC ● LIVE FEED
                </div>
            </div>

            {/* MIRA DE FRANCOTIRADOR / ESCÁNER */}
            <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none opacity-50">
                <div className="w-64 h-64 border-2 border-purple-500 rounded-lg relative">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-purple-400 -mt-1 -ml-1"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-purple-400 -mt-1 -mr-1"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-purple-400 -mb-1 -ml-1"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-purple-400 -mb-1 -mr-1"></div>
                    <ScanLine className="w-full h-full text-purple-500/20 animate-pulse" />
                </div>
                <p className="absolute mt-80 text-white font-mono text-sm tracking-widest bg-black/50 px-2">BUSCANDO MARCADOR [HIRO]...</p>
            </div>

            {/* ESCENA 3D (Esto es HTML puro dentro de React) */}
            {/* Ignoramos errores de linter porque a-scene no es estándar de React */}
            <a-scene
                embedded
                arjs="sourceType: webcam; debugUIEnabled: false;"
                className="w-full h-full absolute top-0 left-0 z-10"
            >
                {/* EL MARCADOR "HIRO" (Es el default) */}
                <a-marker preset="hiro">
                    {/* EL CUBO MÁGICO */}
                    <a-box
                        position="0 0.5 0"
                        material="color: #a855f7; opacity: 0.8; transparent: true"
                        animation="property: rotation; to: 0 360 0; loop: true; dur: 3000"
                    >
                    </a-box>
                    <a-text value="SYNAPSE NODE" position="-0.5 1.5 0" color="white"></a-text>
                </a-marker>
                <a-entity camera></a-entity>
            </a-scene>
        </div>
    );
}