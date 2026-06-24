import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

export let io: Server;

export const setupWebSocket = (server: HttpServer) => {
    io = new Server(server, {
        cors: {
            origin: '*', // Adjust for production
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket: Socket) => {
        console.log(`Client connected: ${socket.id}`);

        socket.on('join-session', (sessionId: string) => {
            socket.join(sessionId);
            console.log(`Socket ${socket.id} joined session ${sessionId}`);
        });

        socket.on('leave-session', (sessionId: string) => {
            socket.leave(sessionId);
            console.log(`Socket ${socket.id} left session ${sessionId}`);
        });

        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
    });
};

export const broadcastExecutionFrame = (sessionId: string, frame: any) => {
    if (io) {
        io.to(sessionId).emit('execution-frame', frame);
    }
};
