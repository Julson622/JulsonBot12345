const fs = require("fs")
/*
“Agradeço geral que fortaleceu e usou a bomba 💣❤️
Canal crescendo cada vez mais graças a vocês. Quem quiser acompanhar os próximos projetos:

🔗: https://whatsapp.com/channel/0029VbBCEri6xCSQ0AI1ok1L

*/
const comandos = JSON.parse(fs.readFileSync("./DADOS_TOKITO/INFO_TOKITO/media/comandos.json"))

const addComandosId = (from) => { 
const obj = { groupId : from, comandos:[]};
comandos.push(obj); 
fs.writeFileSync('./DADOS_TOKITO/INFO_TOKITO/media/comandos.json', JSON.stringify(comandos))};
const getComandos = (from) => { 
let position = false; Object.keys(comandos).forEach((i) => { 
if (comandos[i].groupId === from) { position = i }});
if (position !== false) { 
return comandos[position].groupId 
}}
const addComandos = (from, oq) => { 
let position = false;
Object.keys(comandos).forEach((i) => { 
if (comandos[i].groupId === from ){ 
position = i 
}}); 
if (position !== false) { 
comandos[position].comandos.push(oq); fs.writeFileSync('./DADOS_TOKITO/INFO_TOKITO/media/comandos.json', JSON.stringify(comandos))}
}
const deleteComandos = (from, oq) => { let position = false; Object.keys(comandos).forEach((i) => { if (comandos[i].groupId === from ){ position = i }}); if (position !== false) { comandos[position].comandos.splice(oq, 1); fs.writeFileSync('./DADOS_TOKITO/INFO_TOKITO/media/comandos.json', JSON.stringify(comandos))}}
const getComandoBlock = (from) => { let position = false; Object.keys(comandos).forEach((i) => { if (comandos[i].groupId === from) { position = i }}); if (position !== false) { return comandos[position].comandos}}

module.exports = {
addComandosId, deleteComandos,
getComandoBlock, getComandos, 
addComandos
}