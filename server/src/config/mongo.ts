import mongoose from 'mongoose';import {env} from './env.js';
export async function connectMongo(){if(mongoose.connection.readyState===1)return;mongoose.set('strictQuery',true);await mongoose.connect(env.MONGODB_URI,{serverSelectionTimeoutMS:10000});console.info('MongoDB connected')}
export async function disconnectMongo(){await mongoose.disconnect()}
