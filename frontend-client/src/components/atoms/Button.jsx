import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Definimos las variantes de estilo fuera para que esté ordenado
const variants = {
  primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/30 border border-blue-400/20",
  neon: "bg-slate-900 border-2 border-purple-500 text-purple-400 hover:bg-purple-500/10 hover:text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]",
  danger: "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/30",
  ghost: "bg-transparent hover:bg-white/10 text-slate-300"
};

export const Button = ({ 
  children, 
  className, 
  variant = 'primary', // Por defecto será azul (primary)
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all duration-300 transform active:scale-95 tracking-wide cursor-pointer flex items-center justify-center gap-2";

  return (
    <button
      // twMerge y clsx juntan los estilos base + la variante + tus clases extra
      className={twMerge(clsx(baseStyles, variants[variant], className))}
      {...props}
    >
      {children}
    </button>
  );
};