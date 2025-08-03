FROM node:18-alpine

WORKDIR /app

# نصب پکیج‌ها فقط از روی package*.json
COPY package*.json ./
RUN npm install --production

# کپی همه سورس کدها و فایل‌های لازم
COPY . .

# اگر فایل‌های key.pem و cert.pem داخل پوشه پروژه (کنار Dockerfile) هستند
# و باید داخل src باشند، این دو خط را اضافه کن:
COPY key.pem ./src/
COPY cert.pem ./src/

# اکسپوز پورت سرور (بر اساس index.js شما)
EXPOSE 3002

# اجرای سرور اصلی
CMD ["node", "src/index.js"]
