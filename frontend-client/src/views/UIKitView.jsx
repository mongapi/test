import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GlowTag } from "@/components/ui/glow-tag";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AuroraBackground } from "@/components/organisms/AuroraBackground";
import { GlowIconButton } from "@/components/organisms/GlowIconButton";
import {
    PlusCircle, ClipboardList, RotateCcw,
    CheckCircle2, MinusCircle, XCircle, StopCircle, ArrowDownToLine, Figma, Zap, Gamepad2, Brain
} from "lucide-react";

export default function UIKitView() {
    return (
        <AuroraBackground className="pl-0 lg:pl-20">
            <div className="h-screen p-8 lg:p-12 overflow-y-auto w-full">
                <div className="mb-12">
                    <h1 className="text-4xl font-black font-display text-white mb-2">SISTEMA DE DISEÑO</h1>
                    <p className="text-zinc-400">Previsualización de Componentes Atómicos y Organismos</p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* -- GLOW TAGS (NUEVO COMPONENTE) -- */}
                    <Card className="glass-card col-span-1 xl:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-white font-display text-2xl">Glow Tags (Atomic)</CardTitle>
                            <CardDescription>Etiquetas brillantes con un efecto neumórfico/cristalino.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-6 items-center justify-center p-12 bg-black/50 rounded-xl border border-white/5">
                            <GlowTag color="cyan" icon={CheckCircle2}>In progress</GlowTag>
                            <GlowTag color="purple" icon={PlusCircle}>To-do</GlowTag>
                            <GlowTag color="yellow" icon={ClipboardList}>In Review</GlowTag>

                            <div className="w-full h-2"></div>

                            <GlowTag color="purple" icon={CheckCircle2}>Design Review</GlowTag>
                            <GlowTag color="orange" icon={RotateCcw}>Rework</GlowTag>
                            <GlowTag color="green" icon={CheckCircle2}>Done</GlowTag>
                            <GlowTag color="pink" icon={MinusCircle}>Not Started</GlowTag>

                            <div className="w-full h-2"></div>

                            <GlowTag color="red" icon={XCircle}>Blocked</GlowTag>
                            <GlowTag color="blue" icon={StopCircle}>On Hold</GlowTag>
                            <GlowTag color="gray" icon={ArrowDownToLine}>Archived</GlowTag>
                        </CardContent>
                    </Card>

                    {/* -- GLOW SQUIRCLE BUTTONS (ORGANISM) -- */}
                    <Card className="glass-card col-span-1 xl:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-white font-display text-2xl">Glow Icon Buttons (Organisms)</CardTitle>
                            <CardDescription>Botones cuadrados "squircle" hiperrealistas con luces especulares, neón interior y granito estelar.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-12 items-center justify-center p-12 bg-[#09090b] rounded-xl border border-white/5">
                            <GlowIconButton color="blue" icon={Figma} />
                            <GlowIconButton color="purple" icon={Brain} />
                            <GlowIconButton color="terra" icon={Zap} />
                            <GlowIconButton color="green" icon={Gamepad2} />
                        </CardContent>
                    </Card>

                    {/* -- BASIC UI ELEMENTS -- */}
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-white font-display">Botones y Badges (Atomics)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-wrap items-center gap-4">
                                <Button className="btn-primary">Botón Principal</Button>
                                <Button variant="secondary" className="bg-surface text-white hover:bg-white/10">Secundario</Button>
                                <Button variant="outline" className="border-break text-break hover:bg-break/10">Outline</Button>
                                <Button variant="ghost" className="text-zinc-300 hover:text-white hover:bg-white/5">Ghost</Button>
                            </div>
                            <Separator className="bg-white/10" />
                            <div className="flex flex-wrap gap-4">
                                <Badge variant="default" className="bg-break text-void">Default Badge</Badge>
                                <Badge variant="secondary" className="bg-surface border border-white/10">Secondary</Badge>
                                <Badge variant="outline" className="border-terra text-terra">Outline Terra</Badge>
                                <Badge variant="destructive" className="bg-red-500/20 text-red-400 border border-red-500/50">Destructive</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* -- FORM ELEMENTS -- */}
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-white font-display">Formularios (Atomics)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-zinc-300">Correo Electrónico</Label>
                                <Input type="email" placeholder="usuario@email.com" className="bg-surface/50 border-white/10 focus:border-break focus:ring-break" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-zinc-300">Avatar Component</Label>
                                <div className="flex items-center gap-4">
                                    <Avatar className="w-12 h-12 border-2 border-break">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <Avatar className="w-12 h-12 border-2 border-terra">
                                        <AvatarFallback className="bg-terra/20 text-terra font-bold">JD</AvatarFallback>
                                    </Avatar>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuroraBackground>
    );
}
