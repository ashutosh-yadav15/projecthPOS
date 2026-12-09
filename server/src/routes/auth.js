import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {OAuth2Client} from 'google-auth-library';
import User from '../models/User.js';
import {createWorkspace} from '../utils/workspace.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {requireAuth} from '../middleware/auth.js';
const router=Router();const googleClient=new OAuth2Client();
function setCookie(res,user){const token=jwt.sign({sub:user._id.toString(),tenantId:user.tenantId.toString(),role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'});res.cookie('swaad_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:7*86400000});}
const safeUser=user=>({id:user._id,name:user.name,email:user.email,avatarUrl:user.avatarUrl,role:user.role,tenantId:user.tenantId,outletIds:user.outletIds});
router.post('/register',asyncHandler(async(req,res)=>{
 const{name,email,password,restaurantName,outletName}=req.body;
 if(!name?.trim()||!email?.trim()||!password||!restaurantName?.trim()||!outletName?.trim())return res.status(400).json({message:'Complete all required fields'});
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({message:'Enter a valid email address'});
 if(password.length<8)return res.status(400).json({message:'Password must contain at least 8 characters'});
 if(await User.exists({email:email.toLowerCase().trim()}))return res.status(409).json({message:'An account with this email already exists'});
 const passwordHash=await bcrypt.hash(password,12);const{tenant,outlet,user}=await createWorkspace({name:restaurantName,outletName,ownerName:name,email,passwordHash});
 setCookie(res,user);res.status(201).json({user:safeUser(user),tenant:{id:tenant._id,name:tenant.name},outlet:{id:outlet._id,name:outlet.name}});
}));
router.post('/login',asyncHandler(async(req,res)=>{
 const email=String(req.body.email||'').toLowerCase().trim(),password=String(req.body.password||'');
 const user=await User.findOne({email}).select('+passwordHash');
 if(!user||!user.passwordHash||!await bcrypt.compare(password,user.passwordHash))return res.status(401).json({message:'Email or password is incorrect'});
 if(!user.isActive)return res.status(403).json({message:'Your account has been disabled'});
 user.lastLoginAt=new Date();await user.save();setCookie(res,user);res.json({user:safeUser(user)});
}));
router.post('/google',asyncHandler(async(req,res)=>{
 if(!process.env.GOOGLE_CLIENT_ID)return res.status(503).json({message:'Google sign-in is not configured. Add GOOGLE_CLIENT_ID to the server environment.'});
 const{credential,restaurantName,outletName}=req.body;if(!credential)return res.status(400).json({message:'Google credential is required'});
 let payload;try{const ticket=await googleClient.verifyIdToken({idToken:credential,audience:process.env.GOOGLE_CLIENT_ID});payload=ticket.getPayload();}catch{return res.status(401).json({message:'Google sign-in could not be verified'});}
 if(!payload?.email||!payload.email_verified||!payload.sub)return res.status(401).json({message:'A verified Google account is required'});
 let user=await User.findOne({$or:[{googleId:payload.sub},{email:payload.email.toLowerCase()}]});
 if(user){if(!user.googleId){user.googleId=payload.sub;user.avatarUrl=payload.picture||user.avatarUrl;await user.save();}if(!user.isActive)return res.status(403).json({message:'Your account has been disabled'});}
 else{if(!restaurantName?.trim()||!outletName?.trim())return res.status(422).json({code:'WORKSPACE_REQUIRED',message:'Enter your restaurant and first outlet names to finish setting up your workspace'});
 const created=await createWorkspace({name:restaurantName,outletName,ownerName:payload.name||payload.given_name||'Restaurant owner',email:payload.email,googleId:payload.sub});user=created.user;user.avatarUrl=payload.picture||'';await user.save();}
 user.lastLoginAt=new Date();await user.save();setCookie(res,user);res.json({user:safeUser(user)});
}));
router.get('/me',requireAuth,asyncHandler(async(req,res)=>res.json({user:safeUser(req.user),tenant:{id:req.tenant._id,name:req.tenant.name,slug:req.tenant.slug}})));
router.post('/logout',(req,res)=>{res.clearCookie('swaad_session',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'});res.json({message:'Signed out'});});
export default router;