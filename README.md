

## Docker

We use Nginx Alpine as the base image.

Build the Docker image:

docker build -t dryoo-store .

Run the container:

docker run -d --name dryoo-test -p 8080:80 dryoo-store

Open:

http://localhost:8080

## Docker Hub

Image:
YOUR_DOCKERHUB_USERNAME/dryoo-store:latest

## Kubernetes

The project uses Kubernetes Deployment
with 3 replicas.

Apply configuration:

kubectl apply -f deployment.yaml

Check Pods:

kubectl get pods

Check Deployment:

kubectl get deployments

Check Service:

kubectl get services

## Access the Website

Use Port Forward:

kubectl port-forward service/dryoo-service 8081:80

Open:

http://localhost:8081
