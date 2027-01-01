# ATLAS

Jogue: https://nasc5.github.io/atlas-world-game/

ATLAS é um jogo de exploração urbana. O primeiro caderno reúne 24 destinos em Paris, Roma e Londres. Cada lugar guarda um fragmento de história; cabe ao jogador interpretar o texto, observar o mapa e encontrar o endereço.

A distância entre o palpite e o destino define a pontuação. Cada local guarda sua melhor marca, e uma nova tentativa só acrescenta pontos quando supera o resultado anterior. O desafio do dia seleciona um destino de acordo com a data local do dispositivo.

## Como jogar

1. Escolha uma parada na lista ou abra o desafio do dia.
2. Leia o fragmento e a pista de localização.
3. Marque no mapa o ponto que acredita ser o destino.
4. Confirme a resposta, confira a distância e descubra o contexto histórico daquele lugar.

O progresso fica salvo no navegador. Não é necessário criar conta.

## Cidades

**Paris:** Torre Eiffel, Museu do Louvre, Arco do Triunfo, Notre-Dame, Sacré-Cœur, Panthéon, Musée d'Orsay e Les Invalides.

**Roma:** Coliseu, Panteão, Fontana di Trevi, Castel Sant'Angelo, Piazza Navona, Escadaria da Praça da Espanha, Fórum Romano e Basílica de São Pedro.

**Londres:** Torre de Londres, Abadia de Westminster, Catedral de São Paulo, Palácio de Buckingham, Museu Britânico, Tower Bridge, Trafalgar Square e Elizabeth Tower.

## Tecnologias

O jogo usa HTML, CSS e JavaScript. O mapa é exibido com Leaflet e dados do OpenStreetMap. O progresso fica salvo no navegador. O aplicativo guarda os arquivos principais para abrir a interface quando estiver sem conexão; o mapa e os recursos externos continuam dependendo da internet.

Não há cadastro, servidor próprio, API paga ou serviço de hospedagem contratado. A publicação é feita pelo GitHub Pages.

## Verificações

O GitHub Actions verifica a sintaxe dos arquivos JavaScript, executa os testes das regras do jogo e confere a presença dos arquivos principais. O fluxo de publicação também testa se a página pública responde depois do deploy.

## Créditos

Mapa: © OpenStreetMap contributors. Biblioteca de mapas: Leaflet.
