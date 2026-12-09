# Dr.Yoo Store — Docker & Kubernetes

This repository contains the original static Dr.Yoo website plus Docker and Kubernetes deployment files.

## Website files
- HTML pages, CSS, JavaScript, and local product/logo images.

## Docker (after installing/running Docker Desktop)
```bash
docker build -t dryoo-store .
docker run --name dryoo-test -d -p 8080:80 dryoo-store
```
Open http://localhost:8080

Stop and remove the test container:
```bash
docker stop dryoo-test
docker rm dryoo-test
```

## Docker Hub
Replace YOUR_DOCKERHUB_USERNAME in deployment.yaml with your Docker Hub username. Build/tag/push commands:
```bash
docker tag dryoo-store YOUR_DOCKERHUB_USERNAME/dryoo-store:latest
docker push YOUR_DOCKERHUB_USERNAME/dryoo-store:latest
```

## Kubernetes
```bash
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods
kubectl get services
```
The Deployment requests 3 replicas.
