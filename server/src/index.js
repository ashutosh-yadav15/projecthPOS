import'dotenv/config';
import http from'node:http';import app from'./app.js';import{connectDatabase}from'./config/db.js';
const port=Number(process.env.PORT||5000);
async function start(){if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET must be a random value of at least 32 characters');await connectDatabase();const server=http.createServer(app);server.listen(port,()=>console.log('SWAAD-POS API listening on port '+port));const stop=()=>server.close(()=>process.exit(0));process.on('SIGTERM',stop);process.on('SIGINT',stop);}
start().catch(error=>{console.error('Unable to start SWAAD-POS API:',error.message);process.exit(1);});