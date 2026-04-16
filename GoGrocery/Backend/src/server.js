const http = require('http');
const dotenv = require('dotenv');
const socketio = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');

dotenv.config();

// Connect to Database
connectDB();

const server = http.createServer(app);

// Initialize Socket.io
const io = socketio(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// Attach io to app
app.set('io', io);

io.on('connection', (socket) => {
    console.log('New client connected', socket.id);

    socket.on('joinOrder', (orderId) => {
        socket.join(orderId);
        console.log(`Socket ${socket.id} joined order room: ${orderId}`);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
