import 'dotenv/config';
import express from 'express';
import authRoutes from './routes/auth';
import usersRoutes from './routes/users';
import CookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();

// docker compose exec db psql -U demo -d auth_demo

if (!process.env.JWT_SECRET || !process.env.DATABASE_URL) {
    throw new Error('Set JWT_SECRET and DATABASE_URL in .env');
}

app.use(express.json());
app.use(CookieParser());
app.use(cors({
    origin: ['http://localhost:5173'],
    credentials: true
}));
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);

app.listen(3000, () => {
    console.log('Listening to port 3000');
});