import{Router}from'express';
import Order from'../models/Order.js';
import{requireAuth}from'../middleware/auth.js';
import{asyncHandler}from'../utils/asyncHandler.js';
const router=Router();router.use(requireAuth);
router.get('/summary',asyncHandler(async(req,res)=>{const outletId=req.query.outletId;if(!outletId||!req.user.outletIds.some(id=>id.toString()===outletId))return res.status(400).json({message:'Select a valid outlet'});const start=new Date();start.setHours(0,0,0,0);const filter={tenantId:req.user.tenantId,outletId,createdAt:{$gte:start},status:{$ne:'CANCELLED'}};const[s]=await Order.aggregate([{$match:filter},{$group:{_id:null,orderCount:{$sum:1},orderValuePaise:{$sum:'$totalPaise'},collectedPaise:{$sum:'$amountPaidPaise'},unpaidCount:{$sum:{$cond:[{$ne:['$paymentStatus','PAID']},1,0]}}}}]);res.json({date:start.toISOString().slice(0,10),orderCount:s?.orderCount||0,orderValue:(s?.orderValuePaise||0)/100,collected:(s?.collectedPaise||0)/100,unpaidCount:s?.unpaidCount||0});}));
export default router;