# Qurrat Ayn Association Frontend

This is a [Next.js](https://nextjs.org) project bootstrapped with `create-next-app`. It serves as the user-facing website and admin dashboard for the Qurrat Ayn Association.

## Getting Started Locally

First, install the dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The application will automatically reload if you change any of the source files.

## Installation on a Server (Production)

To deploy this Next.js application on a production server (like a VPS, DigitalOcean, or AWS EC2), follow these steps:

### 1. Clone or Upload the Code
Upload this frontend folder to your server, or clone the repository and navigate to the frontend directory:
```bash
git clone <your-repository-url>
cd qurratayn/frontend
```

### 2. Install Dependencies
Install all required Node modules:
```bash
npm install
```

### 3. Configure Environment Variables
If your frontend needs to communicate with the backend via specific URLs, you should set them in a `.env.production` or `.env.local` file. 
```bash
touch .env.production
```
*Example `.env.production`:*
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

### 4. Build the Project
Create an optimized production build of your application:
```bash
npm run build
```

### 5. Running the Application (Production)

To run the Next.js app in production so that it stays alive even if the server restarts or crashes, use a process manager like **PM2**:

**Install PM2 globally (if not already installed):**
```bash
npm install pm2 -g
```

**Start the Next.js application with PM2:**
```bash
pm2 start npm --name "qurrat-ayn-frontend" -- start
```
By default, the application will run on port `3000`.

**Save the PM2 process list to load on server startup:**
```bash
pm2 save
pm2 startup
```
*(Note: `pm2 startup` will output a command that you need to copy and run to configure the startup script).*

### 6. Set Up Nginx Reverse Proxy (Recommended)
You shouldn't serve your app directly on port `3000` to the wider internet. Instead, configure a reverse proxy like Nginx to proxy standard port 80 (HTTP) and 443 (HTTPS) traffic to `http://localhost:3000`. 

Example Nginx block:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Learn More

To learn more about Next.js, take a look at the following resources:
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js).
