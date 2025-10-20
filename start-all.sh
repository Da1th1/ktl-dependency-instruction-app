#!/bin/bash

echo "🚀 Starting KTL Dependency Instruction App..."
echo ""

# Kill any existing processes
echo "Stopping existing processes..."
killall node 2>/dev/null
sleep 2

# Start backend
echo "Starting backend on port 3001..."
cd backend && npx tsx watch src/server.ts > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

sleep 3

# Start frontend
echo "Starting frontend on port 5173..."
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!

sleep 3

# Check if both are running
echo ""
echo "Checking services..."
if lsof -i :3001 > /dev/null 2>&1; then
    echo "✅ Backend running on http://localhost:3001"
else
    echo "❌ Backend failed to start (check backend.log)"
fi

if lsof -i :5173 > /dev/null 2>&1; then
    echo "✅ Frontend running on http://localhost:5173"
else
    echo "❌ Frontend failed to start (check frontend.log)"
fi

echo ""
echo "📝 Logs:"
echo "  Backend: tail -f backend.log"
echo "  Frontend: tail -f frontend.log"
echo ""
echo "🌐 Open: http://localhost:5173"
echo "🔧 API Health: curl http://localhost:3001/api/health"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
trap "echo ''; echo 'Stopping services...'; killall node 2>/dev/null; exit" INT TERM
wait

