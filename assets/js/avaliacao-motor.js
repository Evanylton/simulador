/* MOTOR DE AVALIAÇÃO: regras v2, valores-base líquidos e parâmetros da planilha. */
const configuracaoComercial=()=>typeof CONFIG==="undefined"?null:CONFIG;
const valorComercial=v=>Number.isFinite(v)&&Number.isSafeInteger(Math.round(v*100))&&Math.abs(v*100-Math.round(v*100))<1e-6;
const valorNaoNegativo=v=>valorComercial(v)&&v>=0;
const geracaoModelo=m=>String(m||"").split(" ")[0];

// Falha fechada: não habilita uma capacidade se o cadastro necessário estiver incompleto.
function parametrosComerciais(m,g,C=configuracaoComercial()){
 if(C?.versao!==2||typeof BASE==="undefined"||typeof BAT==="undefined"||!LISTA.includes(m)||!(CAPACIDADES[m]||[]).includes(Number(g)))return null;
 const gen=geracaoModelo(m),base=BASE?.[m]?.[g],custo=BAT?.[m],bateria=C.bateria;
 const limites=bateria?.originalLimites,original=bateria?.originalPorModelo?.[m];
 const conservacao=C.conservacaoPorGeracao?.[gen],cores=C.cor?.[m],acc=C.acessorios?.[gen];
 const faixas=["de95a100","de88a94","de84a87","ate83"];
 if(!valorNaoNegativo(base)||base<=0||!valorNaoNegativo(custo)
 ||!Array.isArray(limites)||limites.length!==3||!limites.every(n=>Number.isInteger(n)&&n>=1&&n<=100)||!(limites[0]>limites[1]&&limites[1]>limites[2])
 ||!Number.isInteger(bateria?.neutroMin)||bateria.neutroMin<0||bateria.neutroMin>100
 ||!original||!faixas.every(k=>Object.prototype.hasOwnProperty.call(original,k)&&valorComercial(original[k]))
 ||!valorNaoNegativo(conservacao?.primeira)||!valorNaoNegativo(conservacao?.adicional)
 ||!cores||!CORES[m]?.length||!CORES[m].every(c=>Object.prototype.hasOwnProperty.call(cores,c)&&valorNaoNegativo(cores[c]))
 ||typeof acc?.caixa?.obrigatoria!=="boolean"||!valorComercial(acc.caixa.sim)||!valorComercial(acc.caixa.nao)
 ||(acc.caixa.obrigatoria&&acc.caixa.nao!==0)
 ||!valorComercial(acc?.cabo?.sim)||!valorComercial(acc?.cabo?.nao))return null;
 return {base,custo,limites,original,neutroMin:bateria.neutroMin,conservacao,cores,acc};
}

// @core-start
function avaliar(a,C=configuracaoComercial()){
 const p=parametrosComerciais(a?.modelo,a?.arm,C);
 if(!p)return{s:"erro",msg:"Avaliação indisponível para este modelo/armazenamento. Parâmetros comerciais ausentes ou inválidos."};
 const {base,custo,limites,original,neutroMin,conservacao,cores,acc}=p;
 if(acc.caixa.obrigatoria&&a.caixa==="nao")return{s:"inelegivel",motivo:"caixa_obrigatoria"};
 if(a.defeitos?.length||a.pecas?.length||[a.tela,a.traseira,a.laterais].includes("reparo"))return{s:"presencial"};
 if(!["orig","myfix","outra"].includes(a.orig)||!/^[0-9]{1,3}$/.test(String(a.saude))||Number(a.saude)>100||!["sim","nao"].includes(a.caixa)||!["sim","nao"].includes(a.cabo)||![a.tela,a.traseira,a.laterais].every(x=>["ok","fortes"].includes(x))||!(CORES[a.modelo]||[]).includes(a.cor))return{s:"erro",msg:"Respostas inválidas ou incompletas."};
 const h=Number(a.saude);
 let bat;
 if(a.orig==="outra")bat=-custo;
 else if(a.orig==="myfix")bat=h<neutroMin?-custo:0;
 else{
  const faixa=h>=limites[0]?"de95a100":h>=limites[1]?"de88a94":h>=limites[2]?"de84a87":"ate83";
  bat=original[faixa];
 }
 const nM=[a.tela,a.traseira,a.laterais].filter(x=>x==="fortes").length;
 const desconto=nM?conservacao.primeira+(nM-1)*conservacao.adicional:0;
 // Somar em centavos: margem e reserva já pertencem ao valor-base.
 const centavos=[base,bat,-desconto,-cores[a.cor],acc.caixa[a.caixa],acc.cabo[a.cabo]].reduce((s,v)=>s+Math.round(v*100),0);
 if(!Number.isSafeInteger(centavos))return{s:"erro",msg:"Parâmetro comercial inválido."};
 if(centavos<=0)return{s:"presencial"};
 return{s:"ok",valor:centavos/100,bat:bat===0?0:bat};
}
// @core-end
