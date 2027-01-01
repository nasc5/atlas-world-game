# ATLAS: plano de exploração 3D

## Objetivo do produto

Evoluir o ATLAS de um jogo de descoberta baseado em mapa 2D para uma experiência de exploração urbana em 3D. O jogador deverá controlar um personagem, caminhar por ruas e praças, observar edifícios e pontos turísticos, aproximar-se de locais de interesse e entrar em ambientes internos selecionados.

A experiência do jogador é o critério principal. O 3D só será considerado bem-sucedido se for confortável, compreensível, responsivo e divertido, e não apenas visualmente impressionante.

## O que é tecnicamente viável

### Viável com tecnologias abertas e hospedagem estática
- Renderização 3D no navegador com Three.js ou motor web equivalente.
- Personagem controlável em primeira ou terceira pessoa.
- Câmera livre, colisões, gravidade, escadas e transições entre áreas.
- Ruas, calçadas, praças e edifícios reconstruídos a partir de dados geográficos abertos.
- Edifícios com alturas, volumes e telhados quando os dados OSM disponíveis permitirem.
- Modelos originais detalhados para monumentos e interiores selecionados.
- Ambientes internos autorais, com plantas e referências documentadas.
- Áudio espacial simples, ciclos de iluminação e efeitos ambientais, respeitando limites de desempenho.

### Viável, mas dependente de dados e trabalho artístico
- Fachadas realistas e variação arquitetônica edifício por edifício.
- Réplicas detalhadas de museus, monumentos e interiores.
- Texturas fotográficas e materiais PBR de alta qualidade.
- Pessoas, veículos, vegetação, animações e vida urbana.
- Cobertura de bairros inteiros com consistência visual.

Esses itens exigem dados licenciados, modelagem 3D, texturização, otimização e testes. Não podem ser prometidos apenas com a disponibilidade de um mapa.

### Limites importantes
- OpenStreetMap fornece geometria e atributos colaborativos, não uma digitalização fotográfica completa de todas as fachadas.
- A cobertura de alturas, telhados e mapeamento interno é desigual.
- Google Photorealistic 3D Tiles e Street View têm condições de uso, limites e custos que não serão ativados sem autorização expressa. O plano Community do Cesium ion é apresentado como avaliação/uso individual, portanto não será presumido como licença adequada para um jogo público.
- Não serão usados ativos de GTA, Google Street View ou outros jogos/produtos comerciais sem licença.
- Um jogo web estático não oferece automaticamente o orçamento de GPU, streaming de assets, animação e produção de conteúdo de um grande jogo de console/PC.

## Arquitetura proposta

1. **Camada geográfica:** OpenStreetMap e dados abertos licenciados, processados previamente para gerar arquivos locais compactos. Evitar consultas em massa aos servidores públicos durante o jogo.
2. **Camada 3D:** Three.js, com geometria por blocos, níveis de detalhe, carregamento por proximidade e materiais otimizados.
3. **Movimento:** controlador de personagem com câmera terceira pessoa como padrão, opção de primeira pessoa, colisão e limites de navegação.
4. **Mundo:** ruas e volumes urbanos derivados de dados; monumentos e edifícios importantes com modelos autorais detalhados.
5. **Interiores:** espaços selecionados, feitos como ambientes jogáveis próprios, com entrada e saída coerentes. Não afirmar que todos os prédios são acessíveis.
6. **Conteúdo:** destinos, fatos históricos, áudio e interações conectados ao sistema atual de missões.
7. **Compatibilidade:** modo 2D existente preservado como alternativa, fallback quando WebGL não estiver disponível e carregamento progressivo.
8. **Publicação:** GitHub Pages, sem backend obrigatório e sem serviço pago.

## Estado de implementação em 1º de janeiro de 2027

A primeira fatia jogável de Paris foi adicionada ao repositório e está em validação:

- Página 3D separada, ligada ao jogo principal.
- Three.js 0.180.0 via CDN público, sem chave ou serviço pago.
- Personagem em terceira pessoa, teclado, câmera por arraste, corrida e controle touch.
- Cena urbana procedural com quarteirões, fachadas parisienses estilizadas, margens do Sena e catedral.
- Interior simplificado da nave da catedral, com entrada e retorno pela tecla E.
- Colisões externas e limites internos básicos.
- Modo 2D preservado.
- Geometria de fachadas otimizada com instancing para reduzir chamadas de desenho.
- Teste automatizado de navegador ampliado para verificar a página 3D e o canvas WebGL.

**Limite desta entrega:** o cenário é uma interpretação procedural inspirada na Île de la Cité, com referência geográfica em Notre-Dame. Ainda não usa uma extração validada de ruas e footprints do OpenStreetMap, não é um modelo cadastral exato e não é fotorealista. O interior também é uma interpretação artística. A auditoria de dados/licenças da Fase 0 e a aceitação geográfica da Fase 1 continuam pendentes. Não há ainda pedestres, veículos, animações urbanas, ciclo de dia/noite ou interiores adicionais.

## Fases e critérios de aceitação

### Fase 0: auditoria técnica e de dados
- Medir tamanho atual, dependências, compatibilidade e limites de dispositivos.
- Avaliar cobertura OSM de edifícios, alturas, telhados e interiores em áreas candidatas.
- Definir licenças, atribuições e proveniência dos dados.
- Selecionar um distrito piloto com bom mapeamento e relevância para as missões existentes.
- Produzir uma ficha de riscos e orçamento de desempenho.

**Aceite quando:** distrito, fontes, licenças, arquitetura, orçamento e critérios de teste estiverem documentados.

### Fase 1: protótipo jogável
- Cena 3D independente e acessível pelo ATLAS.
- Personagem com movimento em teclado e controles touch.
- Câmera, colisão básica, chão, ruas e quarteirões.
- Geometria de edifícios baseada em dados reais do distrito piloto, com limitações visíveis e documentadas.
- Retorno claro ao jogo 2D.

**Aceite quando:** um jogador consegue entrar no distrito, caminhar, olhar em volta, contornar edifícios e chegar a um destino sem atravessar paredes ou ficar preso.

### Fase 2: qualidade visual e navegação
- Materiais, telhados, fachadas e marcos arquitetônicos.
- Iluminação, sombras, céu, vegetação, mobiliário urbano e som ambiente.
- Colisões refinadas, travessias, escadas e pontos de interesse.
- Otimização por distância, níveis de detalhe e carregamento progressivo.

**Aceite quando:** o cenário for visualmente coerente com a cidade real, os marcos principais forem reconhecíveis e os testes de desempenho forem aprovados nos dispositivos-alvo.

### Fase 3: interiores
- Criar interiores selecionados de museus e monumentos com documentação de referência.
- Entradas, portas, salas, corredores, escadas, objetos e informações interativas.
- Preservar rotas acessíveis e opções de navegação alternativas.

**Aceite quando:** o jogador puder entrar, explorar e sair de cada interior incluído, sem falhas de colisão ou transição.

### Fase 4: expansão mundial
- Repetir o processo por bairros e cidades, em vez de gerar uma cidade inteira sem verificação.
- Adicionar novos marcos e interiores conforme qualidade dos dados e capacidade de produção.
- Validar cada pacote de cidade antes da publicação.

**Aceite quando:** cada região publicada tiver proveniência, testes e padrão visual consistentes.

### Fase 5: validação com jogadores
- Testes de usabilidade com pessoas reais.
- Avaliar conforto da câmera, enjoo, controles, orientação, desempenho, clareza e vontade de continuar explorando.
- Corrigir problemas antes de ampliar a cobertura.

**Aceite quando:** houver evidências reais de uso e os principais problemas de experiência estiverem resolvidos.

## Métricas de qualidade

- Tempo até o primeiro movimento e até a primeira interação.
- Taxa de carregamento completo e falhas WebGL.
- FPS e tempo de frame em dispositivos de referência.
- Tempo de carregamento e memória por região.
- Taxa de conclusão de percursos e frequência de colisões indevidas.
- Testes de teclado, toque, acessibilidade e movimento reduzido.
- Avaliação de jogadores sobre conforto, orientação, imersão e clareza.

Não inventar métricas nem resultados de testes. Distinguir testes automatizados, inspeção técnica e pesquisa com jogadores.

## Princípios de produto

- A experiência do usuário vem antes da quantidade de recursos.
- A cidade deve parecer um lugar, não um conjunto de caixas.
- A precisão geográfica e histórica importa.
- A qualidade de um bairro bem construído vale mais que uma cidade inteira genérica.
- Nenhum custo recorrente, API paga, serviço de hospedagem ou infraestrutura será ativado sem autorização explícita.
- O jogo 2D atual continuará disponível como fallback e modo alternativo.

## Referências técnicas iniciais

- Three.js: https://threejs.org/manual/
- OpenStreetMap 3D tagging: https://wiki.openstreetmap.org/wiki/3D_tagging
- OpenStreetMap Simple 3D Buildings: https://wiki.openstreetmap.org/wiki/S3DB
- OpenStreetMap Indoor Mapping: https://wiki.openstreetmap.org/wiki/Indoor_Mapping
- Cesium ion pricing and usage: https://cesium.com/platform/cesium-ion/pricing/
- Google Maps Platform pricing: https://developers.google.com/maps/billing-and-pricing/pricing
