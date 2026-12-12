import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { logger } from '../../pkg/logger/logger.js';

const connectDB = async () => {
    try {
        await mongoose.connect(env.db.url, { serverSelectionTimeoutMS: 10000 });
        logger.info('MongoDB connected');
    } catch (err) {
        logger.error(`MongoDB connection error: ${err.message}`);
        throw err;
    }
};

export default connectDB;
