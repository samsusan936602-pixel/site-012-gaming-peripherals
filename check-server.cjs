const http = require('http');
http.get({hostname:'127.0.0.1',port:3212,path:'/',timeout:15000},res=>{
  let d='';
  res.on('data',c=>d+=c);
  res.on('end',()=>{
    console.log('STATUS:',res.statusCode);
    if(res.statusCode !== 200) {
      const m = d.match(/"message":"([^"]+)"/);
      if(m) console.log('ERR:', m[1].substring(0,600));
    }
    process.exit(0);
  });
}).on('error',e=>{console.log('ERR:',e.message);process.exit(1);});
