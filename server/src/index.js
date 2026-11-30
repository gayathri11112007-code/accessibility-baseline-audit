import { createServer } from 'node:http';
const server=createServer((req,res)=>{
 if(req.url==='/health'){res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify({status:'ok',service:'accessibility-audit-api'}));return;}
 res.writeHead(404,{'content-type':'application/json'});res.end(JSON.stringify({error:'Not found'}));
});
server.listen(Number(process.env.PORT||5000),()=>console.log('API listening on port 5000'));
