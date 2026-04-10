# Stackly Email App

Full-stack email/contact style demo application for Jenkins CI/CD practice.

## Stack
- Frontend: React
- Backend: FastAPI
- Database: MySQL
- Reverse Proxy: Nginx
- CI/CD: Jenkins Pipeline

## Folder Structure
- `backend/` FastAPI app
- `frontend/` React app
- `deployment/` systemd and Nginx configs
- `Jenkinsfile` pipeline definition

## Before Deploying
1. Update `Jenkinsfile`:
   - `YOUR_USERNAME`
   - `DEPLOYMENT_SERVER_PRIVATE_IP`
2. Copy `.env.example` to `.env` on the deployment server:
   - `/home/ubuntu/stackly-email/backend/.env`
3. Create MySQL database and user on the deployment server.

## Backend Test
```bash
curl http://SERVER_IP/api/
curl -X POST http://SERVER_IP/api/emails -H "Content-Type: application/json" -d '{"name":"Saravanan","email":"saravanan@example.com","subject":"Test","message":"Hello"}'
curl http://SERVER_IP/api/emails
```
