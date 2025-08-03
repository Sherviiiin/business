# مرحله Build
FROM node:18-alpine as builder

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# مرحله Serve با nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

# اضافه کردن nginx.conf سفارشی
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
