import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "lucide-react" // Ojo, necesitarás iconos luego

export function SessionCard({ title, subject, status }) {
    return (
        // Usamos Tailwind para "tunear" el componente base de Shadcn
        <Card className="w-[350px] border-zinc-800 bg-zinc-950/50 backdrop-blur-md text-white shadow-xl hover:border-primary/50 transition-all duration-300">

            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-cyber tracking-widest text-xl">{title}</CardTitle>
                    {/* Simulación de un badge de estado */}
                    <span className="text-xs font-bold px-2 py-1 rounded bg-green-500/20 text-green-400 border border-green-500/50">
                        {status}
                    </span>
                </div>
                <CardDescription className="text-zinc-400">Asignatura: {subject}</CardDescription>
            </CardHeader>

            <CardContent>
                <div className="h-24 bg-zinc-900/50 rounded-md border border-zinc-800 flex items-center justify-center">
                    <p className="text-zinc-600 italic">Gráfico de actividad...</p>
                </div>
            </CardContent>

            <CardFooter className="flex justify-between">
                <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-zinc-300">Detalles</Button>
                <Button className="bg-primary hover:bg-primary/80 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                    Entrar
                </Button>
            </CardFooter>
        </Card>
    )
}