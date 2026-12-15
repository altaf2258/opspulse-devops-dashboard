# OpsPulse — DevOps Command Center

A dark, responsive DevOps dashboard demo built with React + Vite. Designed as a portfolio/practice frontend for Docker and GitHub Actions CI/CD.

## Features
- Dark command-center UI with responsive layout
- Infrastructure/service health overview
- Deployment history with search
- Simulated deployment action (adds a deployment, then marks it successful)
- Pipeline execution visualization
- Recent alerts with clear-all action
- Dockerfile with multi-stage build and Nginx health endpoint

> All metrics, services, alerts, and deployments are mock demo data. This app does not connect to AWS, Kubernetes, Prometheus, Grafana, GitHub, or any real infrastructure.

## Run locally
```bash
npm install
npm run dev
```
Open the local Vite URL shown in the terminal.

## Build
```bash
npm run build
```

## Run with Docker
```bash
docker build -t opspulse-dashboard .
docker run -d --name opspulse -p 8080:80 opspulse-dashboard
```
Open `http://localhost:8080`; health check: `http://localhost:8080/health`.

## Publish to Docker Hub
```bash
docker login
docker build -t YOUR_DOCKERHUB_USERNAME/opspulse-dashboard:latest .
docker push YOUR_DOCKERHUB_USERNAME/opspulse-dashboard:latest
```

## GitHub Actions
1. Push this project to a GitHub repository on the `main` branch.
2. Create a Docker Hub access token.
3. In GitHub repository **Settings → Secrets and variables → Actions**, add:
   - `DOCKERHUB_USERNAME`
   - `DOCKERHUB_TOKEN`
4. Push a commit to `main`. Pull requests build the image without publishing; pushes to `main` and manual runs publish `latest` and commit-SHA tags.

## Deploy on Ubuntu
Once the workflow publishes the image:
```bash
docker pull YOUR_DOCKERHUB_USERNAME/opspulse-dashboard:latest
docker rm -f opspulse 2>/dev/null || true
docker run -d --name opspulse --restart unless-stopped -p 8080:80 YOUR_DOCKERHUB_USERNAME/opspulse-dashboard:latest
```
Allow inbound TCP port `8080` in your cloud security group/firewall, then visit `http://YOUR_SERVER_PUBLIC_IP:8080`.

## Suggested next practice
Extend the workflow with image scanning (Trivy), then add an SSH-based deployment job using GitHub Actions secrets. Do not put server credentials in the repository.
