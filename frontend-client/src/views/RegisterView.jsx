import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, UserPlus } from 'lucide-react';

export default function RegisterView({ setView }) {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Integrar lógica de registro real aquí
        console.log("Register:", formData);
        setView("Dashboard");
    };

    return (
        <div className="flex min-h-screen w-full items-center justify-center p-4">
            <div className="relative w-full max-w-md">
                {/* Decoración */}
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-break/20 blur-[80px]" />
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-terra/20 blur-[80px]" />

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 w-full glass-card p-8 sm:p-10 rounded-3xl"
                >
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-break/20 text-break border border-break/30">
                            <UserPlus className="h-8 w-8" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-white mb-2 font-display">Crear una cuenta</h1>
                        <p className="text-sm text-zinc-400">Únete a nosotros para empezar a crear</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div className="relative">
                                <label className="mb-2 block text-sm font-medium text-zinc-300">Nombre Completo</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
                                        <User className="h-5 w-5" />
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        className="w-full rounded-xl border border-white/10 bg-surface/50 py-3 pl-12 pr-4 text-white placeholder-zinc-500 focus:border-break focus:outline-none focus:ring-1 focus:ring-break transition-colors"
                                        placeholder="Tu Nombre"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="relative">
                                <label className="mb-2 block text-sm font-medium text-zinc-300">Correo Electrónico</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
                                        <Mail className="h-5 w-5" />
                                    </span>
                                    <input
                                        type="email"
                                        required
                                        className="w-full rounded-xl border border-white/10 bg-surface/50 py-3 pl-12 pr-4 text-white placeholder-zinc-500 focus:border-break focus:outline-none focus:ring-1 focus:ring-break transition-colors"
                                        placeholder="tu@correo.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="relative">
                                <label className="mb-2 block text-sm font-medium text-zinc-300">Contraseña</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
                                        <Lock className="h-5 w-5" />
                                    </span>
                                    <input
                                        type="password"
                                        required
                                        className="w-full rounded-xl border border-white/10 bg-surface/50 py-3 pl-12 pr-4 text-white placeholder-zinc-500 focus:border-break focus:outline-none focus:ring-1 focus:ring-break transition-colors"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary flex w-full justify-center items-center gap-2 group"
                        >
                            Registrarse <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-zinc-400">
                        ¿Ya tienes una cuenta?{' '}
                        <button onClick={() => setView('Login')} className="font-semibold text-break hover:text-break/80">
                            Inicia Sesión
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
