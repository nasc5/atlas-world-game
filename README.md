# ATLAS

Jogue: https://nasc5.github.io/atlas-world-game/

ATLAS é um jogo de exploração urbana. A primeira edição percorre Paris: oito lugares, oito histórias e um mapa para descobrir onde cada uma delas aconteceu.

Leia o fragmento de uma história, observe o mapa e marque o ponto que acredita ser o destino. Quanto mais perto chegar, maior será sua pontuação. O desafio do dia escolhe um dos destinos com base na data local do dispositivo.

## Como jogar

1. Escolha uma parada no percurso ou abra o desafio do dia.
2. Leia o trecho da história e use a pista para localizar o lugar.
3. Marque sua resposta no mapa e confirme.
4. Veja a distância até o destino e conheça um pouco mais sobre aquele endereço.

A pontuação fica salva no próprio dispositivo. Cada local guarda sua melhor marca. Uma nova tentativa só acrescenta pontos quando supera o resultado anterior, evitando que repetir o mesmo desafio aumente a pontuação sem melhorar o desempenho.

## Paris

O primeiro caderno reúne Torre Eiffel, Museu do Louvre, Arco do Triunfo, Notre-Dame, Sacré-Cœur, Panthéon, Musée d'Orsay e Les Invalides. Os desafios partem de acontecimentos ligados a esses endereços, mas a proposta é explorar a cidade e encontrar os locais.

## Tecnologias

O jogo usa HTML, CSS e JavaScript. O mapa é exibido com Leaflet e dados do OpenStreetMap. O progresso fica salvo no navegador. O aplicativo também guarda os arquivos principais para abrir a interface quando estiver sem conexão; o mapa e os recursos externos continuam dependendo da internet. Não há cadastro, servidor próprio ou serviço pago.

## Publicação

O projeto usa GitHub Pages. O fluxo de publicação está em `.github/workflows/pages.yml`; as verificações automáticas estão em `.github/workflows/quality.yml`.

É necessária conexão com a internet para carregar o mapa e as fontes externas.

## Créditos

Mapa: © OpenStreetMap contributors. Biblioteca de mapas: Leaflet.
