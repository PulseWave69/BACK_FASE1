const fs = require('fs');

//criar pasta sincrona - já foi criada
//fs.mkdirSync('logs');

//criar pasta assíncrona - já foi criada
//fs.mkdir('logs2', (err) =>{
//    if(err){
//        console.log(err);
//    }
//})

//remover uma pasta
if(fs.existsSync('./logs')){
    fs.rmdirSync('./logs');
}

console.log("Fim");