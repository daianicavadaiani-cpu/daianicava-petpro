"use strict";
/* PetPro Pedidos. Os preços ficam no banco (Supabase) e só chegam ao aparelho depois do cadastro. */
{
const WHATS="5514998050765",SB="https://htbmrydboujrittxnukz.supabase.co",KEY="sb_publishable_sW1FYz13BwRf-SxWzJ-mLA_a53JbgnB";
async function rpc(fn,args){const body=JSON.stringify(args||{});const r=await fetch(SB+"/rest/v1/rpc/"+fn,{method:"POST",keepalive:body.length<60000,headers:{apikey:KEY,"Content-Type":"application/json"},body});if(!r.ok){let m="";try{m=(await r.json()).message}catch(_){}const e=new Error(m||"erro "+r.status);e.st=r.status;throw e}return r.json()}
const FRETE="CIF até 100 km de Guarulhos";
const IND = [
 {id:"sonecao",n:"Sonecão",grp:"Cafelândia (SP)",logo:"img/logo-sonecao.jpg",bg:"#e3f4fc",d:"Fábrica de camas e acessórios pet: camas Europa, quadradas, iglus, túneis, colchonetes, cama de gato suspensa, protetores de carro e sofá, bolsas e caixas de transporte.",orig:"Cafelândia (SP)",fat:"15 a 20 dias",terc2:"Personaliza camas e acessórios com a sua marca. Consulte as condições.",
  tab:[{id:"atac",n:"Atacado 2026",min:5000,frete:"A combinar",pag:"A combinar · boleto após análise de crédito",note:"Camas vendidas por unidade ou em jogo (kit com todos os tamanhos). Medidas de cada tamanho na descrição."}]},
 {id:"contrera",n:"Contrera Pet",grp:"Cafelândia (SP)",logo:"img/logo-contrera.jpg",bg:"#f47a20",d:"Fábrica de gaiolas e viveiros: pássaros, calopsita, periquito, papagaio, hamster, coelho e porquinho-da-índia, aves de postura, armadilhas e ratoeiras. Zincadas prata ou epóxi, em várias cores.",orig:"Cafelândia (SP)",fat:"Sob consulta",
  tab:[{id:"atac",n:"Atacado 2026/2027",min:7000,frete:"CIF a consultar",pag:"A combinar",note:"Preço da tabela de atacado com 10% de desconto já aplicado (o valor cheio está na descrição). Itens com cores: azul, vermelho, verde e amarelo."}]},
 {id:"kadi",n:"Kädi",grp:"São Paulo (SP)",logo:"img/logo-kadi.jpg",bg:"#5c2d91",d:"Indústria de São Paulo: areia higiênica, bifinhos funcionais, ossos e sticks, sílica para gatos e bolsas filtrantes.",orig:"São Paulo (SP)",fat:"7 dias",terc2:"A Kädi faz terceirização. Solicite a tabela de terceirização.",
  tab:[{id:"dist",n:"Distribuidor",minUn:500,unN:"sacos",frete:"CIF na Grande SP a partir de R$ 10.000 · FOB interior",pag:"1º pedido à vista; depois a combinar, conforme análise financeira",note:"Para pedidos acima de 500 pacotes. Venda por caixa com 8 sacos."},
       {id:"var",n:"Varejo",min:0,frete:"CIF na Grande SP a partir de R$ 10.000 · FOB interior",pag:"1º pedido à vista; depois a combinar, conforme análise financeira",note:"Para pedidos de até 499 unidades. Venda por caixa com 8 sacos."},
       {id:"linha",n:"Linha completa (referência)",min:0,frete:"CIF na Grande SP a partir de R$ 10.000 · FOB interior",pag:"1º pedido à vista; depois a combinar, conforme análise financeira",note:"Bifinhos, ossos, sticks, sílica e bolsas filtrantes. Preços de referência da tabela Azoia de 02/12/2024: confirmar o preço atual antes de fechar o pedido."}]},
 {id:"bioquima",n:"Bioquima",grp:"Lagoa da Prata (MG)",logo:"img/logo-bioquima.jpg",bg:"#5f93cd",only:"terc",d:"Indústria de rações com expertise em terceirização. Produz alimento seco para cães e gatos com a sua marca, em sacos de 10,1, 15 e 25 kg.",orig:"Lagoa da Prata (MG)",fat:"Sob consulta",terc2:"Ração com a sua marca: cão adulto, filhote, gato e gato castrado. Preço já com a embalagem; a Bioquima faz a gestão do estoque das embalagens.",
  tab:[{id:"terc",n:"Terceirização (sua marca)",minKg:18000,frete:"FOB",pag:"A combinar",note:"Batida mínima de 18 toneladas. Embalagem: pedido mínimo de 6.000 unidades por SKU, paga à vista na entrega (cheque caução na assinatura do pedido). Clicheria por SKU, paga à vista na aprovação. Preços FOB por saco, já com a embalagem."}]},
 {id:"chefe",n:"Chefe Pet",grp:"Importadora SP",logo:"img/logo-chefe.jpg",bg:"#d7262e",d:"Importadora com galpão em São Paulo: porta-ração Evolution, mordedores de nylon Vita Bone e Grill Bone, tapete para caixa de areia e neutralizadores de odor.",orig:"Galpão em São Paulo (SP)",fat:"Sob consulta",terc2:"Marca própria importada com quantidade menor. Fale com a gente para cotar sua marca.",
  tab:[{id:"loja",n:"Loja / E-commerce",min:5000,frete:"CIF na Grande SP e algumas cidades de SP · confirmar com a importadora",pag:"Sob consulta",note:"Para pet shops, lojas e sellers. Preço sem IPI (IPI na descrição), venda por caixa master. PV sugerido e EAN de cada item na descrição."},
       {id:"dist",n:"Distribuidor",min:5000,frete:"CIF na Grande SP e algumas cidades de SP · confirmar com a importadora",pag:"Sob consulta",note:"Para distribuidores e atacados. Preço sem IPI (IPI na descrição), venda por caixa master."}]},
 {id:"zoomi",n:"Zoomi 360",grp:"Importadora SP",logo:"img/logo-zoomi.jpg",bg:"#0f4d3a",d:"Importadora com galpão em São Paulo: camas, tapetes refrescantes, brinquedos, guias, caixas de transporte, higiene e tapete higiênico. Compra nacionalizada em reais ou importação direta.",orig:"Galpão em São Paulo (SP)",fat:"Sob consulta",terc2:"Marca própria importada com quantidade menor, inclusive tapete higiênico. Preços já com todos os impostos e custos de importação.",
  tab:[{id:"nac",n:"Nacionalizado (pronta compra)",min:5000,frete:"CIF na Grande SP e algumas cidades de SP · confirmar com a importadora",pag:"Sob consulta",note:"Preço em reais, produto nacionalizado e entregue no Brasil, já com os impostos de importação. Cada item tem quantidade mínima (MOQ). Na descrição: preço FOB em US$ para quem importa direto com RADAR próprio."},
       {id:"mp",n:"Marca própria (volume)",min:5000,frete:"CIF na Grande SP e algumas cidades de SP · confirmar com a importadora",pag:"Sob consulta",note:"Preço para pedidos maiores com a personalização da sua marca. Quantidade e prazo de produção confirmados na cotação."},
       {id:"tap",n:"Tapete higiênico marca própria",min:0,frete:"Entrega no galpão do cliente na Grande SP ou retirada no terminal parceiro",pag:"25% no pedido · 15% na chegada em Santos · 60% na entrega",note:"Importação de 1 contêiner 40HQ (7.080 pacotes: 2.360 de cada tamanho). Preço final faturado já com embalagem da sua marca, frete internacional, impostos e desembaraço. Produção 25–30 dias + trânsito 35–45 dias. Câmbio garantido até ±3%. Proposta de out/2026 com validade de 15 dias: confirmar valores."}]},
 {id:"interfina",n:"Interfina",grp:"Ribeirão Preto (SP)",logo:"img/logo-interfina.jpg",bg:"#ffffff",d:"Controle de pragas: inseticidas, formicidas, raticidas, géis e linha jardim. Linha Venda Livre (lojas e sellers) e Linha Profissional (controladores de pragas).",orig:"Ribeirão Preto (SP)",fat:"Sob consulta",
  tab:[{id:"livre",n:"Venda Livre",min:5000,frete:"FOB · parceiros logísticos",pag:"Após análise de crédito",note:"Linha Home / Garden para pet shops, agropecuárias, lojas e sellers. Preço por unidade (frasco, sachê ou pacote); a venda é por caixa fechada. Tabela Julho/2025."},
       {id:"seller",n:"Seller Curva A",min:5000,frete:"FOB · parceiros logísticos",pag:"Após análise de crédito",note:"Os 9 itens que mais giram no Mercado Livre, Shopee e Amazon, com faixa de preço e preço médio praticado no mercado. Mesmo preço da Venda Livre."},
       {id:"prof",n:"Profissional",min:5000,frete:"FOB · parceiros logísticos",pag:"Após análise de crédito",note:"Linha para controladores de pragas e revendas técnicas. Preço por unidade; venda por caixa fechada. Tabela Julho/2025."}]},
 {id:"greatpets",n:"Great Pets",grp:"Curitiba (PR)",logo:"img/logo-greatpets.jpg",bg:"#ffffff",d:"Areias e granulados, tapetes higiênicos, sanitários, comedouros, brinquedos para cães e gatos e linha de passeio. Campanhas mensais.",orig:"Curitiba (PR)",fat:"5 a 10 dias",
  tab:[{id:"cif",n:"Lojista CIF (faixas por valor)",min:600,tiers:[600,900,1200,2400,4800,15000],tiern:["R$ 600","R$ 900","R$ 1.200","R$ 2.400","R$ 4.800","Key Account R$ 15.000"],frete:"CIF",pag:"Após análise de crédito",note:"Tabela regional BR6 · São Paulo Interior (T4B.2026), areias e tapetes. Quanto maior o pedido, menor o preço: faixas de R$ 600, R$ 900, R$ 1.200, R$ 2.400, R$ 4.800 e Key Account a partir de R$ 15.000. Valores sem IPI."},
       {id:"fob",n:"Distribuidor FOB",min:24000,frete:"FOB · cotação com transportadoras parceiras",pag:"Após análise de crédito",note:"Tabela FOB Brasil (T4B.2026). Pedido mínimo de R$ 24.000. O frete pode ser cotado com as transportadoras parceiras da Great Pets e é diluído nos boletos, informado em observação. Valores sem IPI."}]},
 {id:"plastpet",n:"PlastPet",grp:"Pet Factory Brazil",logo:"img/logo-plastpet.jpg",bg:"#ffffff",d:"Acessórios pet em plástico: comedouros, bebedouros, caixas de transporte, casinhas, camas, sanitários, dispensers, PDV e linha pássaros. Inclui a linha premium Keepo.",orig:"Blumenau (SC)",fat:"5 a 10 dias",
  tab:[{id:"atacado",n:"Tabela Especial Atacado",min:5000,frete:"FOB",pag:"Três primeiros pedidos à vista",note:"Tabela Especial Atacado janeiro/2027. Preço por unidade com CBS 10,5% (valor sem imposto na descrição); o pedido é feito em pacotes fechados. Mudanças de alíquota de impostos incidem no momento do faturamento."},
       {id:"keepo",n:"Linha Keepo",min:5000,frete:"FOB",pag:"Três primeiros pedidos à vista",note:"Linha premium Keepo, tabela C1 Sellers janeiro/2027. Preço por unidade com CBS 10,5%, pedido em pacotes fechados; a descrição traz o preço de venda sugerido na internet."}]},
 {id:"petclean",n:"Pet Clean",grp:"Grupo Orba",logo:"img/logo-petclean.jpg",bg:"#72b3d1",terc2:"Shampoos, perfumes, banho a seco, cuidado bucal e mais de 60 itens com a sua marca. Embalagem e rótulo feitos dentro da indústria.",d:"Higiene e beleza pet: shampoos, perfumes, lenços, banho a seco, cuidado bucal e linha profissional.",orig:"Guarulhos (SP) · NF de SP",fat:"15 dias",
  tab:[{id:"redes",n:"Redes / Lojistas",min:3000,frete:FRETE,pag:"Conforme análise financeira"},
       {id:"dist",n:"Distribuidor",min:5500,frete:FRETE,pag:"Conforme análise financeira"},
       {id:"terc",n:"Terceirização (sua marca)",min:null,frete:"Sob consulta",pag:"Sob consulta",note:"Produção com a sua marca. Embalagem e rótulo feitos dentro da indústria. Respeite a partida mínima de cada item; o clichê é cobrado uma única vez."}]},
 {id:"papaya",n:"Papaya Pet",grp:"Grupo Orba",logo:"img/logo-papaya.jpg",bg:"linear-gradient(90deg,#f9a35c,#f58848)",terc2:"Petiscos e bifinhos com a sua marca. Embalagem e rótulo feitos dentro da indústria.",d:"Bifinhos e petiscos: cuidado oral, fruits, boninhos, bacon, training, geladitos e mega snacks.",orig:"Guarulhos (SP)",fat:"15 dias",
  tab:[{id:"redes",n:"Redes / Lojistas",min:3500,frete:FRETE,pag:"Conforme análise financeira"},
       {id:"dist",n:"Distribuidor",min:3500,frete:FRETE,pag:"Conforme análise financeira"}],
  terc:"Terceirização (marca própria) disponível: embalagem e rótulo feitos dentro da indústria. Consulte."},
 {id:"bem",n:"Bem Nutrição",grp:"Grupo Orba",logo:"img/logo-bem.jpg",bg:"#ffffff",terc2:"Suplementos em sticks com a sua marca: pote, tampa e rótulo feitos na indústria. A partir de 500 potes por fórmula.",d:"Suplementos pet em sticks, somente por terceirização: sua marca, com pote, tampa e rótulo feitos na indústria.",orig:"Guarulhos (SP)",fat:"Sob consulta",
  tab:[{id:"full",n:"Full service (pote + tampa + rótulo)",min:null,frete:FRETE,pag:"Sob consulta",note:"Partida mínima de 500 potes (150 kg) por fórmula. Valores finais com impostos inclusos e 18% de crédito de ICMS, fórmulas padrão."},
       {id:"sem",n:"Sem embalagem e rótulo",min:null,frete:FRETE,pag:"Sob consulta",note:"Partida mínima de 500 unidades (150 kg) por fórmula. Valores finais com impostos inclusos e 18% de crédito de ICMS, fórmulas padrão."}]}
];

const ORDEM=["plastpet","greatpets","petclean","papaya","bem","chefe","bioquima","zoomi","interfina","kadi","contrera","sonecao"];
IND.sort((a,b)=>ORDEM.indexOf(a.id)-ORDEM.indexOf(b.id));
const FAZ={plastpet:"Comedouros, transporte e casinhas",greatpets:"Areias, tapetes e brinquedos",petclean:"Shampoos e higiene pet",papaya:"Petiscos e bifinhos",bem:"Suplementos · marca própria",chefe:"Porta-ração e mordedores",bioquima:"Ração · marca própria",zoomi:"Camas e acessórios importados",interfina:"Inseticidas e raticidas",kadi:"Areia higiênica e petiscos",contrera:"Gaiolas e viveiros",sonecao:"Camas e caminhas"};

const CUT={plastpet:"casa",greatpets:"tapete",petclean:"seco",papaya:"pap",bem:"bem",chefe:"chefe",bioquima:"bio",zoomi:"bolsa",interfina:"praga",contrera:"gaiola",sonecao:"iglu"};
/* tabelas de marca própria: ficam fora da vitrine, da busca e das categorias */
const MPT=new Set(["terc","mp","tap","full","sem"]);
const MULT={greatpets:{"SL01118":8,"SL02118":8,"BT02200":6,"BT01117":6,"BT0001":4,"BT0002":4,"AM01100":8,"AM01200":8,"AM03100":5,"AM03200":5,"AB25001":8,"AB25002":8,"TF0003":8,"TF0004":8,"DT01100":6,"DT01200":5,"AR0001":4,"TH02307":4,"US30030":4,"US20007":32,"US01308":4,"US21007":32,"US01307":4,"US02307":4,"US02308":4,"TP1030":4,"TP0007":32,"TP0030":10,"TP0100":6,"LU0001":4,"LU0080":24,"SH0060":4,"TF0005":8}};

const CURVA={
 plastpet:new Set([...range(6390,6414),...range(6368,6388),"6399",...range(2130,2149),...range(2052,2063),"2000","2099","2100","2101","2102","2120","1424","2064","2065","5001","5002","5003","5004","5019","5020","5021","5022","5071","5072",...range(1378,1397),"6523","6524","6525","1502","1503","3001","3008","3015","3022","3029","6411","6412","2202"]),
 greatpets:new Set(["AM01100","AM01200","AM03100","TF0003","TF0004","TF0005","TH02307","US01307","SL01118","SL02118"])};
function range(a,b){const r=[];for(let i=a;i<=b;i++)r.push(String(i));return r}
/* ================== fim da configuração ================== */


const MPO=[
 {id:"hig",cat:"Higiene e beleza",ind:"petclean",tab:"terc",txt:"Shampoos, condicionadores, perfumes, banho a seco, cuidado bucal e mais de 60 itens.",inc:["Embalagem e rótulo feitos dentro da indústria","Fórmulas prontas, linha completa"],min:"Partida mínima por item · clichê cobrado uma única vez"},
 {id:"rac",cat:"Ração seca",ind:"bioquima",tab:"terc",txt:"Cão adulto, filhote, gato e gato castrado, em sacos de 10,1, 15 e 25 kg.",inc:["Preço já com a embalagem","A indústria gerencia o estoque das embalagens"],min:"Batida mínima de 18 t · embalagem mín. 6.000 un. por SKU"},
 {id:"sup",cat:"Suplementos",ind:"bem",tab:"full",txt:"Suplementos em sticks com fórmulas padrão para cães e gatos.",inc:["Pote, tampa e rótulo feitos na indústria","Impostos inclusos"],min:"500 potes por fórmula"},
 {id:"tap",cat:"Tapete higiênico importado",ind:"zoomi",tab:"tap",txt:"Tamanhos 60×60, 80×60 e 90×60 cm, pacotes com 30 unidades.",inc:["Embalagem 100% da sua marca","Frete internacional, impostos e desembaraço inclusos"],min:"1 contêiner 40HQ (7.080 pacotes)"},
 {id:"ace",cat:"Acessórios importados",ind:"zoomi",tab:"mp",txt:"Camas, tapetes refrescantes, brinquedos, guias, caixas de transporte e higiene.",inc:["Personalização com a sua marca","Preço com impostos de importação"],min:"Quantidade mínima por item (MOQ)"},
 {id:"pet",cat:"Petiscos e bifinhos",ind:"papaya",tab:null,txt:"Bifinhos, cuidado oral, fruits, training e snacks.",inc:["Embalagem e rótulo feitos dentro da indústria"],min:"Sob consulta"},
 {id:"chf",cat:"Porta-ração e mordedores",ind:"chefe",tab:null,txt:"Porta-ração, mordedores de nylon, tapete para caixa de areia e neutralizadores de odor.",inc:["Marca própria importada","Quantidade menor que a importação direta"],min:"Sob consulta"},
 {id:"are",cat:"Areia, sílica e petiscos",ind:"kadi",tab:null,txt:"Areia higiênica, sílica para gatos, bifinhos, ossos e sticks.",inc:["Terceirização na indústria em São Paulo"],min:"Sob consulta"},
 {id:"cam",cat:"Camas e acessórios",ind:"sonecao",tab:null,txt:"Camas Europa, quadradas, iglus, colchonetes, bolsas e caixas de transporte.",inc:["Produto personalizado com a sua marca"],min:"Sob consulta"}
];

const CAT=[["higiene","Banho e higiene","seco","#1687ad"],["gatos","Areias e gatos","areia","#d9902f"],["tapetes","Tapetes e sanitários","tapete","#4a5a75"],["petiscos","Petiscos","pap","#5b3aa0"],["comer","Comer e beber","pote","#38708f"],["camas","Camas e casinhas","iglu","#c5406f"],["transporte","Transporte","caixa","#24568f"],["brinquedos","Brinquedos","baiacu","#1c8a80"],["passeio","Passeio e roupas","guia","#7a3f8f"],["aves","Gaiolas e pequenos pets","gaiola","#3d7f45"],["pragas","Controle de pragas","praga","#2f6b3d"],["loja","Equipar a loja","loja","#8a4a22"]];
const G2C={plastpet:[[/Transporte|Cargo/,"transporte"],[/Casinhas/,"camas"],[/Sanitários – Cães/,"tapetes"],[/Sanitários/,"gatos"],[/Pássaros|Hamster/,"aves"],[/Dispenser|PDV/,"loja"],[/./,"comer"]],greatpets:[[/Areias|EVA/,"gatos"],[/Tapetes/,"tapetes"],[/Higiene/,"higiene"],[/Brinquedos/,"brinquedos"],[/Papelaria/,"loja"],[/Comedouros/,"comer"],[/./,"passeio"]],chefe:[[/Porta/,"comer"],[/Morded/,"brinquedos"],[/./,"higiene"]],zoomi:[[/Higiene/,"higiene"],[/Roupas|Guias/,"passeio"],[/Brinquedos/,"brinquedos"],[/Viagem/,"transporte"],[/Aliment/,"comer"],[/./,"camas"]],kadi:[[/Petiscos|Ossos/,"petiscos"],[/Aquário/,"aves"],[/./,"gatos"]],sonecao:[[/Transporte/,"transporte"],[/./,"camas"]],petclean:[[/./,"higiene"]],papaya:[[/./,"petiscos"]],interfina:[[/./,"pragas"]],contrera:[[/./,"aves"]]};
const UFS="AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),io=id=>IND.find(x=>x.id===id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),brl=v=>Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),nm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,realCod=p=>!/^(T\d\d|B\d\d|BQ-|KADI-)/.test(p.c),fullName=x=>`${x.n} - ${x.grp}`,wa=t=>`https://wa.me/${WHATS}?text=`+encodeURIComponent(t);
const T0=x=>x.tab.find(t=>!MPT.has(t.id))||x.tab[0],vend=x=>x.tab.some(t=>!MPT.has(t.id)),cap=s=>s[0].toUpperCase()+s.slice(1);

let P=[],by=new Map(),KITS=[],V=ld("pp5_vit",null),tok=ld("pp5_tok",null),carr=null;
let cart=ld("pp4_cart",{}),ob=ld("pp4_ob",{}),cli=ld("pp_cli",null),hist=ld("pp_hist",[]),tab={},grp="",list=[],lim=40,q="",view="",hash="",next="";

/* ---------- acesso ao catálogo ---------- */
function preparar(d){
 P=d.prod;KITS=d.kits;by=new Map();const seen=new Set(),v2=p=>[p.i,p.c,/greatpets|petclean|papaya|chefe/.test(p.i)?"":p.n].join("|");
 P.forEach(p=>{p.d=p.d||"";p.u=p.u||1;p.mq=p.mq||0;const m=(MULT[p.i]||{})[p.c];p.m=m>1?m:p.m||1;p.v=v2(p);p.mpt=MPT.has(p.t);p.a=p.mpt?"":p.i==="petclean"&&/^Tapete/.test(p.n)?"tapetes":((G2C[p.i]||[]).find(x=>x[0].test(p.g||""))||[])[1]||"";p.s=nm([p.n,p.c,p.g,io(p.i).n,p.c==="TH02307"?"x-dry xdry x dry":""].join(" "));by.set(p.k,p)});
 for(const x of IND){const t=T0(x).id;P.forEach(p=>{if(p.i===x.id&&p.t===t&&!p.mpt)seen.add(p.v)})}
 P.forEach(p=>{p.o=p.mpt||p.t!==T0(io(p.i)).id&&seen.has(p.v);if(!p.mpt)seen.add(p.v)});
 for(const k in cart)if(!by.has(k))delete cart[k]}
function carregar(){if(P.length)return Promise.resolve(true);if(carr)return carr;
 return carr=(async()=>{
  if(!tok&&cli&&cli.cnpj){try{tok=await rpc("app_liberar",{d:cli});sv("pp5_tok",tok)}catch(e){if(!e.st)throw e;return false}}
  if(!tok)return false;
  const d=await rpc("app_catalogo",{p_token:tok});
  if(!d){tok=null;sv("pp5_tok",null);return false}
  preparar(d);return true})().finally(()=>carr=null)}

/* ---------- preços e cartões ---------- */
const tb=p=>io(p.i).tab.find(t=>t.id===p.t),TI=io("greatpets").tab[0].tiers;
const inT=(i,t)=>P.filter(p=>p.i===i&&p.t===t&&cart[p.k]);
const tier=()=>{const l=inT("greatpets","cif");for(let i=TI.length-1;i>=0;i--)if(l.reduce((a,p)=>a+p.pt[i]*cart[p.k],0)>=TI[i])return i;return 0};
const price=p=>p.pt?p.pt[tier()]:p.p,low=p=>p.pt?Math.min(...p.pt):p.p,isPct=p=>/^pacote/.test(p.e||""),un=p=>p.u>1?(isPct(p)?"pacote":"caixa"):"un.",un0=p=>p.u>1?(isPct(p)?"pct":"cx"):"un",val=(p,n)=>price(p)*p.u*n;
const minT=t=>t.minUn?`mínimo ${t.minUn} ${t.unN}`:t.minKg?`mínimo ${t.minKg/1000} t`:t.min?"mínimo "+brl(t.min):"mínimo a consultar";
const mn=(p,tf)=>tf||p.pt?"pedido de "+brl(TI[TI.length-1]):minT(tb(p)),ipi=p=>p.i==="greatpets"||p.i==="chefe"?", sem IPI":"";
const ops=p=>P.filter(x=>x.v===p.v&&(p.mpt?x.t===p.t:!x.mpt)).sort((a,b)=>low(a)-low(b)).filter((x,i,a)=>!i||low(x)!==low(a[i-1])||x.pt);
const pack=p=>[p.e,p.u>1&&!isPct(p)?"caixa c/ "+p.u:"",p.m>1?"múltiplo de "+p.m:"",p.mq?"mín. "+p.mq:""].filter(Boolean).join(" · ");
const logo=x=>`<div class="lg" style="background:${x.bg}"><img src="${x.logo}" alt="${esc(x.n)}"></div>`;
const spr=(p,z)=>{if(!p.sp)return `<span class="spr" style="display:grid;place-items:center;width:${z}px;height:${z}px"><img src="${io(p.i).logo}" alt="${esc(p.n)}" style="max-width:80%;max-height:80%"></span>`;const [s,x,y]=p.sp.map(Number),k=z/180;return `<span class="spr" role="img" aria-label="${esc(p.n)}" style="width:${z}px;height:${z}px;background-image:url(sp/s${s}.jpg);background-size:${1800*k}px auto;background-position:${-x*180*k}px ${-y*180*k}px"></span>`};
const step=p=>{const n=cart[p.k]||0;return `<div class="st ${n?"on":""}" data-k="${esc(p.k)}"><button type="button" data-d="-1" aria-label="Diminuir">−</button><input type="number" min="0" inputmode="numeric" value="${n||""}" placeholder="0" aria-label="Quantidade de ${esc(p.n)}"><button type="button" data-d="1" aria-label="Aumentar">+</button></div>`};
const foto=p=>`<button class="im" type="button" data-p="${esc(p.k)}" aria-label="Ver ${esc(p.n)}">${spr(p,142)}</button><span class="i">${io(p.i).n}</span><b>${esc(p.n)}</b>`;
const card=p=>{const b=ops(p)[0];return `<article class="pc">${foto(p)}<span class="nf">${esc(pack(p))}</span><div class="pr"><strong>${brl(price(p))}</strong>${p.u>1?`<div class="nf">${un(p)}: ${brl(price(p)*p.u)}</div>`:""}${low(b)<price(p)?`<div class="lo">a partir de ${brl(low(b))}${b.t!==p.t?" no "+tb(b).n:" na maior faixa"}</div>`:""}</div>${step(p)}</article>`};
/* d.p já é o menor preço quando vem da vitrine */
const lowCard=(p,vit,mv)=>{const o=vit?[]:ops(p),b=vit?p:o[0],many=vit?mv:o.length>1||b.pt;return `<article class="pc">${foto(b)}<span class="nf">${esc(pack({u:1,...b}))}</span><div class="pr">${many?`<div class="nf">a partir de</div>`:""}<strong>${brl(vit?p.p:low(b))}</strong><div class="nf">${tb(b).n}, ${mn(b,b.tf)}${ipi(b)}</div></div>${many?`<button class="btn" type="button" data-p="${esc(b.k)}">Ver opções</button>`:step(b)}</article>`};
const opH=p=>{const o=ops(p);return o.map((x,i)=>`<div class="op ${i||o.length<2?"":"m"}">${!i&&o.length>1?`<span class="tag">Menor preço</span>`:""}<div class="tt"><b>${tb(x).n}</b><strong>${brl(price(x))}</strong></div><span class="s">${x.pt?`Mínimo ${brl(TI[0])}. Chega a ${brl(low(x))} no pedido de ${brl(TI[TI.length-1])}`:cap(mn(x))}${ipi(x)}. Frete ${esc(tb(x).frete)}.${x.u>1?` ${cap(un(x))}: ${brl(price(x)*x.u)}.`:""}</span>${step(x)}</div>`).join("")};
const kitT=(k,t)=>{const l=k.map(c=>P.find(p=>p.i==="petclean"&&p.t===t&&p.c===c));return l.every(Boolean)?{l,un:l.reduce((a,p)=>a+p.p,0),cx:l.reduce((a,p)=>a+p.p*p.u,0)}:null};
const find=t=>{const w=nm(t).split(/\s+/).filter(Boolean);return P.filter(p=>!p.o&&w.every(x=>p.s.includes(x)))};

/* ---------- pedido ---------- */
const saveC=()=>{sv("pp4_cart",cart);sv("pp4_ob",ob)},count=()=>Object.keys(cart).length;
const updC=()=>$("#nb").textContent=count();
function bump(){const c=$("#cb");c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump")}
function setQ(k,n,el){const p=by.get(k);if(!p)return;const old=cart[k]||0;n=Math.max(0,Math.floor(+n||0));if(n&&p.mq&&n<p.mq)n=n<old?0:p.mq;if(n%p.m)n=Math.ceil(n/p.m)*p.m;n?cart[k]=n:delete cart[k];saveC();updC();
 $$(".st").forEach(s=>{if(s.dataset.k===k){s.classList.toggle("on",!!n);s.querySelector("input").value=n||""}});if(n>old&&el)fly(el);if(view==="pedido")cartV()}
function fly(el){bump();const c=$("#cb"),s=el.closest(".pc,.kt")?.querySelector(".spr");if(!s||still)return;const a=s.getBoundingClientRect(),b=c.getBoundingClientRect(),g=s.cloneNode(true);g.style.cssText+=`;position:fixed;z-index:50;left:${a.left}px;top:${a.top}px;pointer-events:none;border-radius:20px`;document.body.append(g);g.animate([{transform:"none"},{transform:`translate(${(b.left-a.left)*.5}px,${(b.top-a.top)*.5-70}px) scale(.7) rotate(-14deg)`,offset:.5},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height/2+22}px) scale(.12) rotate(10deg)`,opacity:.3}],{duration:620,easing:"ease-in"}).onfinish=()=>g.remove()}
function groups(){const o=[];for(const x of IND)for(const t of x.tab){const l=inT(x.id,t.id);if(l.length)o.push({x,t,l,key:x.id+"-"+t.id,tot:l.reduce((a,p)=>a+val(p,cart[p.k]),0),n:l.reduce((a,p)=>a+cart[p.k]*p.u,0),kg:l.reduce((a,p)=>a+cart[p.k]*(p.kg||0),0)})}return o}
function minH(g){const {t,tot}=g,bar=(a,m)=>`<div class="bar ${a>=m?"k":""}"><i style="width:${Math.min(100,a/m*100)}%"></i></div>`;
 if(t.minKg)return bar(g.kg,t.minKg)+`<b>${g.kg>=t.minKg?"Batida mínima atingida":`Faltam ${((t.minKg-g.kg)/1000).toLocaleString("pt-BR",{maximumFractionDigits:1})} t para a batida mínima de ${t.minKg/1000} t`}</b>`;
 if(t.minUn)return bar(g.n,t.minUn)+`<b>${g.n>=t.minUn?"Mínimo atingido":`Faltam ${t.minUn-g.n} ${t.unN} para o mínimo de ${t.minUn}`}</b>`;
 if(!t.min)return "";const f=t.min-tot,c=tier();return bar(tot,t.min)+`<b>${f>0?`Faltam ${brl(f)} para o mínimo de ${brl(t.min)}`:"Pedido mínimo atingido"}</b>${t.tiers&&f<=0?`<div class="s">Preço da faixa de ${brl(TI[c])} aplicado.${c<TI.length-1?` A próxima começa em ${brl(TI[c+1])}.`:""}</div>`:""}`}
function fobH(k){const op=ob[k+"|fob"]||"";return `<div class="nt" style="margin:10px 0 0"><b>Transporte (frete FOB)</b><label class="ck"><input type="radio" name="f-${k}" data-ob="${k}|fob" value="propria"${op==="propria"?" checked":""}> Tenho transportadora</label>${op==="propria"?`<textarea rows="1" data-ob="${k}|tr" aria-label="Transportadora" placeholder="Nome e contato da transportadora">${esc(ob[k+"|tr"]||"")}</textarea>`:""}<label class="ck"><input type="radio" name="f-${k}" data-ob="${k}|fob" value="cotar"${op==="cotar"?" checked":""}> Quero cotação com parceiro da indústria</label></div>`}
function fobTxt(k){const op=ob[k+"|fob"];if(op==="propria")return "Frete FOB: transportadora própria/parceira"+(ob[k+"|tr"]?" – "+ob[k+"|tr"]:"");if(op==="cotar")return "Frete FOB: solicita cotação com parceiro da indústria";return ""}

function cartV(){const g=groups();$("#fin").hidden=!g.length;
 $("#ped").innerHTML=g.length?g.map(g=>`<div class="og"><div class="tt"><h3>${g.x.n} · ${g.t.n}</h3><strong>${brl(g.tot)}</strong></div>${minH(g)}<div class="s">Frete: ${esc(g.t.frete)}. Pagamento: ${esc(g.t.pag)}.</div><div style="margin-top:12px">${g.l.map(p=>`<div class="ol">${spr(p,64)}<div><b>${esc(p.n)}</b><div class="s">${realCod(p)?"Cód. "+esc(p.c)+" · ":""}${esc(pack(p))}<br>${brl(price(p))} cada · ${brl(val(p,cart[p.k]))}</div></div>${step(p)}</div>`).join("")}</div>${/FOB/i.test(g.t.frete)?fobH(g.key):""}<label for="ob-${g.key}"><b>Observação para ${g.x.n}</b></label><textarea id="ob-${g.key}" rows="1" data-ob="${g.key}">${esc(ob[g.key]||"")}</textarea></div>`).join(""):`<div class="og"><h3>Seu pedido está vazio</h3><p style="margin:8px 0 16px">Escolha uma indústria para começar.</p><a class="btn" href="#industrias">Ver indústrias</a></div>`;
 $("#tot").textContent=brl(g.reduce((a,x)=>a+x.tot,0));$("#cliT").innerHTML=cli?`Pedido de <b>${esc(cli.raz)}</b>, CNPJ ${esc(cli.cnpj)}. <a href="#cadastro" style="text-decoration:underline">Alterar</a>`:"";updWa()}
function texto(num){const L=[`*PEDIDO PetPro ${num}*`];if(cli)L.push(`Cliente: ${cli.raz}`,`CNPJ: ${cli.cnpj}${cli.ie?" · IE: "+cli.ie:""}`,`Comprador: ${cli.ctt} · ${cli.tel}${cli.eml?" · "+cli.eml:""}`,`Cidade: ${cli.cid}/${cli.uf}`);let total=0;
 groups().forEach(g=>{L.push("",`*— ${fullName(g.x).toUpperCase()} · ${/^tabela/i.test(g.t.n)?"":"Tabela "}${g.t.n} —*`);g.l.forEach(p=>L.push(`${cart[p.k]} ${un0(p)} × ${realCod(p)?"["+p.c+"] ":""}${p.n} ${p.e}${p.u>1&&!isPct(p)?" (cx c/ "+p.u+")":""} — ${brl(price(p))}/un. = ${brl(val(p,cart[p.k]))}`));L.push(`Subtotal: ${brl(g.tot)}`);total+=g.tot;if(ob[g.key])L.push(`Obs.: ${ob[g.key]}`);if(/FOB/i.test(g.t.frete))L.push(fobTxt(g.key)||"Frete FOB: transporte a definir")});
 if(total)L.push("",`*Total do pedido: ${brl(total)}*`);const o=$("#obs").value.trim(),en=$("#ent").value.trim(),ho=$("#hor").value.trim();if(o)L.push("",`Observações gerais: ${o}`);if(en)L.push(`Endereço de entrega: ${en}`);if(ho)L.push(`Recebimento: ${ho}`);if($("#mpc").checked)L.push("","✔ Tenho interesse em marca própria / terceirização.");return L.join("\n")}
let draft=ld("pp_draft",null),dSig="",dT=0;const c2=v=>Math.round(v*100)/100;
const nextNum=()=>draft&&draft.num?"nº "+draft.num:"#"+String(hist.length+1).padStart(4,"0");
function payload(){let total=0;const gs=groups().map(g=>{total+=g.tot;return{ind:g.x.id,indNome:fullName(g.x),tab:g.t.id,tabNome:g.t.n,frete:g.t.frete,obsInd:"",obs:ob[g.key]||"",fob:/FOB/i.test(g.t.frete)?fobTxt(g.key):"",tot:c2(g.tot),itens:g.l.map(p=>({c:realCod(p)?p.c:"",n:p.n,e:p.e,q:cart[p.k],un:un0(p),cx:p.u>1&&!isPct(p)?p.u:1,p:price(p),v:c2(val(p,cart[p.k]))}))}});return{cli:cliDb(),grupos:gs,total:c2(total),obs:$("#obs").value.trim(),ent:$("#ent").value.trim(),hor:$("#hor").value.trim(),mp:$("#mpc").checked}}
/* o banco aceita estes nomes de perfil */
const cliDb=()=>cli&&{...cli,tip:{dist:"distribuidor",ecom:"ecommerce"}[cli.tip]||cli.tip||"outro"};
function sync(){if(!cli||!count())return;const d=payload(),s=JSON.stringify(d);if(s===dSig)return;dSig=s;clearTimeout(dT);dT=setTimeout(async()=>{try{const x=(await rpc("app_pedido",{p_id:draft&&draft.id||null,d,p_status:"rascunho"}))[0];if(x){draft={id:x.id,num:x.numero};sv("pp_draft",draft);$("#wa").href=wa(texto(nextNum()))}}catch(_){}},1200)}
function updWa(){$("#wa").href=wa(texto(nextNum()));sync()}
function registrar(){clearTimeout(dT);const t=texto(nextNum());hist.unshift({num:nextNum(),dt:new Date().toLocaleString("pt-BR"),cart:{...cart},txt:t});sv("pp_hist",hist.slice(0,60));const job={p_id:draft&&draft.id||null,d:payload(),p_status:"recebido",p_texto:t};draft=null;dSig="";sv("pp_draft",null);rpc("app_pedido",job).catch(()=>{const o=ld("pp_outbox",[]);o.push(job);sv("pp_outbox",o)})}
async function flush(){const o=ld("pp_outbox",[]);if(!o.length)return;sv("pp_outbox",[]);const rest=[];for(const j of o){const c=j.d&&j.d.cli;if(c)c.tip={dist:"distribuidor",ecom:"ecommerce"}[c.tip]||c.tip;try{await rpc("app_pedido",j)}catch(_){rest.push(j)}}if(rest.length)sv("pp_outbox",[...ld("pp_outbox",[]),...rest])}
setTimeout(flush,1500);addEventListener("online",flush);
$("#wa").addEventListener("click",()=>{registrar();$("#wm").textContent="Pedido aberto no WhatsApp. Confira e toque em enviar.";setTimeout(()=>{cart={};ob={};saveC();updC();cartV();dlg(`<h3 style="clear:both">Pedido registrado</h3><p style="margin:8px 0 14px">Ele fica salvo aqui para você repetir quando quiser.</p>${inst?"":`<button class="btn" type="button" data-inst style="width:100%">Baixar app grátis</button>`}`)},900)});
$("#cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(texto(nextNum()));registrar();$("#wm").textContent="Pedido copiado e registrado. Cole no WhatsApp ou no e-mail."}catch(e){$("#wm").textContent="Não foi possível copiar neste aparelho."}});
function repetir(i){const h=hist[i];if(!h)return;cart={};for(const k in h.cart||{})if(by.has(k))cart[k]=h.cart[k];saveC();updC();location.hash="pedido";if(view==="pedido")cartV()}
const repV=()=>$("#rep").innerHTML=hist.length&&hist[0].cart&&Object.keys(hist[0].cart).length?`<div class="og" style="margin:24px 0 0"><div class="tt"><div><h3>Repetir seu último pedido</h3><span class="s">${esc(hist[0].dt||"")}, com o preço de hoje</span></div><button class="btn" type="button" data-rep="0">Repetir pedido</button></div></div>`:"";
const histV=()=>$("#hist").innerHTML=hist.map((h,i)=>`<div class="og"><div class="tt"><h3>Pedido ${esc(h.num)}</h3><span class="s">${esc(h.dt)}</span></div><pre style="margin:10px 0">${esc(h.txt)}</pre><button class="btn" type="button" data-rep="${i}">Repetir pedido</button></div>`).join("")||`<div class="og">Nenhum pedido enviado deste aparelho ainda.</div>`;

/* ---------- instalar ---------- */
const inst=matchMedia("(display-mode: standalone)").matches||!!navigator.standalone;let ev=null;
if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ev=e});
const some=()=>{$$("[data-bi],.ib").forEach(e=>e.remove())};addEventListener("appinstalled",some);
const bi=t=>{const [a,b]=t.split("|");return `<div class="bi"><svg viewBox="0 0 52 52" aria-hidden="true"><rect x="12" y="3" width="28" height="46" rx="6" fill="#fff"/><rect x="16" y="9" width="20" height="31" rx="2" fill="#17386b"/><path d="M26 14v14m-6-6 6 6 6-6M19 34h14" fill="none" stroke="#e2bd62" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>${a}</h3><p>${b}</p><button class="btn" type="button" data-inst>Baixar app grátis</button></div>`};
if(inst)some();else $$("[data-bi]").forEach(e=>e.innerHTML=bi(e.dataset.bi));
async function instalar(){if(ev){const e=ev;ev=null;e.prompt();try{if((await e.userChoice).outcome==="accepted")some()}catch(_){}return}
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);dlg(`<h3 style="clear:both">Deixe o PetPro na sua tela</h3><p style="margin:10px 0">${ios?"Toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.":"Abra o menu <b>⋮</b> do navegador e toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>. No computador, use o ícone de instalar na barra de endereço."}</p>`)}

/* ---------- telas ---------- */
function dlg(h){$("#db").innerHTML=h;const d=$("#dg");if(!d.open)d.showModal();d.scrollTop=0}
const fecha=()=>{const d=$("#dg");if(d.open)d.close()};
function gate(to){if(P.length)return false;next=to||"";fecha();if(tok||cli){carregar().then(ok=>ok?(location.hash=next||"industrias",go()):irCad()).catch(erro);return true}irCad();return true}
const irCad=()=>{if(location.hash==="#cadastro")go();else location.hash="cadastro"};
const erro=()=>dlg(`<h3 style="clear:both">Sem conexão com as tabelas</h3><p style="margin:8px 0 14px">Confira sua internet e tente de novo.</p><button class="btn" type="button" data-re>Tentar de novo</button><a class="btn l" style="margin-top:12px;width:100%" target="_blank" rel="noopener" href="${wa("Olá, Daiani! Não consegui abrir as tabelas no app.")}">Falar com a Daiani</a>`);
const ROTA={"marca-propria":"marca",carrinho:"pedido",representadas:"industrias",lista:"industrias"};
function listV(){$("#gr").innerHTML=list.slice(0,lim).map(p=>hash.startsWith("ind-")?card(p):lowCard(p)).join("")||"<p>Nenhum produto encontrado. Tente outra palavra.</p>";$("#more").hidden=list.length<=lim}
const chips=(a,on)=>`<div class="ch">${a.map(([v,n])=>`<button type="button" data-g="${esc(v)}" class="${v===on?"on":""}">${esc(n)}</button>`).join("")}</div>`;
function go(){let h=location.hash.slice(1)||"inicio",kit=false;h=ROTA[h]||h;if(io(h))h="ind-"+h;if(h==="kits"){h="inicio";kit=true}const nh=h!==hash;
 const ind=h.startsWith("ind-")&&io(h.slice(4)),ct=h.startsWith("cat-")&&CAT.find(c=>c[0]===h.slice(4));
 if(!P.length&&(ind||ct||["busca","pedido","enviar-lista"].includes(h))){gate(h);return}
 if(nh)lim=40;hash=h;view=ind||ct||h==="busca"?"lista":h==="enviar-lista"?"lista-env":["industrias","marca","pedido","pedidos","produtos","cadastro"].includes(h)?h:"inicio";
 $$("[data-v]").forEach(s=>s.hidden=s.dataset.v!==view);const at=ind||view==="marca"?"industrias":view==="lista"?"produtos":/^(pedidos|lista-env)$/.test(view)?"pedido":view;$$("#nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+at));
 $("#fab").classList.toggle("c",view!=="inicio");repV();if(view==="pedido")cartV();if(view==="pedidos")histV();if(view==="marca")marcaV();
 if(view==="cadastro"){const ok=!!tok;$("#ch").textContent=ok?"Seu cadastro":"Cadastre-se e libere as 12 indústrias";$("#cp2").textContent=ok?"Os dados seguem junto com cada pedido.":"Leva um minuto. Você vê todas as tabelas, preços por perfil, kits e pedidos mínimos, e já pode montar seu pedido.";$("#cs").textContent=ok?"Salvar cadastro":"Liberar tabelas e preços";fillC()}
 if(ind){if(nh)grp="";const pref=cli&&cli.tip==="dist"?["dist","fob"]:[],t=ind.tab.find(t=>t.id===tab[ind.id])||ind.tab.find(t=>pref.includes(t.id))||T0(ind),a=P.filter(p=>p.i===ind.id&&p.t===t.id),ca=CURVA[ind.id],gs=[...new Set(a.map(p=>p.g))].map(g=>[g,g]);if(ca&&a.some(p=>ca.has(p.c)))gs.unshift(["*","Mais vendidos"]);if(!gs.some(g=>g[0]===grp))grp="";list=a.filter(p=>!grp||(grp==="*"?ca.has(p.c):p.g===grp));
  $("#lh").innerHTML=`<div class="ih">${logo(ind)}<div><h2>${ind.n}</h2><div class="s">${esc(ind.orig)}. ${cap(minT(t))}. Frete ${esc(t.frete)}. ${esc(t.pag)}. Faturamento: ${esc(ind.fat)}.</div></div></div>${ind.tab.length>1?`<div class="ch">${ind.tab.map(x=>`<button type="button" data-t="${x.id}" class="${x===t?"on":""}">${esc(x.n)}</button>`).join("")}</div>`:""}${t.note?`<div class="nt">${esc(t.note)}</div>`:""}${gs.length>1?chips([["","Tudo"],...gs],grp):""}`}
 else if(ct){if(nh)grp="";const a=P.filter(p=>p.a===ct[0]&&!p.o),is=[...new Set(a.map(p=>p.i))].sort((x,y)=>ORDEM.indexOf(x)-ORDEM.indexOf(y));let l=a.filter(p=>!grp||p.i===grp);if(!grp){const b=is.map(i=>a.filter(p=>p.i===i));l=[];for(let n=0;l.length<a.length;n++)b.forEach(x=>x[n]&&l.push(x[n]))}list=l;$("#lh").innerHTML=`<h2 style="margin-bottom:10px">${ct[1]}</h2>${is.length>1?chips([["","Todas as indústrias"],...is.map(i=>[i,io(i).n])],grp):""}`}
 else if(h==="busca"){list=find(q);$("#lh").innerHTML=`<input id="q2" class="fi" style="padding-left:16px" type="search" value="${esc(q)}" aria-label="Buscar produto"><p class="s" id="qn" style="margin:10px 0">${list.length} produtos encontrados</p>`}
 if(view==="lista")listV();if(kit)$("#kits").scrollIntoView();else if(nh)scrollTo({top:0,behavior:"instant"})}

/* ---------- capa ---------- */
const N=IND.length,rg=$("#ring"),R=295;let ang=0,vel=0,drag=null,moved=0;
rg.innerHTML=IND.map((x,i)=>`<a class="rc" draggable="false" href="#ind-${x.id}" style="transform:rotateY(${i*360/N}deg) translateZ(${R}px)"><div class="ph">${CUT[x.id]?`<img src="cut/${CUT[x.id]}.webp" alt="" draggable="false">`:""}</div>${logo(x)}<b>${esc(FAZ[x.id])}</b></a>`).join("");
const sg=$("#stage");let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(sg);
const draw=()=>{rg.style.transform=`translateZ(${-R}px) rotateX(-7deg) rotateY(${ang}deg)`};draw();
let last=0;(function loop(t){const d=Math.min(40,t-last||0);last=t;if(on&&!drag&&!document.hidden){if(Math.abs(vel)>.02){ang+=vel*d/16;vel*=.95;draw()}else if(!still){ang-=d*.009;draw()}}requestAnimationFrame(loop)})(0);
sg.addEventListener("pointerdown",e=>{drag={x:e.clientX,a:ang};moved=0;vel=0});
addEventListener("pointermove",e=>{if(!drag)return;const n=drag.a+(e.clientX-drag.x)*.32;vel=n-ang;ang=n;moved=Math.max(moved,Math.abs(e.clientX-drag.x));draw()});
for(const v of["pointerup","pointercancel"])addEventListener(v,()=>drag=null);
sg.addEventListener("dragstart",e=>e.preventDefault());sg.addEventListener("click",e=>{if(moved>8)e.preventDefault()},true);
let tl=null;const off=()=>{if(tl){tl.style.transform="";tl=null}};
addEventListener("pointermove",e=>{if(still||drag||e.pointerType!=="mouse")return;const c=e.target.closest?.(".pc");if(c!==tl)off();if(!c)return;tl=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*16}deg) rotateX(${-y*12}deg) translateY(-4px)`});
const icard=x=>{const w=V&&V.low[x.id],t=w&&x.tab.find(t=>t.id===w.t);return `<a class="ic" href="#${vend(x)?"ind-"+x.id:"marca"}">${logo(x)}<div class="bd"><h3>${x.n}</h3><span class="s">${esc(FAZ[x.id])}</span>${w?`<span class="lo" style="font-size:15px">Itens a partir de ${brl(w.p)}<br><span class="s">Tabela ${esc(t.n)}, ${minT(t)}</span></span>`:""}<dl><dt>Sai de</dt><dd>${esc(x.orig)}</dd>${x.terc2?`<dt>Extra</dt><dd>Faz marca própria</dd>`:""}</dl></div></a>`};
$$(".cats").forEach(e=>e.innerHTML=CAT.map(([id,n,c,col])=>`<a class="ct" style="--c:${col}" href="#cat-${id}"><img src="cut/${c}.webp" alt=""><span>${n}</span></a>`).join(""));
function capaV(){$("#ig").innerHTML=$("#lg").innerHTML=IND.map(icard).join("");if(!V)return;
 $("#dest").innerHTML=(V.dest||[]).map(p=>lowCard(p,true,p.nt>1||p.tf)).join("");
 $("#kt").innerHTML=(V.kits||[]).map(v=>`<div class="kt"><div class="ks">${v.l.slice(0,4).map(p=>spr(p,v.l.length>3?80:96)).join("")}</div><h3>${v.l.map(p=>esc(p.n)).join(" + ")}</h3><div><span class="nf">a partir de</span><br><strong style="font-size:23px">${brl(v.un)}</strong> <span class="s">o kit</span><div class="nf">${esc(io("petclean").tab.find(t=>t.id===v.t).n)}, ${minT(io("petclean").tab.find(t=>t.id===v.t))}</div></div><button class="btn" type="button" data-kit="${v.x}">Ver opções do kit</button></div>`).join("");
 const x=(V.dest||[]).find(p=>p.c==="TH02307"),px={kit:V.kits&&V.kits[0]&&V.kits[0].un,xdry:x&&x.p,plast:V.low.plastpet&&V.low.plastpet.p};$$("[data-px]").forEach(e=>e.textContent=px[e.dataset.px]?brl(px[e.dataset.px]):"consulta")}
/* cartão da vitrine sem opções: também passa pelo cadastro */
rpc("app_vitrine").then(v=>{if(v&&v.low){V=v;sv("pp5_vit",v);capaV();if(view==="inicio")repV()}}).catch(()=>{});
{const b=$("#bn");let n=0,stop=still;b.addEventListener("pointerdown",()=>stop=true);setInterval(()=>{const r=b.getBoundingClientRect();if(stop||document.hidden||view!=="inicio"||r.top>innerHeight||r.bottom<0)return;n=(n+1)%b.children.length;b.scrollTo({left:b.children[n].offsetLeft-b.offsetLeft-16,behavior:"smooth"})},5000)}

/* ---------- busca ---------- */
let sT=0,sN=0;const limpa=()=>$$(".sg").forEach(x=>x.innerHTML="");
function sug(i){const b=i.parentNode.querySelector(".sg"),t=i.value.trim();clearTimeout(sT);const id=++sN;if(t.length<2){b.innerHTML="";return}
 const xs=IND.filter(x=>nm(x.n+" "+FAZ[x.id]).includes(nm(t))).slice(0,3),top=xs.map(x=>`<a href="#ind-${x.id}"><img src="${x.logo}" alt=""><b>${x.n}</b><span class="s">Indústria</span></a>`).join("");
 const pinta=(l,n)=>b.innerHTML=top+l.map(p=>`<button type="button" ${p.k?`data-p="${esc(p.k)}"`:"data-all"}>${spr(p,54)}<span>${esc(p.n)}<br><span class="s">${io(p.i).n}</span></span><b>${p.k?brl(low(p)):""}</b></button>`).join("")+(n?`<button type="button" class="al" data-all>${P.length?"Ver":"Cadastre-se para ver"} ${n} ${n>1?"produtos":"produto"}</button>`:xs.length?"":`<p style="padding:14px">Nada encontrado. Tente outra palavra.</p>`);
 if(P.length){const l=find(t);pinta(l.slice(0,5).map(p=>ops(p)[0]),l.length)}else sT=setTimeout(()=>rpc("app_busca",{q:t}).then(r=>{if(id===sN)pinta(r.l,r.n)}).catch(()=>{b.innerHTML=top}),260)}
const busca=t=>{q=t;limpa();hash="";if(location.hash==="#busca")go();else location.hash="busca"};

/* ---------- cadastro ---------- */
const fmtCnpj=v=>{v=v.replace(/\D/g,"").slice(0,14);return v.replace(/^(\d{2})(\d)/,"$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/,"$1.$2.$3").replace(/\.(\d{3})(\d)/,".$1/$2").replace(/(\d{4})(\d)/,"$1-$2")};
function cnpjOk(v){
 v=v.replace(/\D/g,"");if(v.length!==14||/^(\d)\1+$/.test(v))return false;
 const dv=n=>{let s=0,w=n-7;for(let i=0;i<n;i++){s+=+v[i]*w--;if(w<2)w=9}const r=s%11;return r<2?0:11-r};
 return dv(12)===+v[12]&&dv(13)===+v[13];
}

$("#uf").innerHTML=`<option value="">Selecione</option>`+UFS.map(u=>`<option>${u}</option>`).join("");
const F=["cnpj","raz","ctt","tel","eml","ie","cid","uf","tip"];let cB="";
function fillC(){const d=cli||ld("pp5_form",null);if(d&&!$("#cnpj").value){F.forEach(f=>{if(f!=="tip")$("#"+f).value=d[f]||""});const i=[...$("#tip").options].findIndex(x=>x.text===d.tipTxt);if(i>0)$("#tip").selectedIndex=i}}
const lerC=()=>{const d={};F.forEach(f=>d[f]=$("#"+f).value.trim());d.tipTxt=$("#tip").selectedOptions[0].text;return d};
$("#cf").addEventListener("input",()=>sv("pp5_form",lerC()));
$("#cnpj").addEventListener("input",async e=>{e.target.value=fmtCnpj(e.target.value);const v=e.target.value.replace(/\D/g,""),m=$("#cm");if(v.length!==14||v===cB||!cnpjOk(v))return;cB=v;m.textContent="Buscando dados do CNPJ…";
 try{const r=await fetch("https://brasilapi.com.br/api/cnpj/v1/"+v);if(!r.ok)throw 0;const j=await r.json(),put=(id,x)=>{if(x&&!$("#"+id).value.trim())$("#"+id).value=x};put("raz",j.nome_fantasia?j.nome_fantasia+" ("+j.razao_social+")":j.razao_social);put("cid",(j.municipio||"").toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase()));if(j.uf)$("#uf").value=j.uf;put("eml",(j.email||"").toLowerCase());m.textContent="Dados preenchidos pelo CNPJ. Falta seu nome, WhatsApp e perfil."}catch(_){m.textContent="Preencha os dados da empresa abaixo."}});
$("#cf").addEventListener("submit",async e=>{e.preventDefault();const d=lerC(),m=$("#cm"),bt=$("#cs");
 if(!cnpjOk(d.cnpj)){m.textContent="CNPJ inválido. Confira os números.";$("#cnpj").focus();return}
 const f=["raz","ctt","tel","tip","cid","uf"].find(f=>!d[f]);if(f){m.textContent="Falta preencher: "+$("#"+f).closest("label").firstChild.textContent.trim()+".";$("#"+f).focus();return}
 if(d.tel.replace(/\D/g,"").length<10){m.textContent="Digite o WhatsApp com DDD.";$("#tel").focus();return}
 const novo=!P.length;bt.disabled=true;m.textContent="Liberando suas tabelas…";
 try{const t=await rpc("app_liberar",{d});tok=t;sv("pp5_tok",t);cli=d;sv("pp_cli",cli);tab={};await carregar();m.textContent="Cadastro salvo.";const to=next||(count()?"pedido":"industrias");next="";
  if(novo){location.hash=to;dlg(`<h3 style="clear:both">Tabelas liberadas</h3><p style="margin:8px 0 14px">${inst?"Bons negócios!":"Deixe o PetPro a um toque do próximo pedido."}</p>${inst?"":`<button class="btn" type="button" data-inst style="width:100%">Baixar app grátis</button>`}<button class="btn l" type="button" data-cl style="width:100%;margin-top:14px">Ver produtos</button>`)}else go()}
 catch(x){m.textContent=/cnpj/.test(x.message)?"CNPJ inválido. Confira os números.":/tentativas/.test(x.message)?"Muitas tentativas. Aguarde um pouco e tente de novo.":"Não foi possível liberar agora. Confira a internet e tente de novo."}
 bt.disabled=false});

/* ---------- marca própria ---------- */
function marcaV(){$("#mg").innerHTML=MPO.map(o=>{const x=io(o.ind),l=P.filter(p=>o.tab&&p.i===o.ind&&p.t===o.tab&&!/clicher/i.test(p.g)),d=l.length&&l.reduce((a,b)=>b.p<a.p?b:a);return `<div class="ic">${logo(x)}<div class="bd"><h3>${esc(o.cat)}</h3><span class="s">${x.n}</span><p>${esc(o.txt)}</p><p class="s">${o.inc.map(esc).join(". ")}.</p><p class="s"><b>Mínimo:</b> ${esc(o.min)}</p>${d?`<span class="lo" style="font-size:15px">A partir de ${brl(d.p)}</span>`:""}</div><div style="display:grid;gap:12px;padding:0 14px 18px">${o.tab?`<button class="btn l" type="button" data-mt="${o.ind}|${o.tab}">Ver tabela</button>`:""}<button class="btn" type="button" data-mp="${o.id}">Pedir proposta</button></div></div>`}).join("")}
function propH(id){const o=MPO.find(x=>x.id===id),s=(n,l)=>`<label>${n}<select name="${n}"><option value="">Selecione</option>${l.map(x=>`<option>${x}</option>`).join("")}</select></label>`;dlg(`<h3 style="clear:both">Proposta de marca própria</h3><p class="s">${esc(o.cat)}, ${io(o.ind).n}</p><form class="fm" id="mf" data-id="${id}" style="padding:0;box-shadow:none"><label>Produtos<input name="Produtos" placeholder="Ex.: shampoo neutro, perfume"></label><label>Quantidade ou investimento<input name="Quantidade/investimento" placeholder="Ex.: 3.000 unidades ou R$ 20 mil"></label>${s("Marca",["Já tenho marca e logo prontos","Tenho a marca, preciso da arte da embalagem","Ainda não tenho marca, quero ajuda para criar"])}${s("Canal de venda",["Loja física / pet shop","E-commerce e marketplaces","Distribuição / atacado","Vários canais"])}${s("Prazo",["O quanto antes","Em até 60 dias","Em até 90 dias","Estou pesquisando"])}${cli?"":`<label>Seu nome e empresa<input name="Contato" required></label><label>WhatsApp<input name="WhatsApp" type="tel" required></label>`}<label>Observações<input name="Observações"></label><button class="btn">Pedir pelo WhatsApp</button></form>`)}

/* ---------- enviar lista ---------- */
let LS=null,LT="",mic=null;const lpS=m=>$("#arqSt").textContent=m;
async function lpArq(f){if(!f)return;lpS("Lendo "+f.name+"…");$("#arqLer").disabled=true;try{LS=await LeitorPedido.textoDeArquivo(f,lpS);LT=LS.texto||(LS.rows||[]).map(r=>[r.cod,r.nome,"qtd "+r.q].filter(Boolean).join(" · ")).join("\n");LS.txt=LT;$("#arqTxt").value=LT;lpS("");lpMonta()}catch(e){lpS("Não foi possível ler este arquivo. Tente uma foto mais nítida, um PDF, ou escreva a lista.")}$("#arqLer").disabled=false}
function lpMonta(){LT=$("#arqTxt").value;const src=LS&&LS.txt===LT?LS:{texto:LT};if(!(src.texto||"").trim()&&!(src.rows||[]).length){lpS("Mande um arquivo, escreva ou dite a sua lista.");return}
 const base=P.filter(p=>!p.mpt),r=LeitorPedido.interpretar(src,base),ok=[],pref=cli&&cli.tip==="dist"?["dist","fob"]:[];
 r.itens.forEach(it=>{const x=io(it.x.i);if(!x)return;const vs=new Set(it.x.vars.map(z=>z.v)),l=base.filter(z=>vs.has(z.v)),p=l.find(z=>z.t===tab[x.id])||l.find(z=>pref.includes(z.t))||l.find(z=>z.t===T0(x).id)||l[0];setQ(p.k,(cart[p.k]||0)+it.q);ok.push({p,conf:it.conf})});
 $("#arqRes").innerHTML=`<div class="og">${ok.length?`<h3>No seu pedido</h3>${ok.map(o=>`<div class="ol">${spr(o.p,64)}<div><b>${esc(o.p.n)}</b><div class="s">${io(o.p.i).n}, ${esc(tb(o.p).n)}${o.conf!=="ok"?" · <b>confira este item</b>":""}<br>${brl(price(o.p))}</div></div>${step(o.p)}</div>`).join("")}<a class="btn" href="#pedido" style="width:100%">Revisar e enviar</a>`:"<p>Nenhum produto do catálogo foi encontrado nessa lista.</p>"}${r.soltos.length?`<p class="s" style="margin-top:12px"><b>Linhas não reconhecidas:</b> ${r.soltos.map(esc).join("; ")}</p>`:""}</div>`;lpS(ok.length?ok.length+" produtos no pedido. Confira as quantidades.":"")}

/* ---------- eventos ---------- */
document.addEventListener("click",e=>{const c=s=>e.target.closest(s);let b;if(!c(".fd"))limpa();
 if(c("[data-inst]"))return void instalar();
 if(c("[data-re]")){fecha();gate(next);return}
 if(!P.length&&(b=c("[data-d],[data-kit],[data-p],[data-mt],[data-rep]"))){const k=b.dataset.p||b.closest(".st")?.dataset.k||"";gate(b.dataset.mt?"ind-"+b.dataset.mt.split("|")[0]:b.dataset.rep?"pedidos":k?"ind-"+k.split("-")[0]:"kits");return}
 if(b=c("[data-d]")){const k=b.parentNode.dataset.k;setQ(k,(cart[k]||0)+b.dataset.d*by.get(k).m,b)}
 else if(b=c("[data-t]")){tab[hash.slice(4)]=b.dataset.t;grp="";lim=40;go()}
 else if(b=c("[data-g]")){grp=b.dataset.g;lim=40;go()}
 else if(b=c("[data-go]"))location.hash=b.dataset.go;
 else if(b=c("[data-ak]")){kitT(KITS[b.dataset.ak],b.dataset.tb).l.forEach(p=>setQ(p.k,(cart[p.k]||0)+1));b.textContent="No pedido";bump()}
 else if(b=c("[data-kit]")){const o=["dist","redes"].map(t=>[t,kitT(KITS[b.dataset.kit],t)]).filter(x=>x[1]);if(!o.length)return;dlg(`<div class="ks" style="clear:both">${o[0][1].l.slice(0,4).map(p=>spr(p,86)).join("")}</div><h3 style="margin:12px 0 0">${o[0][1].l.map(p=>esc(p.n)).join(" + ")}</h3>${o.map(([t,v],i)=>{const T=io("petclean").tab.find(x=>x.id===t);return `<div class="op ${i?"":"m"}">${i?"":`<span class="tag">Menor preço</span>`}<div class="tt"><b>${esc(T.n)}</b><strong>${brl(v.un)} o kit</strong></div><span class="s">1 caixa de cada: ${brl(v.cx)}. Pedido ${minT(T)}.</span><button class="btn" type="button" data-ak="${b.dataset.kit}" data-tb="${t}">Adicionar 1 caixa de cada</button></div>`}).join("")}`)}
 else if(b=c("[data-p]")){const p=by.get(b.dataset.p);limpa();if(p)dlg(`<div class="tw">${spr(p,200)}</div><p class="s" style="text-align:center;margin:6px">Arraste a foto para girar</p><span class="s">${io(p.i).n}${realCod(p)?" · Cód. "+esc(p.c):""}</span><h3 style="margin:4px 0">${esc(p.n)}</h3><p class="s">${esc(pack(p))}${p.d?"<br>"+esc(p.d):""}</p>${opH(p)}<a class="btn l" style="width:100%;margin-top:14px" target="_blank" rel="noopener" href="${esc(wa(`Olá, Daiani! Quero saber mais sobre: ${p.n} (${io(p.i).n}${realCod(p)?", cód. "+p.c:""}).`))}">Perguntar no WhatsApp</a>`)}
 else if(b=c("[data-all]"))busca(b.closest(".fd").querySelector(".qs").value.trim());
 else if(b=c("[data-rep]"))repetir(+b.dataset.rep);
 else if(b=c("[data-mt]")){const [i,t]=b.dataset.mt.split("|");tab[i]=t;location.hash="ind-"+i}
 else if(b=c("[data-mp]"))propH(b.dataset.mp);
 else if(c("#more")){lim+=40;listV()}
 else if(c("#arqLer"))lpMonta();
 else if(b=c("#arqMic")){if(mic){mic.stop();mic=null;b.textContent="Falar a lista";return}const a=$("#arqTxt").value.trim(),base=a?a+"\n":"";mic=LeitorPedido.ditar((f,t)=>{$("#arqTxt").value=base+f+t},f=>{mic=null;b.textContent="Falar a lista";$("#arqTxt").value=base+f;if(f.trim())lpMonta()});if(mic)b.textContent="Parar"}
 else if(c("dialog .x")||c("[data-cl]")||e.target===$("#dg")||c("dialog a"))fecha()});
document.addEventListener("submit",e=>{if(e.target.id!=="mf")return;e.preventDefault();const o=MPO.find(x=>x.id===e.target.dataset.id),L=["*PEDIDO DE PROPOSTA · MARCA PRÓPRIA*"];if(cli)L.push(`Cliente: ${cli.raz}`,`CNPJ: ${cli.cnpj}`,`Contato: ${cli.ctt} · ${cli.tel}`,`Cidade: ${cli.cid}/${cli.uf}`);L.push("",`Categoria: ${o.cat} (${fullName(io(o.ind))})`);for(const[k,v]of new FormData(e.target))if(v.trim())L.push(`${k}: ${v.trim()}`);const a=document.createElement("a");a.href=wa(L.join("\n"));a.target="_blank";a.rel="noopener";document.body.append(a);a.click();a.remove();fecha()});
document.addEventListener("change",e=>{const t=e.target,s=t.closest(".st");if(s){P.length?setQ(s.dataset.k,t.value,s):gate("ind-"+s.dataset.k.split("-")[0])}else if(t.id==="arqFile"){lpArq(t.files[0]);t.value=""}else if(t.type==="radio"&&t.dataset.ob){ob[t.dataset.ob]=t.value;saveC();cartV()}else if(t.id==="mpc")updWa()});
document.addEventListener("input",e=>{const t=e.target;if(t.matches(".qs"))sug(t);if(t.id==="q2"){q=t.value;list=find(q);lim=40;$("#qn").textContent=list.length+" produtos encontrados";listV()}if(t.dataset.ob&&t.type!=="radio"){ob[t.dataset.ob]=t.value;saveC();updWa()}if(["obs","ent","hor"].includes(t.id))updWa()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches(".qs")&&e.target.value.trim())busca(e.target.value.trim())});
let tw=null;$("#dg").addEventListener("pointerdown",e=>{const t=e.target.closest(".tw");if(t)tw={x:e.clientX,y:e.clientY,s:t.firstElementChild}});
addEventListener("pointermove",e=>{if(tw){const l=v=>Math.max(-48,Math.min(48,v));tw.s.style.transform=`rotateY(${l((e.clientX-tw.x)*.4)}deg) rotateX(${l((tw.y-e.clientY)*.3)}deg) scale(1.05)`}});
for(const v of["pointerup","pointercancel"])addEventListener(v,()=>{if(tw){tw.s.style.transform="";tw=null}});
$("#fab").href=wa("Olá, Daiani! Vim pelo app PetPro.");

/* ---------- início ---------- */
async function checkUpd(){try{const m=(await fetch("/?b="+Date.now(),{cache:"no-store"}).then(r=>r.text())).match(/const BUILD="([^"]+)"/);if(m&&m[1]!==BUILD&&!["pedido","cadastro","lista-env"].includes(view))location.reload()}catch(_){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkUpd()});setInterval(checkUpd,5*60000);
addEventListener("hashchange",go);capaV();updC();
if(tok||cli)carregar().then(ok=>{if(ok){updC();if(view==="inicio")repV();if(view==="marca")marcaV()}}).catch(()=>{});
go();
}
