# Use lightweight Node.js image
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install app dependencies
COPY package*.json ./
RUN npm install --production

# Copy source code
COPY . .

# If you want to run with nodemon for hot-reload (development), use:
# CMD ["npx", "nodemon", "Code.js"]
COPY key.pem ./src/
COPY cert.pem ./src/

# Expose app port (set this according to your express app, e.g., 4000)
EXPOSE 3001

# Start the app
CMD ["node", "src/index.js"]


