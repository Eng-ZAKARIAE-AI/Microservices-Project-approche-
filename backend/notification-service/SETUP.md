#!/usr/bin/env pwsh
<#
.SYNOPSIS
Quick start guide for the Notification Service

.DESCRIPTION
This script provides step-by-step instructions for setting up and running the Notification Service

.EXAMPLE
.\setup-notification-service.ps1
#>

# Notification Service Setup Guide

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║      🔔 Notification Service - Setup Guide            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 STEP 1: Verify Prerequisites" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "✓ Node.js 18+    (Run: node --version)"
Write-Host "✓ PostgreSQL 13+ (Run: psql --version)"
Write-Host "✓ npm or yarn    (Run: npm --version)"
Write-Host ""

Write-Host "📁 STEP 2: Navigate to Service" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Command:"
Write-Host "  cd backend/notification-service" -ForegroundColor Cyan
Write-Host ""

Write-Host "📦 STEP 3: Install Dependencies" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Command:"
Write-Host "  npm install" -ForegroundColor Cyan
Write-Host ""

Write-Host "⚙️  STEP 4: Configure Environment" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Commands:"
Write-Host "  cp .env.example .env" -ForegroundColor Cyan
Write-Host ""
Write-Host "Edit .env file and update:" -ForegroundColor White
Write-Host "  • SMTP_HOST (e.g., smtp.gmail.com)"
Write-Host "  • SMTP_USER (your email)"
Write-Host "  • SMTP_PASSWORD (your app password)"
Write-Host "  • DB_HOST, DB_USER, DB_PASSWORD"
Write-Host ""

Write-Host "🗄️  STEP 5: Setup Database" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Option A - Using psql:"
Write-Host "  psql -h localhost -U postgres -d leave_management -f migrations/001_create_notifications_table.sql" -ForegroundColor Cyan
Write-Host ""
Write-Host "Option B - Using Docker Compose (auto-setup):"
Write-Host "  docker-compose up postgres notification-service" -ForegroundColor Cyan
Write-Host ""

Write-Host "🚀 STEP 6: Start Service" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Option A - Development Mode:"
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Option B - Docker:"
Write-Host "  docker build -t notification-service ." -ForegroundColor Cyan
Write-Host "  docker run -p 3003:3003 --env-file .env notification-service" -ForegroundColor Cyan
Write-Host ""

Write-Host "✅ STEP 7: Verify Service is Running" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Health Check:"
Write-Host "  curl http://localhost:3003/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "Expected Response:"
Write-Host '  {' -ForegroundColor Green
Write-Host '    "status": "ok",' -ForegroundColor Green
Write-Host '    "service": "notification-service",' -ForegroundColor Green
Write-Host '    "timestamp": "..."' -ForegroundColor Green
Write-Host '  }' -ForegroundColor Green
Write-Host ""

Write-Host "📧 STEP 8: Send Test Notification" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Command:"
Write-Host @'
curl -X POST http://localhost:3003/api/notifications/send-email `
  -H "Content-Type: application/json" `
  -d '{
    "userId": "test-user-1",
    "type": "leave_approved",
    "recipientEmail": "user@example.com",
    "recipientName": "John Doe",
    "leaveStartDate": "2024-02-01",
    "leaveEndDate": "2024-02-07",
    "approverName": "Admin Manager",
    "language": "fr"
  }'
'@ -ForegroundColor Cyan
Write-Host ""

Write-Host "📊 STEP 9: Query Notifications" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "List all notifications:"
Write-Host "  curl http://localhost:3003/api/notifications" -ForegroundColor Cyan
Write-Host ""
Write-Host "Get specific type:"
Write-Host "  curl http://localhost:3003/api/notifications/type/leave_approved" -ForegroundColor Cyan
Write-Host ""

Write-Host "🔗 API Endpoints" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "GET  /health" -ForegroundColor Green
Write-Host "     → Service health check"
Write-Host ""
Write-Host "POST /api/notifications/send-email" -ForegroundColor Green
Write-Host "     → Send email notification"
Write-Host ""
Write-Host "GET  /api/notifications" -ForegroundColor Green
Write-Host "     → List all notifications (pagination)"
Write-Host ""
Write-Host "GET  /api/notifications/user/:userId" -ForegroundColor Green
Write-Host "     → Get user's notifications"
Write-Host ""
Write-Host "GET  /api/notifications/:id" -ForegroundColor Green
Write-Host "     → Get specific notification"
Write-Host ""
Write-Host "GET  /api/notifications/type/:type" -ForegroundColor Green
Write-Host "     → Filter by type"
Write-Host ""
Write-Host "POST /api/notifications/retry-failed" -ForegroundColor Green
Write-Host "     → Retry failed notifications"
Write-Host ""
Write-Host "DELETE /api/notifications/:id" -ForegroundColor Green
Write-Host "        → Delete notification"
Write-Host ""

Write-Host "🐛 Troubleshooting" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "❌ Port 3003 already in use?"
Write-Host "   → Change PORT in .env"
Write-Host ""
Write-Host "❌ SMTP Connection Error?"
Write-Host "   → Verify SMTP credentials in .env"
Write-Host "   → Check firewall/network access to SMTP server"
Write-Host ""
Write-Host "❌ Database Connection Error?"
Write-Host "   → Ensure PostgreSQL is running"
Write-Host "   → Check DB_HOST, DB_USER, DB_PASSWORD in .env"
Write-Host "   → Run migrations: psql -f migrations/001_create_notifications_table.sql"
Write-Host ""
Write-Host "❌ Emails not sending?"
Write-Host "   → Check notification status: GET /api/notifications"
Write-Host "   → Look for error messages in status"
Write-Host "   → Enable debug logging in code"
Write-Host ""

Write-Host "📚 Documentation" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "Full documentation: README.md"
Write-Host "Implementation details: ../../NOTIFICATION_SERVICE_REPORT.md"
Write-Host ""

Write-Host "✨ Ready to send notifications! 🎉" -ForegroundColor Green
Write-Host ""
