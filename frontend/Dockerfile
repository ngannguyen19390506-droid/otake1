FROM node:16.15 AS build

WORKDIR /app

COPY package.json /app/package.json
COPY yarn.lock /app/yarn.lock
RUN yarn 

COPY . /app

RUN yarn build

# 2. For Nginx setup
FROM nginx:alpine

ENV TZ=Asia/Tokyo

# Copy config nginx
COPY --from=build /app/nginx/nginx.conf /etc/nginx/conf.d/default.conf
#COPY --from=build /app/nginx/.htpasswd /etc/nginx/conf.d/.htpasswd

WORKDIR /usr/share/nginx/html

# Remove default nginx static assets
RUN rm -rf ./*

# Copy static assets from builder stage
COPY --from=build /app/build .

CMD ["nginx", "-g", "daemon off;"]
