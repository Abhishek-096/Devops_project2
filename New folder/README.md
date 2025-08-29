# MERN CI/CD Project

This project provides an enterprise-style CI/CD pipeline for a MERN stack using Jenkins and Docker.

## Quick start (local with Docker Compose)

1. Copy env samples:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.example frontend/.env`
2. Start stack:
   - `docker compose up -d --build`
3. Open UI: `http://localhost:3000` (API on `http://localhost:4000`).

## Jenkins pipeline

- Stages: Checkout  Backend Install/Test  Frontend Install/Test  Build Docker Images  Deploy with Compose.
- Configure an agent with Docker + Node and set a credential id `docker-registry` if you plan to push images.

## Structure
- `backend`: Express + Mongo API with CRUD sample.
- `frontend`: React (Vite) app calling the API.
- `docker-compose.yml`: local dev/prod-like orchestration.
- `Jenkinsfile`: declarative pipeline.

## Scripts
- Backend: `npm run dev` for local development.
- Frontend: `npm run dev` for local development (set `VITE_API_BASE`).
