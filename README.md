# CI/CD Pipeline with GitHub Actions, Docker and Kubernetes

A simple Node.js app that is deployed automatically to Kubernetes (Minikube) on AWS EC2.

## How it works
1. Code is pushed to GitHub.
2. CI builds a Docker image and pushes it to Docker Hub.
3. CD connects to EC2 and deploys the new image to Kubernetes.

## Tools used
- Node.js and Express
- Docker and Docker Hub
- GitHub Actions
- Kubernetes (Minikube)
- AWS EC2

## Project structure
    app.js                 Web application
    Dockerfile             Builds the image
    k8s/                   Deployment and Service files
    .github/workflows/     CI and CD pipelines

## Run locally
    npm install
    npm start

Open http://localhost:3000

## GitHub secrets needed
DOCKER_USERNAME, DOCKER_TOKEN, EC2_HOST, EC2_USER, EC2_SSH_KEY

## What I learned
- Automating build and deployment with GitHub Actions
- Running containers in Kubernetes
- Troubleshooting memory limits and secret errors