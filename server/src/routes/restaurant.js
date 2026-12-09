import{Router}from'express';
import Outlet from'../models/Outlet.js';
import{requireAuth,requireRole}from'../middleware/auth.js';
import{asyncHandler}from'../utils/asyncHandler.js';
const router=Router();router.use(requireAuth);
router.get('/me',asyncHandler(async(req,res)=>{const outlets=await Outlet.find({_id:{$in:req.user.outletIds},tenantId:req.user.tenantId,isActive:true}).sort({createdAt:1}).lean();res.json({tenant:{id:req.tenant._id,name:req.tenant.name,slug:req.tenant.slug,plan:req.tenant.plan},outlets});}));
router.post('/outlets',requireRole('OWNER','MANAGER'),asyncHandler(async(req,res)=>{const name=String(req.body.name||'').trim();if(!name)return res.status(400).json({message:'Outlet name is required'});const count=await Outlet.countDocuments({tenantId:req.user.tenantId});const outlet=await Outlet.create({tenantId:req.user.tenantId,name,code:'OUT-'+String(count+1).padStart(3,'0'),address:String(req.body.address||'').trim(),phone:String(req.body.phone||'').trim()});if(req.user.role==='OWNER'){req.user.outletIds.push(outlet._id);await req.user.save();}res.status(201).json({outlet});}));
export default router;