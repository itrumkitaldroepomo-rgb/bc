import cors, { CorsOptions } from 'cors';
// import { env } from './env';
import express from 'express'


const app = express()

const allowedOrigins = ['http://localhost:3000', 'http://localhost:3000'];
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

//  Izinkan dari frontend origin
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true, // kalau pakai cookies atau auth
}))


export default cors(corsOptions);
