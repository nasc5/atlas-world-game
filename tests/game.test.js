const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync("src/game.js","utf8");
let stored=null;
const context={window:{},localStorage:{getItem:()=>stored,setItem:(_key,value)=>{stored=value;}}};
vm.runInNewContext(source,context);
const g=context.window.AtlasGame;

test("o percurso contém 48 locais em seis cidades",()=>{assert.equal(g.missions.length,48);assert.equal(new Set(g.missions.map(m=>m.id)).size,48);assert.equal(g.cities.length,6);});
test("a distância de um ponto para ele mesmo é zero",()=>{assert.equal(g.distanceKm({lat:48.85,lng:2.35},{lat:48.85,lng:2.35}),0);});
test("a distância é simétrica",()=>{const a={lat:48.85837,lng:2.29448},b={lat:48.86061,lng:2.33764};assert.ok(g.distanceKm(a,b)>0);assert.ok(Math.abs(g.distanceKm(a,b)-g.distanceKm(b,a))<1e-10);});
test("palpites mais próximos recebem mais pontos",()=>{assert.ok(g.scoreForDistance(.1)>g.scoreForDistance(1));assert.ok(g.scoreForDistance(1)>g.scoreForDistance(4));});
test("acertar a coordenada recebe pontuação máxima",()=>{const m=g.missions[0];assert.equal(g.evaluateGuess(m,{lat:m.lat,lng:m.lng}).points,1000);});
test("o progresso é salvo e recuperado",()=>{const progress={score:700,found:["eiffel"],missionBest:{eiffel:700},streak:1,bestStreak:1};g.save(progress);const loaded=g.load();assert.equal(loaded.score,700);assert.equal(loaded.missionBest.eiffel,700);assert.equal(loaded.found[0],"eiffel");});
test("dados antigos sem recordes por local continuam compatíveis",()=>{stored=JSON.stringify({score:250,found:["louvre"],streak:0,bestStreak:0});const loaded=g.load();assert.equal(loaded.score,250);assert.equal(loaded.found[0],"louvre");assert.deepEqual(JSON.parse(JSON.stringify(loaded.missionBest)),{});});
test("dados corrompidos não impedem iniciar o jogo",()=>{stored="{inválido";const loaded=g.load();assert.equal(loaded.score,0);assert.equal(loaded.found.length,0);});
test("os destinos estão associados às seis cidades e têm coordenadas válidas",()=>{for(const m of g.missions){const city=g.cities.find(c=>c.id===m.cityId);assert.ok(city);assert.ok(Number.isFinite(m.lat)&&Number.isFinite(m.lng));assert.ok(Math.abs(m.lat-city.center[0])<0.1);assert.ok(Math.abs(m.lng-city.center[1])<0.1);}});

test("a sequência diária começa no primeiro desafio concluído",()=>{const p={dailyDone:[],dailyLastDate:null,dailyStreak:0,dailyBestStreak:0};const r=g.updateDaily(p,"2027-01-01");assert.equal(r.awarded,true);assert.equal(p.dailyStreak,1);assert.equal(p.dailyBestStreak,1);});
test("concluir duas vezes no mesmo dia não duplica a recompensa",()=>{const p={dailyDone:["2027-01-01"],dailyLastDate:"2027-01-01",dailyStreak:1,dailyBestStreak:1};const r=g.updateDaily(p,"2027-01-01");assert.equal(r.awarded,false);assert.equal(p.dailyStreak,1);});
test("a sequência diária continua em dias consecutivos",()=>{const p={dailyDone:["2027-01-01"],dailyLastDate:"2027-01-01",dailyStreak:1,dailyBestStreak:1};g.updateDaily(p,"2027-01-02");assert.equal(p.dailyStreak,2);assert.equal(p.dailyBestStreak,2);});
test("a sequência diária recomeça depois de um dia ausente",()=>{const p={dailyDone:["2027-01-01"],dailyLastDate:"2027-01-01",dailyStreak:4,dailyBestStreak:4};g.updateDaily(p,"2027-01-03");assert.equal(p.dailyStreak,1);assert.equal(p.dailyBestStreak,4);});
test("a diferença entre datas considera a virada do mês e do ano",()=>{assert.equal(g.daysBetween("2026-12-31","2027-01-01"),1);assert.equal(g.daysBetween("2027-01-01","2027-01-03"),2);});
test("as conquistas são liberadas conforme a exploração avança",()=>{const p={found:["eiffel"],dailyBestStreak:0};assert.equal(g.achievements(p).find(a=>a.id==="first").unlocked,true);assert.equal(g.achievements(p).find(a=>a.id==="world").unlocked,false);});
test("a avaliação retorna uma classificação coerente com a distância",()=>{const m=g.missions[0],r=g.evaluateGuess(m,{lat:m.lat,lng:m.lng});assert.equal(r.grade,"EXCELENTE");assert.equal(r.close,true);});

test("a interface contém os elementos usados pela nova jornada",()=>{const html=fs.readFileSync("index.html","utf8");for(const id of ["daily-status","best-streak","achievements","overlay","submit","missions","map"])assert.match(html,new RegExp('id="'+id+'"'));});
test("destinos repetidos no progresso são normalizados",()=>{stored=JSON.stringify({found:["eiffel","eiffel","not-a-place"]});const loaded=g.load();assert.deepEqual(JSON.parse(JSON.stringify(loaded.found)),["eiffel"]);});

test("a campanha tem oito destinos em cada cidade",()=>{for(const city of g.cities)assert.equal(g.missions.filter(m=>m.cityId===city.id).length,8);});
test("os controles de expedição e som estão disponíveis na interface",()=>{const html=fs.readFileSync("index.html","utf8");assert.match(html,/id="expedition"/);assert.match(html,/id="sound-toggle"/);assert.match(html,/id="share-result"/);});

test("revelar uma pista reduz a pontuação sem alterar a distância",()=>{assert.equal(g.scoreForDistance(0),1000);assert.equal(g.scoreForDistance(0,1),880);assert.equal(g.scoreForDistance(0,2),760);});
test("a penalidade por pistas tem limite definido",()=>{assert.equal(g.scoreForDistance(0,9),640);});
test("a avaliação registra o uso de pista",()=>{const m=g.missions[0],r=g.evaluateGuess(m,{lat:m.lat,lng:m.lng},1);assert.equal(r.hintsUsed,1);assert.equal(r.basePoints,1000);assert.equal(r.points,880);});
test("o desafio diário é estável para a mesma data",()=>{assert.equal(g.dailyMission("2027-01-01").id,g.dailyMission("2027-01-01").id);assert.ok(g.missions.some(m=>m.id===g.dailyMission("2027-01-01").id));});
test("a conclusão de uma expedição registra o recorde",()=>{const p={expeditionsCompleted:0,bestExpeditionScore:0};g.recordExpedition(p,2400);assert.equal(p.expeditionsCompleted,1);assert.equal(p.bestExpeditionScore,2400);g.recordExpedition(p,1800);assert.equal(p.expeditionsCompleted,2);assert.equal(p.bestExpeditionScore,2400);});
test("a conquista de expedição depende de uma conclusão registrada",()=>{assert.equal(g.achievements({found:[],missionBest:{},score:0}).find(a=>a.id==="expedition").unlocked,false);assert.equal(g.achievements({found:[],missionBest:{},score:0,expeditionsCompleted:1}).find(a=>a.id==="expedition").unlocked,true);});
test("a conquista de precisão exige cinco recordes de pelo menos 850 pontos",()=>{const best={a:850,b:850,c:850,d:850,e:850};assert.equal(g.achievements({found:[],missionBest:best}).find(a=>a.id==="precise").unlocked,true);});
test("o carregamento descarta recordes desconhecidos ou fora do intervalo",()=>{stored=JSON.stringify({missionBest:{eiffel:1001,louvre:-5,unknown:900}});const loaded=g.load();assert.deepEqual(JSON.parse(JSON.stringify(loaded.missionBest)),{});});
test("o carregamento normaliza valores de progresso",()=>{stored=JSON.stringify({score:-10,streak:-2,dailyStreak:-1,expeditionsCompleted:2.9});const loaded=g.load();assert.equal(loaded.score,0);assert.equal(loaded.streak,0);assert.equal(loaded.dailyStreak,0);assert.equal(loaded.expeditionsCompleted,2);});
test("a lista diária mantém somente datas no formato esperado",()=>{stored=JSON.stringify({dailyDone:["2027-01-01","amanhã","2027-02-02"]});const loaded=g.load();assert.deepEqual(JSON.parse(JSON.stringify(loaded.dailyDone)),["2027-01-01","2027-02-02"]);});
test("a interface oferece busca, filtro por cidade e pista gradual",()=>{const html=fs.readFileSync("index.html","utf8");for(const id of ["mission-search","city-filter","hint-button","save-status"])assert.match(html,new RegExp('id="'+id+'"'));});
