import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Tenant from '../models/Tenant.js';
export async function requireAuth(req,res,next){
 try{const token=req.cookies?.swaad_session||(req.headers.authorization||'').replace(/^Bearer\s+/i,'');if(!token)return res.status(401).json({message:'Please sign in to continue'});
 const payload=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(payload.sub);if(!user||!user.isActive)return res.status(401).json({message:'Account is unavailable'});
 const tenant=await Tenant.findById(user.tenantId);if(!tenant||tenant.status!=='ACTIVE')return res.status(403).json({message:'Restaurant workspace is suspended'});req.user=user;req.tenant=tenant;next();
 }catch{return res.status(401).json({message:'Your session is invalid or has expired'});}
}
export function requireRole(...roles){return(req,res,next)=>req.user&&roles.includes(req.user.role)?next():res.status(403).json({message:'You do not have permission to perform this action'});}