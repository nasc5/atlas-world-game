# ATLAS

Jogue: https://nasc5.github.io/atlas-world-game/

ATLAS é um jogo de exploração urbana. O jogador recebe fragmentos de histórias reais, observa o mapa e tenta encontrar o endereço correspondente. A distância entre o palpite e o destino define a pontuação.

A edição mundial reúne 48 locais em Paris, Roma, Londres, Nova York, Istambul e Kyoto. Cada cidade apresenta oito destinos, com pistas próprias e referências a diferentes períodos históricos. Cada destino pode ser revisitado, mas os pontos de um local só aumentam quando a nova tentativa supera a melhor marca anterior.

## Como jogar

1. Escolha uma parada na lista ou abra o desafio do dia.
2. Leia o fragmento e a pista de localização.
3. Marque no mapa o ponto que acredita ser o destino.
4. Se precisar, revele a pista, considerando a redução de 12% na pontuação.\n5. Confirme a resposta, confira a distância e descubra a história daquele lugar.

O jogo tem três formas de entrar em uma partida: percurso livre, desafio diário e expedição de cinco destinos escolhidos aleatoriamente entre as seis cidades. A lista de destinos pode ser pesquisada por nome e filtrada por cidade. Cada cidade tem uma ilustração vetorial original. O desafio diário oferece uma localização diferente de acordo com a data do dispositivo. A primeira conclusão do dia concede 250 pontos extras. A sequência diária avança quando os desafios são concluídos em dias consecutivos. Os efeitos sonoros originais são opcionais e começam desligados. O resultado da jornada pode ser compartilhado pelo menu nativo do dispositivo ou copiado para a área de transferência. Jogar novamente no mesmo dia não concede o bônus outra vez.

## Progresso

O jogo registra os locais descobertos, a melhor pontuação de cada destino, a pontuação acumulada, as sequências diárias, o número de expedições concluídas, o melhor resultado em expedições e as conquistas. O progresso fica salvo no navegador e não exige cadastro.

As conquistas acompanham marcos de exploração, como descobrir os primeiros destinos, completar uma cidade e concluir o caderno inteiro. Elas não bloqueiam conteúdo nem penalizam pausas.

## Cidades

**Paris:** Torre Eiffel, Museu do Louvre, Arco do Triunfo, Notre-Dame, Sacré-Cœur, Panthéon, Musée d'Orsay e Les Invalides.

**Roma:** Coliseu, Panteão, Fontana di Trevi, Castel Sant'Angelo, Piazza Navona, Escadaria da Praça da Espanha, Fórum Romano e Basílica de São Pedro.

**Londres:** Torre de Londres, Abadia de Westminster, Catedral de São Paulo, Palácio de Buckingham, Museu Britânico, Tower Bridge, Trafalgar Square e Elizabeth Tower.

**Nova York:** Estátua da Liberdade, Ellis Island, Central Park, Ponte do Brooklyn, Grand Central Terminal, Flatiron Building, Empire State Building e Memorial do 11 de Setembro.

**Istambul:** Santa Sofia, Mesquita Azul, Palácio de Topkapi, Cisterna da Basílica, Torre de Gálata, Grande Bazar, Mesquita Süleymaniye e Torre da Donzela.

**Kyoto:** Kiyomizu-dera, Fushimi Inari Taisha, Kinkaku-ji, Ginkaku-ji, Castelo Nijō, Ryoan-ji, Santuário Yasaka e Bosque de Bambu de Arashiyama.

## Tecnologias

O jogo usa HTML, CSS e JavaScript. O mapa é exibido com Leaflet e dados do OpenStreetMap. O progresso fica salvo no armazenamento local do navegador. O aplicativo mantém os arquivos principais em cache para facilitar a abertura quando a conexão falha; os mapas e os recursos externos podem exigir internet.

Não há cadastro, servidor próprio, API paga ou serviço de hospedagem contratado. A publicação é feita pelo GitHub Pages.

## Verificações

O GitHub Actions verifica a sintaxe dos arquivos JavaScript, executa os testes das regras de pontuação, datas, sequência diária, conquistas e progresso, além de conferir os arquivos essenciais. Um segundo fluxo instala o Chromium e verifica a interface em um navegador real, incluindo busca, filtros, pistas e início de expedições. O fluxo de publicação verifica se a página pública responde depois do deploy.

## Créditos

Mapa: © OpenStreetMap contributors. Biblioteca de mapas: Leaflet.
