# ATLAS

Jogue: https://nasc5.github.io/atlas-world-game/

ATLAS é um jogo de exploração urbana. O jogador recebe fragmentos de histórias reais, observa o mapa e tenta encontrar o endereço correspondente. A distância entre o palpite e o destino define a pontuação.

O primeiro caderno reúne 24 locais em Paris, Roma e Londres. Cada destino pode ser revisitado, mas os pontos de um local só aumentam quando a nova tentativa supera a melhor marca anterior.

## Como jogar

1. Escolha uma parada na lista ou abra o desafio do dia.
2. Leia o fragmento e a pista de localização.
3. Marque no mapa o ponto que acredita ser o destino.
4. Confirme a resposta, confira a distância e descubra a história daquele lugar.

O desafio diário oferece uma localização diferente de acordo com a data do dispositivo. A primeira conclusão do dia concede 250 pontos extras. A sequência diária avança quando os desafios são concluídos em dias consecutivos. Jogar novamente no mesmo dia não concede o bônus outra vez.

## Progresso

O jogo registra os locais descobertos, a melhor pontuação de cada destino, a pontuação acumulada, as sequências diárias e as conquistas. O progresso fica salvo no navegador e não exige cadastro.

As conquistas acompanham marcos de exploração, como descobrir os primeiros destinos, completar uma cidade e concluir o caderno inteiro. Elas não bloqueiam conteúdo nem penalizam pausas.

## Cidades

**Paris:** Torre Eiffel, Museu do Louvre, Arco do Triunfo, Notre-Dame, Sacré-Cœur, Panthéon, Musée d'Orsay e Les Invalides.

**Roma:** Coliseu, Panteão, Fontana di Trevi, Castel Sant'Angelo, Piazza Navona, Escadaria da Praça da Espanha, Fórum Romano e Basílica de São Pedro.

**Londres:** Torre de Londres, Abadia de Westminster, Catedral de São Paulo, Palácio de Buckingham, Museu Britânico, Tower Bridge, Trafalgar Square e Elizabeth Tower.

## Tecnologias

O jogo usa HTML, CSS e JavaScript. O mapa é exibido com Leaflet e dados do OpenStreetMap. O progresso fica salvo no armazenamento local do navegador. O aplicativo mantém os arquivos principais em cache para facilitar a abertura quando a conexão falha; os mapas e os recursos externos podem exigir internet.

Não há cadastro, servidor próprio, API paga ou serviço de hospedagem contratado. A publicação é feita pelo GitHub Pages.

## Verificações

O GitHub Actions verifica a sintaxe dos arquivos JavaScript, executa os testes das regras de pontuação, datas, sequência diária, conquistas e progresso, além de conferir os arquivos essenciais. O fluxo de publicação verifica se a página pública responde depois do deploy.

## Créditos

Mapa: © OpenStreetMap contributors. Biblioteca de mapas: Leaflet.
