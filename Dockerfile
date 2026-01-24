# Simple Dockerfile to serve the static site with nginx
FROM nginx:alpine
COPY ./ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
