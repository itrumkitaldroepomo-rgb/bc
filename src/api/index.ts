import express from 'express';
import cors, { CorsOptions } from 'cors';

// Buat aplikasi Express
const app = express();

// Daftar origin yang diizinkan
const allowedOrigins = ['http://localhost:3000', 'https://your-frontend-domain.com'];

const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'Content-Type', 'Content-Length', 'Accept-Encoding', 'Authorization'],
  exposedHeaders: ['Content-Length']
};

app.use(cors(corsOptions));
app.use(express.json());

// Contoh route
app.get('/api/hello', (_req, res) => {
  return res.json({ message: 'Hello from Vercel!' });
});

// Export handler untuk Vercel
import { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  app(req, res);
}
