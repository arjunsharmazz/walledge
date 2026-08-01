import {randomBytes} from 'node:crypto';
export const referenceId=(prefix='WL')=>`${prefix}-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${randomBytes(3).toString('hex').toUpperCase()}`;
export const clean=(value:unknown):unknown=>typeof value==='string'?value.replace(/[<>]/g,'').trim():Array.isArray(value)?value.map(clean):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).map(([k,v])=>[k,clean(v)])):value;
