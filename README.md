# Dockerized Node.js + Express + MongoDB App

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-lightgrey)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-brightgreen)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://www.docker.com/)

**A 100% practice-oriented project to master Docker and Docker Compose**  
Full-stack Node.js + MongoDB application running completely inside containers.

## Project Objective

The primary goal is to practice modern Docker workflows on a real (but simple) application:

- Writing an efficient `Dockerfile` (based on `node:alpine`)
- Managing multiple services with `docker-compose.yml`
- Communication between containers via a custom Docker network
- Live code reloading using volume mounts
- Separating concerns:
  - `node_app` → production-like container
  - `mongo_db` → persistent MongoDB
  - `node_utility` → helper container for running `npm` commands

## Prerequisites

- Docker ≥ 20.10
- Docker Compose ≥ v2

## How to Run (One-liner)

```bash
git clone https://github.com/omarwaleed750/dockerized_node_app.git
cd dockerized_node_app
docker-compose up -d --build
```
