#!/bin/bash

echo "🚀 Levantando MonGame..."

# Levantar todos los contenedores
docker compose up -d

echo ""
echo "⏳ Esperando a que los servicios estén listos..."
sleep 4

# Verificar que Laravel responde
until docker exec mongame-app php artisan --version > /dev/null 2>&1; do
    echo "   ...esperando Laravel..."
    sleep 2
done

echo ""
echo "✅ MonGame listo:"
echo "   🌐 Laravel API  → http://localhost:8000"
echo "   ⚡ Reverb WS    → ws://localhost:8006"
echo "   🎨 Frontend     → http://localhost:5173"
echo "   🗄️  pgAdmin      → http://localhost:5050"
echo ""
echo "📋 Comandos útiles:"
echo "   Logs:         docker compose logs -f"
echo "   Logs Laravel: docker compose logs -f app"
echo "   Logs Reverb:  docker compose logs -f reverb"
echo "   Artisan:      docker exec mongame-app php artisan <comando>"
echo "   Parar todo:   docker compose down"
echo ""