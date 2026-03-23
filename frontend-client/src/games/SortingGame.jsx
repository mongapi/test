import React, { useState } from 'react';
import Card3D from '../components/canvas3D/meshes/Card3D';
import RoomCanvas from '../components/canvas3D/scenes/RoomCanvas';
import { Html } from '@react-three/drei';

export default function SortingGame() {
    const [cards, setCards] = useState([
        { id: 1, position: [-2.5, 0, 0], content: "A" },
        { id: 2, position: [0, 0, 0], content: "B" },
        { id: 3, position: [2.5, 0, 0], content: "C" },
    ]);

    const seleccionarCarta = (id) => {
        // Lógica visual: la carta seleccionada "salta" un poco
        setCards(cards.map(c =>
            c.id === id
                ? { ...c, position: [c.position[0], c.position[1] === 0 ? 0.5 : 0, c.position[2]] }
                : c
        ));
    };

    return (
        <div className="flex h-screen flex-col bg-zinc-950 text-white">
            <header className="p-6 text-center z-10 absolute w-full top-0 pointer-events-none">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
                    Sorting 3D
                </h1>
                <p className="opacity-70 mt-2">Haz click en las cartas para seleccionarlas</p>
            </header>

            <main className="flex-1 relative">
                <RoomCanvas cameraPosition={[0, 4, 8]}>
                    <group position={[0, 0.5, 0]}>
                        {cards.map(card => (
                            <Card3D
                                key={card.id}
                                position={card.position}
                                defaultFlipped={false}
                                canFlipOnClick={false}
                                onClick={() => seleccionarCarta(card.id)}
                                front={
                                    <Html transform center>
                                        <div className="bg-white text-black font-black rounded-xl shadow text-6xl flex items-center justify-center" style={{ width: '200px', height: '300px' }}>
                                            {card.content}
                                        </div>
                                    </Html>
                                }
                            />
                        ))}
                    </group>
                </RoomCanvas>
            </main>
        </div>
    );
}
