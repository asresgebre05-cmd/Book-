import type { Response,NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { AuthedRequest } from '../types';
export function authenticate(req:AuthedRequest,res:Response,next:NextFunction){
 const h=req.header('authorization'); if(!h?.startsWith('Bearer ')) return res.status(401).json({code:'UNAUTHORIZED',message:'Sign in required'});
 try{const p=jwt.verify(h.slice(7),process.env.JWT_ACCESS_SECRET!) as {sub:string;roles:string[]};req.user={id:p.sub,roles:p.roles};next();}catch{return res.status(401).json({code:'INVALID_TOKEN',message:'Session expired or invalid'});}
}
export function allow(...roles:string[]){return (req:AuthedRequest,res:Response,next:NextFunction)=>{if(!req.user||!roles.some(r=>req.user!.roles.includes(r)))return res.status(403).json({code:'FORBIDDEN',message:'Insufficient permissions'});next();};}
