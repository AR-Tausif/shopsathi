import { IncomingMessage, Server, ServerResponse } from "node:http";


export const gracefulShutdown = async (server: Server<typeof IncomingMessage, typeof ServerResponse>, signal: string) => {
    console.log(`\n${signal} signal received. Starting graceful shutdown...`);

    server.close(() => {
        console.log('HTTP server closed.');
        console.log('Graceful shutdown completed.');
        process.exit(0);
    });

    // Force close after 10 seconds
    setTimeout(() => {
        console.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
    }, 10000);
};