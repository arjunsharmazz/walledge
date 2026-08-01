import {mkdir,writeFile} from 'node:fs/promises';import path from 'node:path';import {env} from '../config/env.js';
export interface StorageService{save(file:Express.Multer.File):Promise<string>};
class LocalDevelopmentStorage implements StorageService{async save(file:Express.Multer.File){const dir=path.resolve('server/uploads');await mkdir(dir,{recursive:true});const safe=`${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g,'_')}`;await writeFile(path.join(dir,safe),file.buffer);return `${env.BACKEND_URL}/uploads/${safe}`}}
export const storageService:StorageService=new LocalDevelopmentStorage();
