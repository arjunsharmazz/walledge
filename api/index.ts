import type {VercelRequest,VercelResponse} from '@vercel/node';import {app} from '../server/src/app.js';import {connectMongo} from '../server/src/config/mongo.js';
export default async function handler(req:VercelRequest,res:VercelResponse){await connectMongo();return app(req,res)}
