
## 1. Docker Images

The project uses two Docker images:

- Frontend: `ranaaboelkhair/dryoo-frontend:latest`
- Backend: `ranaaboelkhair/dryoo-backend:latest`

Docker Hub repositories:

- https://hub.docker.com/r/ranaaboelkhair/dryoo-frontend
- https://hub.docker.com/r/ranaaboelkhair/dryoo-backend

## 2. Build Docker Images

Run these commands from the project's root directory:

```bash
docker build -t ranaaboelkhair/dryoo-frontend:latest ./frontend
docker build -t ranaaboelkhair/dryoo-backend:latest ./backend
```

## 3. Test Docker Images Locally

Start the frontend container:

```bash
docker run -d --name dryoo-frontend-test -p 8081:80 ranaaboelkhair/dryoo-frontend:latest
```

Open:

```text
http://localhost:8081
```

Start the backend container:

```bash
docker run -d --name dryoo-backend-test -p 3000:3000 ranaaboelkhair/dryoo-backend:latest
```

If the backend exposes the health endpoint, test it with:

```bash
curl http://localhost:3000/api/health
```

Expected response:

```json
{"status":"OK","message":"Dr.Yoo Backend is working"}
```

## 6. Push Images to Docker Hub

Log in:

```bash
docker login
```

Push the frontend image:

```bash
docker push ranaaboelkhair/dryoo-frontend:latest
```

Push the backend image:

```bash
docker push ranaaboelkhair/dryoo-backend:latest
```

## 4. Docker Compose

The `docker-compose.yml` file defines the frontend and backend services.

Start both services:

```bash
docker compose up -d --build
```

Check running services:

```bash
docker compose ps
```

Stop the services:

```bash
docker compose down
```

The frontend is mapped to host port `8081`, while the backend exposes port `3000` internally to the Compose network.

## 5. Kubernetes Deployment

The `fullstack.yaml` file defines:

- Backend Deployment with 2 replicas.
- Backend ClusterIP Service on port `3000`.
- Frontend Deployment with 3 replicas.
- Frontend NodePort Service on port `30081`.

Apply the Kubernetes configuration:

```bash
kubectl apply -f fullstack.yaml
```

Check Deployments:

```bash
kubectl get deployments
```

Check Pods:

```bash
kubectl get pods
```

Check Services:

```bash
kubectl get services
```

## 6. Access the Frontend

Forward the Kubernetes frontend Service to local port `8082`:

```bash
kubectl port-forward service/dryoo-frontend-service 8082:80
```

Keep the terminal open, then visit:

```text
http://localhost:8082
```

If local port `8082` is already in use, choose another available local port, for example:

```bash
kubectl port-forward service/dryoo-frontend-service 8083:80
```

## 7. Backend Health Check in Kubernetes

List the backend Pods:

```bash
kubectl get pods
```

Test the health endpoint from inside a backend Pod, replacing the Pod name with an actual name returned by Kubernetes:

```bash
kubectl exec POD_NAME -- wget -qO- http://127.0.0.1:3000/api/health
```

Expected response:

```json
{"status":"OK","message":"Dr.Yoo Backend is working"}
```

## 8. Useful Kubernetes Commands

```bash
kubectl describe pods
kubectl describe deployment dryoo-frontend-deployment
kubectl describe deployment dryoo-backend-deployment
kubectl logs POD_NAME
kubectl get nodes
kubectl get all
```

