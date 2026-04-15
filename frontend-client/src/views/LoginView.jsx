import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

export default function LoginView({ setView }) {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Integrar lógica de autenticación real aquí
        console.log("Login:", formData);
        setView("Dashboard");
    };

    return (
        <div className="flex h-screen w-full items-center justify-center p-4">
            <div className="relative w-full max-w-md">
                {/* Decoración */}
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[80px]" />
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[80px]" />

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 w-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-2xl sm:p-10"
                >
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                            <Sparkles className="h-8 w-8" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Bienvenido de vuelta</h1>
                        <p className="text-sm text-zinc-400">Ingresa tus credenciales para continuar</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div className="relative">
                                <label className="mb-2 block text-sm font-medium text-zinc-300">Correo Electrónico</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
                                        <Mail className="h-5 w-5" />
                                    </span>
                                    <input
                                        type="email"
                                        required
                                        className="w-full rounded-xl border border-white/10 bg-black/50 py-3 pl-12 pr-4 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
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
                                        className="w-full rounded-xl border border-white/10 bg-black/50 py-3 pl-12 pr-4 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer">
                                <input type="checkbox" className="rounded border-white/10 bg-black/50 accent-indigo-500" />
                                Mantenerme conectado
                            </label>
                            <a href="#" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">¿Olvidaste tu contraseña?</a>
                        </div>

                        <button
                            type="submit"
                            className="group flex w-full justify-center items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition-all hover:bg-indigo-500"
                        >
                            Iniciar Sesión <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-zinc-400">
                        ¿No tienes una cuenta?{' '}
                        <button onClick={() => setView('Register')} className="font-semibold text-indigo-400 hover:text-indigo-300">
                            Regístrate
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
