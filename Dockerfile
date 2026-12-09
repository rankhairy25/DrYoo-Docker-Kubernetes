FROM nginx:alpine

# Copy the Dr.Yoo static website into Nginx web root
COPY . /usr/share/nginx/html

EXPOSE 80
