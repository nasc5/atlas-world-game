const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync("src/game.js","utf8");
let stored=null;
const context={window:{},localStorage:{getItem:()=>stored,setItem:(_key,value)=>{stored=value;}}};
vm.runInNewContext(source,context);
const g=context.window.AtlasGame;

test("o percurso contém oito locais diferentes",()=>{assert.equal(g.missions.length,8);assert.equal(new Set(g.missions.map(m=>m.id)).size,8);});
test("a distância de um ponto para ele mesmo é zero",()=>{assert.equal(g.distanceKm({lat:48.85,lng:2.35},{lat:48.85,lng:2.35}),0);});
test("a distância é simétrica",()=>{const a={lat:48.85837,lng:2.29448},b={lat:48.86061,lng:2.33764};assert.ok(g.distanceKm(a,b)>0);assert.ok(Math.abs(g.distanceKm(a,b)-g.distanceKm(b,a))<1e-10);});
test("palpites mais próximos recebem mais pontos",()=>{assert.ok(g.scoreForDistance(.1)>g.scoreForDistance(1));assert.ok(g.scoreForDistance(1)>g.scoreForDistance(4));});
test("acertar a coordenada recebe pontuação máxima",()=>{const m=g.missions[0];assert.equal(g.evaluateGuess(m,{lat:m.lat,lng:m.lng}).points,1000);});
test("o progresso é salvo e recuperado",()=>{const progress={score:700,found:["eiffel"],missionBest:{eiffel:700},streak:1,bestStreak:1};g.save(progress);const loaded=g.load();assert.equal(loaded.score,700);assert.equal(loaded.missionBest.eiffel,700);assert.equal(loaded.found[0],"eiffel");});
test("dados antigos sem recordes por local continuam compatíveis",()=>{stored=JSON.stringify({score:250,found:["louvre"],streak:0,bestStreak:0});const loaded=g.load();assert.equal(loaded.score,250);assert.equal(loaded.found[0],"louvre");assert.deepEqual(JSON.parse(JSON.stringify(loaded.missionBest)),{});});
test("dados corrompidos não impedem iniciar o jogo",()=>{stored="{inválido";const loaded=g.load();assert.equal(loaded.score,0);assert.equal(loaded.found.length,0);});
test("os destinos têm coordenadas dentro de Paris",()=>{for(const m of g.missions){assert.ok(m.lat>48.8&&m.lat<48.9);assert.ok(m.lng>2.2&&m.lng<2.4);}});
