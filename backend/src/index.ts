import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { setupWebSocket } from './websocket';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import blogRoutes from './routes/blogs';

dotenv.config();

const app = express();
const server = createServer(app);
export const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Routes
import executeRoutes from './routes/execute';
import snippetsRoutes from './routes/snippets';
import profileRoutes from './routes/profile';
import generateInputRoutes from './routes/generate-input';

app.use('/api/execute', executeRoutes);
app.use('/api/snippets', snippetsRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/generate-input', generateInputRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// WebSocket
setupWebSocket(server);

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
