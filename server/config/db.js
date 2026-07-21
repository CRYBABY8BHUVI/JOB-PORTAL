import mongoose from 'mongoose';

const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log('MongoDB connected');
    });

    try {
        await mongoose.connect(process.env.MONGODB_URI)
    } catch (err) {
        console.log('MongoDB connection error:', err.message)
    }
}

export default connectDB;