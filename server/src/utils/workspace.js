import Tenant from '../models/Tenant.js';
import Outlet from '../models/Outlet.js';
import User from '../models/User.js';
function slugify(value){return value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,42)||'restaurant';}
async function uniqueSlug(name){const base=slugify(name);let value=base,n=1;while(await Tenant.exists({slug:value})){n+=1;value=base+'-'+n;}return value;}
export async function createWorkspace({name,outletName,ownerName,email,passwordHash,googleId}){
 if(!name?.trim()||!outletName?.trim()){const e=new Error('Restaurant name and outlet name are required');e.statusCode=400;throw e;}
 const tenant=await Tenant.create({name:name.trim(),slug:await uniqueSlug(name)});
 try{const outlet=await Outlet.create({tenantId:tenant._id,name:outletName.trim(),code:'OUT-001'});
 const user=await User.create({name:ownerName.trim(),email:email.toLowerCase().trim(),passwordHash,googleId,tenantId:tenant._id,outletIds:[outlet._id],role:'OWNER'});
 tenant.ownerId=user._id;await tenant.save();return{tenant,outlet,user};
 }catch(error){await Outlet.deleteMany({tenantId:tenant._id});await Tenant.findByIdAndDelete(tenant._id);throw error;}
}