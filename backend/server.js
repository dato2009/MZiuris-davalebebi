const http = require('node:http');
const db = require('./database');
const { scryptSync, timingSafeEqual } = require('node:crypto');
const toTodo = row => ({ ...row, completed: Boolean(row.completed) });
const findTodo = id => db.prepare('SELECT id, userId, title, completed FROM todos WHERE id = ?').get(id);
const server = http.createServer(async (req,res)=>{
 res.setHeader('Access-Control-Allow-Origin','*');
 res.setHeader('Access-Control-Allow-Methods','GET, POST, PATCH, OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','Content-Type');
 res.setHeader('Content-Type','application/json');
 const send=(status,data)=>{res.writeHead(status);res.end(JSON.stringify(data));};
 if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
 const path=new URL(req.url,'http://localhost').pathname;
 try {
 let body={};
 if(['POST','PATCH'].includes(req.method)){let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>100000)return send(413,{error:'Request too large'});}body=JSON.parse(raw||'{}');if(!body||typeof body!=='object')return send(400,{error:'Invalid body'});}
 if(path==='/api/sign-in' && req.method==='POST') {
   if(typeof body.username !== 'string' || typeof body.password !== 'string' || body.password.length > 1024) return send(400,{error:'Invalid credentials'});
   const user = db.prepare('SELECT * FROM users WHERE username = ?').get(body.username);
   if(!user || !timingSafeEqual(scryptSync(body.password,user.salt,64),Buffer.from(user.password_hash,'hex'))) return send(401,{success:false,error:'Incorrect username or password'});
   return send(200,{success:true,user:{id:user.id,username:user.username}});
 }
 if(path==='/api/todos' && req.method==='GET') return send(200,db.prepare('SELECT id, userId, title, completed FROM todos ORDER BY id').all().map(toTodo));
 const match=path.match(/^\/api\/todos\/(\d+)$/);
 if(match){
   const id=Number(match[1]); const todo=findTodo(id);
   if(!todo)return send(404,{error:'Todo not found'});
   if(req.method==='GET')return send(200,toTodo(todo));
   if(req.method==='PATCH'){
     if(typeof body.title!=='string'||!body.title.trim()||typeof body.completed!=='boolean')return send(400,{error:'Title and completion status required'});
     db.prepare('UPDATE todos SET title = ?, completed = ? WHERE id = ?').run(body.title.trim(),Number(body.completed),id);
     return send(200,toTodo(findTodo(id)));
   }
 }
 return send(404,{error:'Route not found'});
 }catch(e){return send(400,{error:'Invalid request'});}
});
server.listen(3000,'0.0.0.0',()=>console.log('API running on port 3000'));
