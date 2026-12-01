// Testes executáveis de modelos simplificados, não do Wokwi, CircuitVerse ou PLC.

function porta(estado,{emergencia=false,invalido=false,presenca=false,obstaculo=false,espera=false}={}){
 if(emergencia)return "SEGURO";
 if(invalido)return "BLOQUEADO";
 if(estado==="FECHANDO"&&obstaculo)return "REABRINDO";
 if(presenca||obstaculo)return "ABRINDO";
 if(estado==="ABERTA"&&espera)return "FECHANDO";
 return estado;
}
function grafcet(etapa,seg,reinicio=false){
 if(reinicio)return "E0";
 const tempo={E0:8,E1:10,E2:3}, proxima={E0:"E1",E1:"E2",E2:"E0"};
 return seg>=tempo[etapa]?proxima[etapa]:etapa;
}
function autorizacao(s,g,e){return Number(s&&g&&!e)}
function selo(anterior,start,stop,emg,ol){return Number(stop&&emg&&ol&&(start||anterior))}
function ton(anterior,delta,start,stop,emg){
 const et=start&&stop&&emg?Math.min(3,anterior+delta):0;
 return {et,q:Number(et===3)};
}
const resultados=[];
function teste(semana,id,obtido,esperado){const ok=JSON.stringify(obtido)===JSON.stringify(esperado);resultados.push({semana,id,obtido,esperado,ok});}
teste(1,"T01",porta("FECHADA",{presenca:true}),"ABRINDO");
teste(1,"T02",porta("ABERTA",{espera:true}),"FECHANDO");
teste(1,"T03",porta("FECHANDO",{obstaculo:true}),"REABRINDO");
teste(1,"T04",porta("ABERTA",{invalido:true,espera:true}),"BLOQUEADO");
teste(1,"T05",porta("FECHANDO",{emergencia:true}),"SEGURO");
for(const [i,[etapa,t,esperado]] of [["E0",7.9,"E0"],["E0",8,"E1"],["E1",9.9,"E1"],["E1",10,"E2"],["E2",2.9,"E2"],["E2",3,"E0"]].entries())teste(5,"T0"+(i+1),grafcet(etapa,t),esperado);
teste(5,"T07",grafcet("E2",1,true),"E0");
for(let i=0;i<8;i++){const s=(i>>2)&1,g=(i>>1)&1,e=i&1;teste(4,"P"+i,autorizacao(s,g,e),[0,0,0,0,0,0,1,0][i]);}
let m=selo(0,1,1,1,1);teste(6,"T01",m,1);
m=selo(m,0,1,1,1);teste(6,"T02",m,1);
m=selo(m,0,0,1,1);teste(6,"T03",m,0);
teste(6,"T04",selo(1,0,1,0,1),0);
teste(6,"T05",selo(0,1,1,0,1),0);
teste(6,"T06",selo(1,0,1,1,0),0);
teste(6,"T07",selo(0,0,1,1,1),0);
teste(7,"T01",ton(0,2,1,1,1),{et:2,q:0});
teste(7,"T02",ton(2,1,1,1,1),{et:3,q:1});
teste(7,"T03",ton(2,0,1,0,1),{et:0,q:0});
teste(7,"T04",ton(3,0,1,1,0),{et:0,q:0});
teste(7,"T05",ton(0,3,0,1,1),{et:0,q:0});

console.table(resultados);
if(resultados.some(r=>!r.ok))throw Error('Falha no modelo');
