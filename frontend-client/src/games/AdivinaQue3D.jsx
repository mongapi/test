import React from 'react';
import Card3D from '../components/canvas3D/meshes/Card3D';
import RoomCanvas from '../components/canvas3D/scenes/RoomCanvas';

export default function AdivinaQue3D() {
    return (
        <div className="flex h-screen flex-col bg-zinc-950 text-white">
            <header className="p-6 text-center z-10">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
                    Adivina Qué 3D
                </h1>
                <p className="opacity-70 mt-2">Haz click en la carta para girarla o arrastra la cámara</p>
            </header>

            <main className="flex-1 relative">
                {/* 
                  Todo el contenido 3D DEBE ir dentro del RoomCanvas (que por debajo es un <Canvas> de React Three Fiber).
                  La UI normal 2D (texto, botones) va fuera del RoomCanvas.
                */}
                <RoomCanvas cameraPosition={[0, 1.5, 6]}>
                    <Card3D
                        position={[0, 0, 0]}
                        defaultFlipped={false}
                        hoverEffect={true}
                    />
                </RoomCanvas>
            </main>
        </div>
    );
}
