#!/bin/bash

# KTL Backend Startup Script
# This script starts the backend server with proper error handling

cd "$(dirname "$0")/backend"

echo "🚀 Starting KTL Backend Server..."
echo ""

# Check if PostgreSQL is running
if ! pg_isready -q; then
    echo "⚠️  PostgreSQL is not running. Starting it..."
    brew services start postgresql@14
    sleep 2
fi

# Check database exists
if ! psql -lqt | cut -d \| -f 1 | grep -qw ktl_instructions; then
    echo "⚠️  Database 'ktl_instructions' not found. Creating it..."
    createdb ktl_instructions
    echo "Running migrations..."
    psql ktl_instructions < src/migrations/001_create_lookup_table.sql
    psql ktl_instructions < src/migrations/002_create_instructions_table.sql
    node load-csv-simple.js
fi

echo "✓ Prerequisites checked"
echo ""
echo "Starting server on port 3001..."
echo "Press Ctrl+C to stop"
echo ""

# Start the server using npx tsx (will download if needed)
npx --yes tsx watch src/server.ts

