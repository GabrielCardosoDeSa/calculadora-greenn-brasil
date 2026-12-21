// Taxas Greenn lidas na pagina oficial greenn.com.br/taxas, conferidas em 21/12/2026: padrao 4,99% + R$ 1,00 (preco ate R$ 3.999,99); 3,99% + R$ 1,00 (a partir de R$ 4.000); 3,49% + R$ 1,00 (acima de R$ 15.000); afiliado 8,99% + R$ 1,00; antecipacao do cartao 2,99%; saque R$ 4,99.
var SAQUE=4.99,ANTEC=2.99,AFIL=[8.99,1.00];
function r2(v){return Math.round(v*100)/100;}
function faixa(p){return p>15000?[3.49,1.00]:(p>=4000?[3.99,1.00]:[4.99,1.00]);}
function calcula(o){
  var t=o.plano==='afiliado'?AFIL:faixa(o.preco), taxa=r2(o.preco*t[0]/100+t[1]);
  var antec=o.antecipa?r2(o.preco*ANTEC/100):0;
  var saque=o.vendasPorSaque>0?r2(SAQUE/o.vendasPorSaque):0;
  var afil=r2(o.preco*(o.afiliado||0)/100), imp=r2(o.preco*(o.imposto||0)/100);
  var liquido=r2(o.preco-taxa-antec-afil), lucro=r2(liquido-saque-imp-o.custo);
  return {taxa:taxa,pct:t[0],antec:antec,saque:saque,afil:afil,imp:imp,liquido:liquido,lucro:lucro,margem:o.preco?lucro/o.preco*100:0};
}
if(typeof module!=='undefined')module.exports={calcula:calcula};
if(typeof document!=='undefined'){
  var f=function(v){return 'R$ '+v.toFixed(2).replace('.',',');},g=function(i){return document.getElementById(i);};
  function ler(){return {plano:g('plano').value,antecipa:g('antecipa').value==='1',preco:+g('preco').value||0,custo:+g('custo').value||0,afiliado:+g('afiliado').value||0,imposto:+g('imposto').value||0,vendasPorSaque:+g('saque').value||0};}
  function render(){var r=calcula(ler());
    g('r').innerHTML='<div class="g">Lucro: '+f(r.lucro)+' ('+r.margem.toFixed(1).replace('.',',')+'%)</div>Taxa Greenn ('+String(r.pct).replace('.',',')+'% + R$ 1,00): '+f(r.taxa)+'<br>Antecipação: '+f(r.antec)+'<br>Afiliado: '+f(r.afil)+'<br>Você recebe da venda: '+f(r.liquido)+'<br>Saque por venda: '+f(r.saque)+'<br>Imposto: '+f(r.imp)+'<br><small>Confira a tabela na página oficial da Greenn antes de precificar.</small>';}
  document.addEventListener('input',render);document.addEventListener('change',render);render();
}
