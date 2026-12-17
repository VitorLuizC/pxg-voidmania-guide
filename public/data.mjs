/**
 * @typedef {'wiki' | 'forum'} Source
 *
 * @typedef {{k: 'p', t: string}
 *   | {k: 'ul', items: string[]}
 *   | {k: 'h', t: string}
 *   | {k: 'tip', t: string, from: string}
 *   | {k: 'warn', t: string}
 *   | {k: 'table', head: string[], rows: string[][]}} Block
 *
 * @typedef {Object} Step
 * @property {string} id
 * @property {string} title
 * @property {string} summary
 * @property {Source[]} sources
 * @property {Block[]} spoiler
 *
 * @typedef {Object} Phase
 * @property {string} id
 * @property {string} title
 * @property {Step[]} steps
 */

export const UPDATED = '06/12/2026';

export const SOURCES = [
  { label: 'Wiki: Voidmania', url: 'https://wiki.pokexgames.com/Voidmania', note: 'Introdução, Voidmania Rift Crystal e as páginas de cada etapa da rift (consultadas em 06/12/2026).' },
  { label: 'Wiki: Dimensional Mountain Quest', url: 'https://wiki.pokexgames.com/Dimensional_Mountain_Quest', note: 'Pré-requisito para obter a Griseous Orb.' },
  { label: 'Wiki: The Duke (Nightmare Terrors)', url: 'https://wiki.pokexgames.com/The_Duke_(Nightmare_Terrors)', note: 'Troca dos itens dos Terrors por Black Star Piece.' },
  { label: 'Wiki: Turnback Cave', url: 'https://wiki.pokexgames.com/Turnback_Cave', note: 'Dungeon semanal liberada pela Corrupted Griseous Core.' },
  { label: 'Fórum 240452: Voidmania (Woojh, 25/07/2023)', url: 'https://forum.pokexgames.com/threads/240452-Voidmania', note: 'Itens do craft, segredos das rifts míticas e sistema de garantia dos ores.' },
  { label: 'Fórum 243029: [COMPLETO] Voidmania Rift (Xandy, 24/11/2023)', url: 'https://forum.pokexgames.com/threads/243029-COMPLETO-Voidmania-Rift', note: 'Passo a passo da rift, baús secretos e dicas de time.' },
  { label: 'Fórum 242716: Caminhos do labirinto Giratina (Mass Roon)', url: 'https://forum.pokexgames.com/threads/242716-Voidmania-Caminhos-do-labirinto-Giratina', note: 'Rotas do Distortion World em imagens.' },
  { label: 'Fórum 241678: valor voidmania (setembro de 2023)', url: 'https://forum.pokexgames.com/threads/241678-valor-voidmania', note: 'Estimativas de custo e funcionamento do The Duke.' },
  { label: 'Fórum 258850 e 256427: discussões de 2026', url: 'https://forum.pokexgames.com/threads/258850-Voidmania', note: 'Situação atual: raridade das rifts míticas, custo de entrada e pedidos de mudança.' },
];

/** @type {Phase[]} */
export const PHASES = [
  {
    id: 'preparar',
    title: '1. Pré-requisitos e preparação',
    steps: [
      {
        id: 'requisitos',
        title: 'Conferir os requisitos',
        summary: 'Level 525, Nightmare World 80, Dimensional Mountain Quest concluída e Griseous Orb na bag. A entrada (Voidmania Rift Crystal) é o grande gargalo.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Requisito', 'Valor'], rows: [
            ['Level mínimo', '525'],
            ['Level Nightmare World', '80'],
            ['Quest anterior', 'Dimensional Mountain Quest concluída'],
            ['Item no inventário', 'Griseous Orb (recompensa da Dimensional Mountain)'],
            ['Item de entrada', 'Voidmania Rift Crystal (um por tentativa)'],
            ['Grupo', 'É necessário estar em grupo para iniciar a rift'],
            ['Profissões', 'Engenheiro, Professor e Estilista no skill 120 (você ou alguém de confiança para o service)'],
          ] },
          { k: 'warn', t: 'A Voidmania é descrita pela wiki como a Nightmare Rift mais difícil. Planeje tempo e dinheiro: a obtenção do cristal de entrada passa por dezenas de Nightmare Rifts, itens de bosses gigantes e três crafts de 5 dias.' },
          { k: 'tip', t: 'A quest foi chamada de "conteúdo mensal" por jogadores, mais do que uma quest: ela pode ser refeita, mas cada nova tentativa exige um novo Voidmania Rift Crystal inteiro.', from: 'Luxxs, fórum 240728, agosto de 2023' },
        ],
      },
      {
        id: 'dimensional-mountain',
        title: 'Concluir a Dimensional Mountain Quest',
        summary: 'Reúna os 12 itens das Dimensional Zones Gold, faça o Powered Device e derrote o boss Dragonite com as armas coletadas na dungeon. Isso entrega a Griseous Orb.',
        sources: ['wiki'],
        spoiler: [
          { k: 'p', t: 'Nível necessário: 100. Item necessário: Supreme Dimensional Zone Key. Para entrar na Dimensional Mountain é obrigatório usar a outfit Mecha.' },
          { k: 'h', t: '1º passo: sacrificar os itens das Dimensional Zone - Gold' },
          { k: 'ul', items: [
            'Concrete Pillar, Frozen Ice Ears, Sky Cloud, Giant Electric Fang, Solar Leaf Tail, Volcano Stone, Heavy Bell, Purple Fairy Bow, Fallen Moon, Electric Black Box, Mega Steelix Tail e Streamlined Drill.',
            'Sacrifique todos no Dimensional Portal (na área das Dimensional Zones). Clicar nele mostra quais itens já foram entregues.',
          ] },
          { k: 'h', t: '2º passo: Ancient Dimensional Artefact' },
          { k: 'ul', items: [
            'Com o artefato na bag, fale com Harper no laboratório abaixo do Coliseum (3558, 3765, 5), de Mecha.',
            'Harper manda você falar com Juniper na Embedded Tower, em Phenac (5610, 5774, 7). Ela fica com o artefato e pede 20 Golden Dimensional Keys e 1 Powered Device.',
          ] },
          { k: 'h', t: '3º passo: Powered Device (fabricado por Harper)' },
          { k: 'table', head: ['Item', 'Quantidade'], rows: [
            ['Titanium Imam', '3'], ['Boost Stone', '30'], ['Zap', '100'], ['Tech Ball', '10'], ['Metal Stone', '20'],
            ['Cyber Cube', '10'], ['Dawn Stone', '5'], ['Shiny Stone', '1'], ['Crystal Stone', '20'], ['Ancient Stone', '20'],
          ] },
          { k: 'h', t: '4º ao 6º passo: dungeon e boss' },
          { k: 'ul', items: [
            'Entregue os itens a Juniper para receber a Supreme Dimensional Zone Key.',
            'Dentro da dungeon: tempo limite de 2 horas, no máximo 25 revives e 200 poções, e é preciso derrotar 100 Pokémon para chegar ao boss. Interaja com a fonte do último andar para ir ao Dragonite.',
            'No mapa de número 3 há uma arma em cada canto: elas são indispensáveis para derrotar o boss.',
            'Dragonite: foque primeiro nas patas e asas, depois na cabeça. Asas e pata direita aceitam as 4 armas; a pata esquerda só aceita o Flamethrower Equipment Device; a cabeça aceita Simple Missile, Laser Gun e Missile Bomb.',
            'Recarga das armas: Simple Missile 5 s, Laser Gun 18 s, Flamethrower 60 s, Missile Bomb 80 s. Reserve 20 a 30 minutos para o boss.',
            'A mecânica verde do boss cura o jogador. Contra a queimadura, comidas de regeneração como Shoyu Tentacle ajudam.',
          ] },
          { k: 'p', t: 'Recompensa final: 25kk de EXP, 1 ticket de Held Item Tier 7, 20 Fighter/Magician/Guardian Tokens, 5 Dimensional Box, Decoration Supreme Dimensional Key, 1 Griseous Orb e as 4 armas (Simple Missile, Flamethrower, Laser Gun e Missile Bomb).' },
          { k: 'tip', t: 'Depois de concluir, entregue a Griseous Orb ao NPC Aureo (estudo de 1 hora) para liberar a Dimensional Matrix. Para a Voidmania, mantenha a Griseous Orb no inventário.', from: 'Wiki, Dimensional Mountain Quest' },
        ],
      },
      {
        id: 'preparo-time',
        title: 'Montar o time e a mochila',
        summary: 'A rift não aceita bônus de clã nem cura comum, então o time precisa cobrir muitos elementos e o Device tem de ser equipado antes de entrar.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'h', t: 'Regras da rift' },
          { k: 'ul', items: [
            'Equipe o Device no Pokémon antes de entrar: dentro da rift não dá para trocar nem equipar.',
            'Não há bônus de ataque e defesa do clã dentro da rift. Berries e algumas magias (principalmente Reflect e Explosion/Destruction) também não funcionam (relato do fórum, 2023).',
            'Cura: só o Galactic Medkit (restaura 100% da vida do personagem). Galactic Shield Elixir aumenta a defesa do personagem por poucos segundos, ideal para trocar de Pokémon na frente de um boss.',
            'Se morrer: não há perda de bless ou experiência, mas a wiki informa 5 minutos de espera para reentrar. O fórum (2023 e 2024) cita 2 minutos de espera e 3 tentativas por dia (a primeira sem espera). Confirme no jogo, pois os números mudaram com o tempo.',
            'A wiki não diz se o cristal é devolvido ao morrer. Em 2023 o fórum relatava que a chave gasta voltava; em 2026 um jogador reclama de perder a rift ao morrer. Na dúvida, trate como perdido.',
            'Locker: fica ativo por 10 segundos depois de ativado; durante esse tempo você troca de Pokémon normalmente.',
            'A Wishing Star tem a recarga resetada quando começa a luta contra o Shiny Mega Alakazam.',
          ] },
          { k: 'h', t: 'Held Enhancement' },
          { k: 'p', t: 'Pokémon com X-Held (slot X, não o Y nem o Device) recebem bônus de ataque e defesa que se soma ao do próprio held.' },
          { k: 'table', head: ['Tier do X-Held', 'Bônus de ataque e defesa'], rows: [['5', '32%'], ['6', '35%'], ['7', '35%'], ['8', '38%']] },
          { k: 'h', t: 'Recomendação de time' },
          { k: 'ul', items: [
            'Essenciais: um Pokémon com a habilidade Light (para revelar baús invisíveis), um com Rock Smash e um com Cut (Torterra e portas), tanks, e pelo menos um Burst.',
            'Pokémon rápido para a corrida dos lasers na Base Galáctica e Speedster\'s Elixir para armadilhas.',
            'Elementos úteis ao longo da rift: Fairy, Psychic, Flying, Fighting, Bug, Ground, Dark, Ghost, Electric, Ice, Fire e Rock. Água e Planta quase não são usados (relato do fórum, 2024).',
          ] },
          { k: 'tip', t: 'Alolan Persian para tankar o Alakazam e Zoroark (com device) para bater no Alakazam e no Giratina. Em geral, leve Pokémon de gelo, fairy, elétrico, terra, voador e fight.', from: 'Takiz e Xandy, fórum 243029, abril de 2024' },
          { k: 'tip', t: 'Para os bosses Shiny Hypno e Shiny Mega Alakazam, levar Zoroark e Pokémon com protect para ciclar é a estratégia apontada pela comunidade.', from: 'Xandy, fórum 243029' },
        ],
      },
    ],
  },
  {
    id: 'cristal',
    title: '2. Conseguir o Voidmania Rift Crystal',
    steps: [
      {
        id: 'styx',
        title: 'Falar com o Professor Styx e fazer as 6 capturas',
        summary: 'Professor Styx está numa pirâmide do Alakazam\'s Lair (topo da pirâmide, Nightmare). Ele pede o registro de captura de Carbink, Cufant, Golett, Grubbin, Petilil e Spritzee. Concluído, libera a Styx\'s Workshop.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Pokémon', 'Onde capturar'], rows: [
            ['Carbink', 'Deep Crystals ou PokéPark'],
            ['Cufant', 'Chaotic Circus ou PokéPark'],
            ['Golett', 'Ancient Temple ou PokéPark'],
            ['Grubbin', 'Sour Beehive ou PokéPark'],
            ['Petilil', 'Nightmare Hunt - Petilil, Lost Jungle ou PokéPark'],
            ['Spritzee', 'Meowth Shrine ou PokéPark'],
          ] },
          { k: 'ul', items: [
            'Todos estão no Sistema de Catch, então é questão de paciência. Várias rifts épicas são necessárias para obter alguns registros.',
            'Carbink, Cufant, Petilil e Spritzee vêm de rifts de raridade comum. Golett (Ancient Temple) e Grubbin (Sour Beehive) aparecem em rifts míticas, o que os torna os registros mais difíceis (relato do fórum, 2023).',
            'O PokéPark é a alternativa listada pela wiki para todos os seis.',
            'Depois de provar os registros, a Styx\'s Workshop é liberada (fica perto do Professor).',
          ] },
          { k: 'tip', t: 'Muita gente faz as capturas já em dupla ou em grupo fixo, porque as mesmas rifts servem depois para dropar os ores.', from: 'Sae, fórum 241052, agosto de 2023' },
        ],
      },
      {
        id: 'receita-crystal',
        title: 'Entender a receita do Voidmania Rift Crystal',
        summary: 'Na Styx\'s Workshop: Technological Hammer, Technological Capsule, Neutron Bomb, 5 Strange Ores (um de cada rift mítica) e 20 Black Star Pieces. Tempo do craft: 1 segundo.',
        sources: ['wiki'],
        spoiler: [
          { k: 'table', head: ['Material', 'Quantidade', 'Como obter'], rows: [
            ['Technological Hammer', '1', 'Engenheiro 120 (5 dias)'],
            ['Technological Capsule', '1', 'Estilista 120 (5 dias)'],
            ['Neutron Bomb', '1', 'Professor 120 (5 dias)'],
            ['Strange Pyrite Ore', '1', 'Sour Beehive (rift mítica)'],
            ['Strange Halite Ore', '1', 'Dragon Sky (rift mítica)'],
            ['Strange Apatite Ore', '1', 'Ancient Temple (rift mítica)'],
            ['Strange Cinnabarite Ore', '1', 'Magma Maze (rift mítica)'],
            ['Strange Cacoxenite Ore', '1', 'The Game (rift mítica)'],
            ['Black Star Piece', '20', 'The Duke, nos Nightmare Terrors (1 para 1)'],
          ] },
          { k: 'h', t: 'Totais para os 3 crafts de profissão' },
          { k: 'p', t: 'Os três crafts compartilham a mesma lista de materiais "de boss", então multiplique por 3:' },
          { k: 'table', head: ['Item', 'Por craft', 'Total (3 crafts)', 'Origem'], rows: [
            ['Ancient Vespiquen Idol', '7', '21', 'Sour Beehive'],
            ['Ancient Dragonite Idol', '7', '21', 'Dragon Sky'],
            ['Ancient Claydol Idol', '7', '21', 'Ancient Temple'],
            ['Ancient Charmander Idol', '7', '21', 'Magma Maze'],
            ['Ancient Dragalge Idol', '7', '21', 'The Game'],
            ['Giant Koban', '5', '15', 'Balão da Equipe Rocket'],
            ['Giant Hamburguer', '5', '15', 'Big Snorlax'],
            ['Big Rock Tail', '5', '15', 'Giant Rhydon'],
            ['Big Red Feather', '5', '15', 'Giant Pidgeot'],
            ['Mecha Reactor', '1', '3', 'Ultra Lab'],
          ] },
          { k: 'warn', t: 'Estes números vêm da wiki. Jogadores pediram em 2026 a redução desses custos; confira a receita na Styx\'s Workshop antes de começar a farmar.' },
        ],
      },
      {
        id: 'ores',
        title: 'Dropar os 5 Strange Ores nas rifts míticas',
        summary: 'Cada rift mítica tem um segredo; sem fazê-lo não há chance de drop do ore. Na 10ª conclusão com o segredo feito em todas, o ore é garantido.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'p', t: 'Rifts míticas só existem como drop de rifts comuns da categoria "raro". Há apenas 5 rifts míticas: Sour Beehive, Dragon Sky, Ancient Temple, Magma Maze e The Game, e cada uma dropa um ore diferente (e também o Ancient Idol correspondente).' },
          { k: 'ul', items: [
            'Chance extra: o sistema de garantia na décima conclusão só vale se o segredo foi feito em todas as dez. Além disso, você tem chance de dropar antes.',
            'A garantia parece contar por jogador: em 2023, grupos com membros diferentes viram drops em momentos distintos (relato do fórum, sem confirmação da wiki).',
            'Tamanho do grupo: Sour Beehive tem 4 jogadores (dois times de dois); Dragon Sky e Magma Maze são relatadas para dupla; Ancient Temple precisa de 3 posições nas grades; The Game é relatada como rift de 2 pessoas. A wiki só diz que são rifts em grupo.',
          ] },
          { k: 'h', t: 'Strange Pyrite Ore: Sour Beehive (4 jogadores)' },
          { k: 'ul', items: [
            'Os jogadores se dividem em duplas: time A e time B. Cada time derrota 2 Shedinjas que nascem em andares diferentes, em ordem fixa: 1ª e 3ª para o time A, 2ª e 4ª para o time B.',
            'Só existe uma Shedinja viva por vez e a próxima só nasce quando a anterior morre.',
            'Elas aparecem em região circular, fogem ao ver o jogador e não mostram barra de vida, mas morrem com uma única skill: mate na primeira oportunidade.',
            'Se as 4 morrerem, aparece a mensagem da sorte extra e o loot bônus é ativado ao completar a rift.',
          ] },
          { k: 'h', t: 'Strange Halite Ore: Dragon Sky (dupla)' },
          { k: 'ul', items: [
            'Há um baú na parte de baixo do mapa que não dá para alcançar no início.',
            'Derrote o mini boss Mega Salamence para abrir a passagem; desça e clique no baú. Depois termine a rift normalmente.',
          ] },
          { k: 'h', t: 'Strange Apatite Ore: Ancient Temple (3 jogadores; Light necessário)' },
          { k: 'ul', items: [
            'Todos os Pokémon da dungeon precisam ser derrotados, inclusive os totens que invocam Golurk e Golett.',
            'Ao derrubar os dois últimos totens do andar de cima, aparece uma mensagem e a sala da grade (perto do fim da rift) abre.',
            'Clique no sarcófago: o time é levado a uma sala com o boss Claydol (o antigo protetor).',
            'Depois do Claydol, cada jogador se posiciona em frente a uma das grades (esquerda, cima e direita) e clica nela. O totem do meio desce para a parte de baixo da sala.',
            'Clique no totem: o grupo vai para uma sala com um baú invisível. Dê Light na parte de cima da sala, pegue o baú e saia clicando nas estátuas do Claydol (uma por jogador).',
          ] },
          { k: 'h', t: 'Strange Cinnabarite Ore: Magma Maze (dupla)' },
          { k: 'ul', items: [
            'O segredo está no caminho depois do Mega Charizard Y: ao fugir dele e pisar nas chamas, os dois jogadores são levados a um caminho com o Skull Charizard.',
            'No norte desse mapa há um ovo. Clique nele para ativar o bônus de drop e termine a rift.',
          ] },
          { k: 'h', t: 'Strange Cacoxenite Ore: The Game' },
          { k: 'ul', items: [
            'O segredo fica no início do trecho em que o personagem começa a tomar dano de veneno, na sala com a palavra "Exit" em vermelho na parede.',
            'Há um pouco de gelo no piso: clique nesse piso e o personagem cai numa sala com um esqueleto congelado. Clique no esqueleto para ativar o loot bônus e termine a rift.',
          ] },
          { k: 'tip', t: 'Muitos jogadores compram as rifts míticas no Market. Em 2026 elas aparecem pouco e caras: The Game e Dragon Sky são as mais escassas. Uma alternativa citada é fazer dupla fixa e pagar pelos membros extras da rift.', from: 'LisaraRestall, Ghostqueen e Hellblazer, fóruns 258850 e 256427, 2026' },
        ],
      },
      {
        id: 'giants',
        title: 'Farmar os itens de bosses gigantes e o Mecha Reactor',
        summary: 'Giant Koban, Giant Hamburguer, Big Rock Tail e Big Red Feather vêm de bosses secretos em rifts ou de giants fora da Nightmare. O Mecha Reactor cai no Ultra Lab.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Item', 'Rifts', 'Boss secreto', 'Fora da Nightmare'], rows: [
            ['Giant Koban', 'Meowth Shrine, Chaotic Circus', 'Balão da Equipe Rocket', 'Balão sobre a New Island'],
            ['Giant Hamburguer', 'Kangaskhan Ranch, Ninja Village', 'Big Snorlax', 'Big Snorlax da Seven Grapefruit Islands'],
            ['Big Rock Tail', 'Lost Mines, Rocky Abyss', 'Giant Rhydon', 'Giant Rhydon'],
            ['Big Red Feather', 'Windy Peak', 'Giant Pidgeot', 'Giant Pidgeot'],
            ['Mecha Reactor', 'Ultra Lab', '-', '-'],
          ] },
          { k: 'ul', items: [
            'O boss secreto aparece aleatoriamente ao iniciar a dungeon: uma mensagem vermelha (algo como "uma criatura gigante está abalando as estruturas deste local") e a tela treme. Na Meowth Shrine não há aviso quando o balão aparece.',
            'Se o boss aparecer na rift, o drop do item é 100% garantido.',
            'Os relatos não encontraram regra para o boss aparecer: em 10 Windy Peaks um grupo viu 1 boss e outro viu 4, e um jogador fez 10 Lost Mines seguidas sem ver o Rhydon. Em 2026 há queixas de que a chance na Windy Peak é muito baixa e de que o Big Red Feather é o pior item da lista.',
            'Cada craft precisa de 5 de cada, ou seja, 15 de cada no total (3 crafts).',
          ] },
          { k: 'tip', t: 'Fazer as dungeons até o boss aparecer costuma pagar o próprio custo: o loot das rifts cobre o gasto.', from: 'Luxxs, fórum 241678, setembro de 2023' },
          { k: 'tip', t: 'Estimativa de 2023 comprando tudo no Market: entre 400kk e 545kk, contando rifts míticas, Mecha Reactors, itens de giants, itens de Terror e service de profissão. Os preços variam por servidor e já mudaram bastante.', from: 'Leodani e Mass Roon, fórum 241678, setembro de 2023' },
        ],
      },
      {
        id: 'black-star',
        title: 'Trocar itens dos Nightmare Terrors por Black Star Pieces',
        summary: 'São 20 Black Star Pieces. O NPC The Duke nasce aleatoriamente no respawn dos Terrors e troca 1 item do Terror do local por 1 Black Star Piece.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Terror (nome do local)', 'Item que o Duke aceita'], rows: [
            ['Kairiki', 'Giant Belt'], ['Kame', 'Giant Shell'], ['Ptera', 'Ptera\'s Head'],
            ['Riza', 'Giant Fire Tail'], ['Raito', 'Giant Electric Remains'], ['Gyakko', 'Giant Red Gyarados Tail'],
            ['Gama', 'Giant Bulb'], ['Seishin & Yurei', 'Giant Creepy Remains'], ['Kitsune', 'Giant Corrupted Hair'],
          ] },
          { k: 'ul', items: [
            'O Duke aparece perto da entrada dos Terrors e muda de lugar a cada shutdown.',
            'Ele só troca o item do Terror ao lado do qual está. Esse Duke é diferente do que aparece nas resistências da Nightmare: só faz a troca por Black Star Piece (1 para 1).',
            'Qualquer item de Terror serve para os 20: você escolhe os mais baratos ou fáceis de dropar.',
            'Os itens Ptera\'s Head, Giant Shell e Giant Belt só são trocados quando o Duke está na ilha do respectivo Terror.',
          ] },
          { k: 'tip', t: 'O Duke do Gama também nasce na área do Terror Gama (confirmado por jogadores em 2023).', from: 'bmbalemao, fórum 241678' },
        ],
      },
      {
        id: 'crafts',
        title: 'Fabricar Hammer, Capsule e Neutron Bomb',
        summary: 'Engenheiro, Estilista e Professor com skill 120. Cada craft leva 5 dias e usa os mesmos itens de boss mais um recurso básico próprio.',
        sources: ['wiki'],
        spoiler: [
          { k: 'table', head: ['Item', 'Profissão', 'Recurso básico', 'Itens específicos'], rows: [
            ['Technological Hammer', 'Engenheiro 120', '15.000 Corrupted Iron Ore', '2 Beetle Horn, 1 Star Remains'],
            ['Technological Capsule', 'Estilista 120', '3.000 Purpleheart Log', '2 Dog Tail, 1 Twin Stings'],
            ['Neutron Bomb', 'Professor 120', '15.000 Darkrai Essence', '2 Golden Nuggets, 1 Violet Luchador Mask'],
          ] },
          { k: 'p', t: 'Itens comuns a cada craft: 7 Ancient Charmander, Claydol, Dragalge, Dragonite e Vespiquen Idols; 5 Giant Koban, 5 Giant Hamburguer, 5 Big Rock Tail, 5 Big Red Feather e 1 Mecha Reactor.' },
          { k: 'warn', t: 'Os crafts levam 5 dias cada. Comece pelos itens que demoram mais e coordene os três profissionais para não esperar um craft por vez. Usar Diamond Dust reduz o tempo restante de crafts.' },
          { k: 'tip', t: 'Se não tiver as três profissões em 120, o jeito é comprar service de alguém de confiança. Jogadores recomendam passar os itens só para quem você conhece: a quantidade de itens é alta e há risco de golpe.', from: 'Sae e Dusthard, fórum 241052, agosto de 2023' },
        ],
      },
      {
        id: 'craft-final',
        title: 'Fabricar o Voidmania Rift Crystal',
        summary: 'Com tudo em mãos, use a Styx\'s Workshop (craft de 1 segundo). Cada cristal permite uma tentativa na rift.',
        sources: ['wiki'],
        spoiler: [
          { k: 'ul', items: [
            'Material: 1 Technological Hammer, 1 Technological Capsule, 1 Neutron Bomb, os 5 Strange Ores e 20 Black Star Pieces.',
            'Local: Styx\'s Workshop, perto do Professor Styx no Alakazam\'s Lair.',
            'Para refazer a Voidmania, é preciso repetir todo o processo, incluindo os 5 ores (a garantia de 10 conclusões recomeça).',
          ] },
          { k: 'tip', t: 'Há quem veja a reentrada como cara: em 2024 o gasto para refazer foi estimado em cerca de 20kk sem contar as rifts míticas, com recompensa que não cobre nem metade.', from: 'jordaomoreira, fórum 247594, setembro de 2024' },
        ],
      },
    ],
  },
  {
    id: 'etapa1',
    title: '3. Entrar na rift e escolher o caminho',
    steps: [
      {
        id: 'entrada',
        title: 'Entrar pelo portal e abrir o primeiro baú',
        summary: 'Portal dentro da pirâmide do Alakazam\'s Lair, em 30744, 20236, 2. Entre em grupo, com Device equipado.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Com o Voidmania Rift Crystal e a Griseous Orb na bag, clique no portal em 30744, 20236, 2 (dentro da pirâmide).',
            'Logo na entrada há o primeiro baú invisível (use Light). Segundo o fórum, ele fica perto de 32960, 24279, 5 (coordenadas não exatas).',
            'No primeiro trecho há armadilhas que causam muito dano e têm locais seguros no caminho: observe o ciclo antes de passar.',
            'Existem 3 caminhos possíveis e apenas um fica aberto: Sul (Shiny Machamp), Nordeste (Zoroark) ou Noroeste (Shiny Muk). Verifique na ordem Sul, Nordeste e Noroeste.',
          ] },
          { k: 'p', t: 'Nesta área há um locker e um Galactic Medkit. Passe pela armadilha do caminho que quer testar, veja se ele está aberto e, se não estiver, volte e teste o próximo.' },
          { k: 'tip', t: 'Os mini-bosses são opcionais, mas derrotá-los aumenta a recompensa final. Quando um é derrotado aparece a mensagem "Você se sente estranhamente sortudo". É possível derrotar apenas dois deles.', from: 'Wiki, Voidmania Rift' },
        ],
      },
      {
        id: 'sul',
        title: 'Caminho Sul: Shiny Machamp, Gastly, Mega Pidgeot ou Druddigon',
        summary: 'Quebre a parede, desvie de 3 armadilhas, derrote opcionalmente o Shiny Machamp e passe por um dos três desafios (só um fica ativo).',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Depois de clicar no crystal você é teleportado: destrua a parede e evite as armadilhas (é possível desviar do primeiro ataque).',
            'O único locker deste andar fica aqui: use com cautela, pois contra o Mega Pidgeot e o Shiny Druddigon você não poderá trocar de Pokémon.',
            'Há também um Galactic Medkit: suba as escadas e pegue.',
          ] },
          { k: 'h', t: 'Mini-boss opcional: Shiny Machamp (Fighting)' },
          { k: 'ul', items: [
            'Fraqueza: leve Flying, Fairy e Psychic.',
            'Só é ativado quando você entra na sala; depois persegue sem parar (aparece ao lado do seu Pokémon após alguns segundos). Use as áreas interna e externa da arena como proteção para trocar de Pokémon.',
            'Ao derrotar: mensagem "Você se sente estranhamente sortudo, mesmo que esteja um pouco abatido". Há um baú secreto na arena (Light), perto de 32985, 24243, 4.',
          ] },
          { k: 'h', t: 'Desafio 1: Shiny Gastly (entrada no início)' },
          { k: 'ul', items: [
            'Chegue ao Ghost Orb desviando dos Shiny Gastly: ser atingido tira muita vida e pisar no lugar errado manda você de volta ao começo. O caminho é aleatório.',
            'Dica: quebre a pedra da sala para deixar um dos Gastly sair.',
          ] },
          { k: 'h', t: 'Desafio 2: Mega Pidgeot (entrada no caminho central)' },
          { k: 'ul', items: [
            'Siga ao norte e clique no ovo no ninho para invocá-lo. Ele persegue e aparece ao lado do seu Pokémon.',
            'Use a parede externa como local seguro para trocar de Pokémon.',
            'Derrote-o e clique na pena do Staraptor para avançar.',
          ] },
          { k: 'h', t: 'Desafio 3: Shiny Druddigon (entrada a oeste do caminho central)' },
          { k: 'ul', items: [
            'Siga ao norte: cada passo na sala pode invocar um Druddigon; perto da Energized Battery o Shiny Druddigon é invocado e todos devem ser derrotados (ele e os Druddigons perseguem).',
            'Pegue a Energized Battery e use-a no computador para ligá-lo. Uma caixa ao sul explode e permite destruir a parede.',
            'Shiny Arbok: não se move, mas causa muito dano. Espere a animação sobre a cabeça dela sumir antes de passar. Prefira Pokémon à distância para destruir a parede do outro lado.',
            'Depois vêm os Dugtrios (3 armadilhas: o X causa Slow, e os Dugtrios tentam empurrar). Se cair no buraco, vai para o andar de baixo e um Excadrill aparece toda vez que descer; há uma escada ao norte para recomeçar.',
            'O caminho é aleatório. Depois de passar, pegue o Galactic Shield Elixir na Pokébola e clique na escada ao norte.',
          ] },
          { k: 'tip', t: 'Segundo o relato do fórum, o Mega Pidgeot não é opcional: ele é uma das formas de avançar. O Shiny Machamp, sim, é opcional.', from: 'Kisei, fórum 243029, novembro de 2023' },
        ],
      },
      {
        id: 'nordeste',
        title: 'Caminho Nordeste: Zoroark, Kricktune ou Pokémon Steel',
        summary: 'Para chegar ao Zoroark opcional é preciso sacrificar 2 Shadow Fox Tails. Depois enfrente Shiny Kricktune ou o caminho dos Steel (só um fica ativo).',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Nesta área há locker e Galactic Medkit. Troque de Pokémon se o desafio exigir.',
            'Mini-boss opcional: Zoroark (Dark). Ele se clona e é muito forte. Use Bug, Fighting e Fairy.',
          ] },
          { k: 'h', t: 'Shadow Fox Tails' },
          { k: 'ul', items: [
            'A primeira fica perto do locker.',
            'A segunda fica no lado esquerdo: destrua uma parede, passe pela porta e destrua outra parede (há um Galactic Medkit ali). No fim, atravesse a porta e pegue a segunda cauda.',
            'Pise no piso especial para sacrificar os itens (perto do locker). Isso libera o caminho até o Zoroark.',
            'Ao derrotar Zoroark: "Você se sente estranhamente sortudo, embora esteja um pouco assustado". Use as paredes para se proteger.',
          ] },
          { k: 'h', t: 'Desafio A: Shiny Kricktune (Bug)' },
          { k: 'ul', items: [
            'Ande por toda a sala até ele aparecer (o esconderijo é aleatório). Cuidado com os Kricketots que caem: eles tiram vida.',
            'Use Fire, Flying e Rock. Dica: volte pelo caminho e derrote o Kricktune fora da área para evitar os Kricketots.',
            'Depois de derrotá-lo, desça no buraco.',
          ] },
          { k: 'h', t: 'Desafio B: Pokémon Steel' },
          { k: 'ul', items: [
            'Derrote 1 Probopass, 1 Nosepass, 1 Riolu e 2 Lucarios (Fighting e Ground funcionam bem).',
            'Recupere as 5 correntes que ficam espalhadas, vá à sala ao sul do locker e use as correntes nos parafusos para energizar e ativar a ponte. Clique no cristal para terminar.',
          ] },
        ],
      },
      {
        id: 'noroeste',
        title: 'Caminho Noroeste: Galactic Grunt, Shiny Muk e salas de contenção',
        summary: 'Derrote o Galactic Grunt (3 de 8 Pokémon), use o PC que pisca para saber qual sala de contenção está ativa e faça o desafio correspondente.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'p', t: 'Ao clicar no ralo você é teleportado e precisa derrotar o Galactic Grunt para seguir. Ele usa 3 destes Pokémon: Honchkrow, Glameow, Purugly, Toxicroak, Crobat, Beautifly, Dustox, Houndoom ou Bronzong.' },
          { k: 'warn', t: 'Bronzong tem passiva que faz receber dano muito inefetivo de ataques do tipo Terra.' },
          { k: 'ul', items: [
            'Há 2 lockers: um na entrada e outro na sala central, à direita. Guarde um para o Shiny Muk e outro para o desafio seguinte.',
            'Uma escada leva a um Galactic Medkit.',
          ] },
          { k: 'h', t: 'Mini-boss opcional: Shiny Muk (Poison)' },
          { k: 'ul', items: [
            'Empurre a lixeira e clique no ralo. Aqui já dá para pegar o baú invisível com Light (perto de 32942, 24314, 7) sem derrotar o Muk.',
            'Siga ao sul para encontrá-lo. Use Ground e Psychic e proteja-se atrás das paredes ao trocar de Pokémon.',
            'Ao derrotar: "Você se sente estranhamente sortudo, embora esteja um pouco sujo".',
          ] },
          { k: 'h', t: 'Descobrir o desafio' },
          { k: 'p', t: 'Depois de derrotar o Grunt, siga ao norte e clique no PC que está piscando. A mensagem indica quais portas de contenção foram redefinidas:' },
          { k: 'table', head: ['Mensagem do PC', 'Desafio'], rows: [
            ['Contenção Leste-2', 'Shiny Voltorb'],
            ['Contenção Leste-4 e Leste-5', 'Ambipom'],
            ['Contenção Oeste-1 e Oeste-4', 'Glameow e Purugly'],
            ['Contenção Leste-1 e Oeste-5', 'Shiny Ariados'],
          ] },
          { k: 'h', t: 'Shiny Voltorb (Leste-2)' },
          { k: 'ul', items: [
            'Ligue todos os fios na ordem da imagem (os locais marcados são seguros). Se errar, refaça a sequência da linha do começo.',
            'Deixe seu Pokémon na entrada: a porta fica aberta só enquanto você está perto.',
            'Depois entre na sala dos computadores e clique em frente ao item na ordem 4, 5, 6, 7. Acerto mostra "Sistema de energia: ONLINE". Volte ao andar superior, entre na porta central e suba as escadas.',
          ] },
          { k: 'h', t: 'Ambipom (Leste-4 e Leste-5)' },
          { k: 'ul', items: [
            'Troque o time antes de ativar o boss. Destrua a parede para ter um espaço seguro e trocar de Pokémon.',
            'Pegue o isqueiro e queime as caixas marcadas para explodir as paredes (corra para longe).',
            'O caminho tem armadilhas fortes: use Speedster\'s Elixir na primeira, tenha Galactic Medkit pronto e, se possível, Elixir of Life. As armadilhas 2 e 3 têm um local seguro; depois disso não há mais.',
            'Entre no portal no fim do caminho.',
          ] },
          { k: 'h', t: 'Glameow e Purugly (Oeste-1 e Oeste-4)' },
          { k: 'ul', items: [
            'Na sala do meio clique na geladeira para pegar o Fresh Fish (acorda o Glameow).',
            'Na sala Oeste-4 pegue o Teleport Device (teleporta cada Purugly).',
            'Na sala Oeste-1 derrote todos os Glameows e teleporte os Purugly até o portal final.',
          ] },
          { k: 'h', t: 'Shiny Ariados (Leste-1 e Oeste-5)' },
          { k: 'ul', items: [
            'Fale com o Galactic Grunt na sala Leste-1.',
            'Na sala Oeste-5, derrote o Shiny Ariados (use as paredes para trocar) e colete Pickaxe, Cobalt Hammer e Strong Magnet.',
            'Entregue os itens ao Grunt, posicione-se no local indicado e clique na cama. Desça pelo buraco (leve um tank na mochila).',
            'Embaixo há NPCs fortes: pode ignorar e seguir para o portal.',
          ] },
          { k: 'tip', t: 'Se o relato do fórum estiver certo, as salas por onde você cai têm Galactic Grunts por toda parte: corra até o portal do lado direito.', from: 'Xandy, fórum 243029' },
        ],
      },
    ],
  },
  {
    id: 'etapa2',
    title: '4. Andar principal: orbes, picareta e contenção',
    steps: [
      {
        id: 'orbes',
        title: 'Recuperar os 3 orbes dos iniciais de Sinnoh',
        summary: 'Shiny Torterra, Shiny Infernape e Shiny Empoleon guardam um orbe cada. Há um locker permanente no lado direito do mapa e um Galactic Medkit.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'O locker deste andar não tem limite de tempo.',
            'Derrote os iniciais shiny (no Torterra pode não ser necessário). Recomenda-se Cut e Rock Smash.',
          ] },
          { k: 'h', t: 'Shiny Torterra (sudoeste, área de grama)' },
          { k: 'ul', items: [
            'Desça pelo buraco. É preciso Rock Smash e Cut para acessar todas as áreas. Leve Ice, Flying ou Bug.',
            'O orbe fica em um de quatro locais; dois deles têm o Shiny Torterra: norte (sem Torterra, 1 Turtwig armadilha, corte a árvore), sul (sem Torterra, 2 Turtwigs, corte as árvores), leste (1 armadilha de Turtwig, use Cut e Rock Smash; Torterra no fim) e oeste (derrote o Torterra antes de passar pelas 2 armadilhas).',
            'Turtwigs são armadilhas: encostar dá dano. Elixir de velocidade ajuda.',
          ] },
          { k: 'h', t: 'Shiny Infernape (sudeste, área de fogo)' },
          { k: 'ul', items: [
            'Fire e Fighting. Leve Water, Ground, Psychic ou Flying.',
            'Derrote 3 Chimchars e 3 Monfernos primeiro e depois atraia os Shiny Infernape um a um. O orbe só é liberado depois de derrotar todos; ele fica na sala ao lado. Cuidado com as armadilhas de fogo.',
          ] },
          { k: 'h', t: 'Shiny Empoleon (noroeste, área de areia/água)' },
          { k: 'ul', items: [
            'Water e Steel. Leve Electric e Fighting.',
            'Derrote 3 Piplups e 3 Prinplups e atraia cada Shiny Empoleon um de cada vez. O orbe está na sala ao lado, com armadilhas de água.',
          ] },
          { k: 'tip', t: 'Segundo o fórum, é necessário derrotar apenas o boss shiny de cada área. Depois leve os orbes ao cientista na sala ao lado do Infernape.', from: 'Xandy, fórum 243029' },
        ],
      },
      {
        id: 'picareta',
        title: 'Ligar a energia e pegar a picareta (e o Shiny Hypno opcional)',
        summary: 'Ponha os 3 orbes nos pedestais da sala sul, ligue o computador, entre na sala central a oeste e pegue a Picareta, o Medkit e o Elixir embaixo do Voltorb.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Volte à sala ao sul e coloque cada orbe no pedestal da sua cor. Clique no computador da esquerda para ativar a energia.',
            'Um computador da parede é ativado: clique nele para ativar a última sala deste andar. O monitor que piscar indica qual sala de contenção você enfrentará.',
            'Vá à sala central a oeste: pegue a Picareta, um Galactic Medkit e o Galactic Shield Elixir debaixo do Voltorb.',
          ] },
          { k: 'h', t: 'Mini-boss opcional: Shiny Hypno (Psychic)' },
          { k: 'ul', items: [
            'Leve pelo menos 1 Burst, alguns Tanks e um Pokémon com Light. Use Dark, Ghost ou Bug.',
            'Mova a escada da sala anterior até o local indicado, gire até a posição correta e clique para subir.',
            'Fica invulnerável e silenciado por 6 segundos a cada 14 segundos (relato do fórum).',
            'Evite ficar na frente dele. Quando ele medita, não ataca: aproveite para curar ou trocar. Com o campo de poison ativo na meditação, mova-se nele para curar sem perder poção.',
            'Ao derrotar: "Você se sente estranhamente sortudo, embora esteja com um pouco de sono". Há um baú invisível na sala (Light), perto de 33073, 24301, 2.',
          ] },
          { k: 'tip', t: 'Zoroark e Pokémon com protect para ciclar é a dica para o boss.', from: 'Xandy, fórum 243029' },
        ],
      },
      {
        id: 'contencao',
        title: 'Sala de contenção: Pedras, Fadas ou Gelo',
        summary: 'Só uma das três fica ativa (mensagem no chat). Todas terminam em um teleporter ou cristal que usa a Picareta para levar à Base Galáctica.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'h', t: 'Desafio das Pedras (porta de contenção de Pedra)' },
          { k: 'ul', items: [
            'Quebre as pedras com a picareta/Rock Smash e suba na plataforma onde elas estavam. Cada pedra invoca um Pokémon Rock; derrote todos.',
            'A última pedra revela o boss Shiny Rampardos. Todos os Pokémon invocados (incluindo o boss) têm efeitos de status negativos: leve Pokémon com stun.',
            'Dica: dá para quebrar mais de uma pedra por vez.',
            'Depois do Shiny Rampardos, use a picareta no cristal.',
          ] },
          { k: 'h', t: 'Caminho das Fadas (porta de contenção de Fadas)' },
          { k: 'ul', items: [
            'Leve só Pokémon Tank. A entrada fica ao noroeste do mapa.',
            'Proteja-se dos Metronomes da Clefairy (ataques de tipos variados) enquanto descobre a ordem correta das 6 sacolas de pó de fada (a ordem é aleatória).',
            'Acerto: coração. Erro: cara zangada. Depois de acertar as 6, aparece uma interrogação e você usa a picareta nas correntes.',
            'Não é possível sair da sala antes de terminar. Leve Pokémon com Protect.',
          ] },
          { k: 'h', t: 'Caminho de Gelo (porta de contenção de Gelo)' },
          { k: 'ul', items: [
            'A entrada fica a oeste do mapa. Leve apenas Tanks.',
            'Ande pelos SQMs corretos até o cristal. Se pisar errado, você perde uma porcentagem da vida total, volta ao começo e um Snover é invocado por alguns segundos (só ataque básico, mas muito forte). Use habilidades de invulnerabilidade e poções.',
            'Acertando o caminho, use a picareta no gelo.',
          ] },
        ],
      },
    ],
  },
  {
    id: 'base',
    title: '5. Base da Equipe Galáctica',
    steps: [
      {
        id: 'base-portao',
        title: 'Abrir o portão: chave, cartões e energia',
        summary: 'Pegue a Galactic Key atrás da árvore perto do portão, use nas portas do andar, consiga o primeiro Cartão de Acesso e ligue a energia.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Os itens e os Galactic Shield Elixirs ficam espalhados pelos 3 andares. No terceiro andar só 2 locais têm Elixir.',
            'Galactic Key: atrás da árvore indicada, perto do portão. Use nas portas do andar.',
            'Primeiro Cartão de Acesso: na sala ao sul, depois do Glameow. Volte à entrada e use na porta à esquerda.',
            'Ligue a energia do local e vá pelo buraco ao lado das caixas de energia para obter a próxima credencial (Credencial Verde).',
            'Cientista: derrote o Galactic Scientist que usa 4 destes Pokémon: Shiny Weezing, Shiny Magneton, Shiny Muk, Mismagius, Porygon-Z, Magmortar. Ele dropa a Credencial Verde.',
            'Mini-game de energia na sala ao sul, na ordem indicada, e depois na sala do cientista: é preciso estar em frente ao painel para ligar.',
            'Volte, suba a escada e clique no computador indicado na sala dos computadores (também em frente a ele).',
          ] },
          { k: 'tip', t: 'Há um Galactic Shield Elixir no jardim do primeiro andar e outro escondido embaixo de um Voltorb na sala ao sul do andar de cima.', from: 'Xandy, fórum 243029' },
        ],
      },
      {
        id: 'base-credenciais',
        title: 'Conseguir as 4 credenciais (Azul, Cinza, Rosa e Vermelha)',
        summary: 'Cada credencial vem de um cientista ou sala específica em dois dos três andares.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Credencial', 'Como obter', 'Time do cientista'], rows: [
            ['Azul', 'Derrotar o cientista', 'Shiny Magnezone, Porygon-Z, Mega Alakazam, Drapion, Shiny Arbok'],
            ['Cinza', 'Entrar na sala do cientista (porta energizada) e pegar a credencial na mesa do fundo', 'Sem batalha'],
            ['Rosa', 'Derrotar o cientista do segundo andar', 'Magmortar, Mega Gardevoir, Shiny Crobat, Alolan Muk, Mismagius'],
            ['Vermelha', 'Derrotar o cientista do segundo andar', 'Shiny Magneton, Mega Gengar, Shiny Ninetales, Shiny Muk, Shiny Hypno'],
          ] },
          { k: 'h', t: 'Credencial Cinza: Discharged Energy Orb' },
          { k: 'ul', items: [
            'Procure o Discharged Energy Orb na sala ao norte, debaixo de um dos Voltorbs: acorde um por vez.',
            'Os Voltorbs são invulneráveis: a única forma de derrotá-los é esperar o Self Destruction. Posicione seu Pokémon em um local e deixe-o explodir.',
            'O Orb vai sozinho para a mochila. Volte à sala do cientista, clique no computador na parede da entrada e pegue a credencial na mesa do fundo.',
          ] },
          { k: 'ul', items: [
            'Na sala da Credencial Rosa há uma grande mesa usada como local seguro para trocar de Pokémon; na da Vermelha, use a parede.',
            'Com as 4 credenciais, volte à sala do computador e clique nele.',
          ] },
          { k: 'tip', t: 'Segundo o fórum, para ligar o segundo computador são necessários 4 cartões: 3 drops de cientistas e 1 na sala secreta (liberada com o Orb dos Voltorbs).', from: 'Xandy, fórum 243029' },
        ],
      },
      {
        id: 'base-final',
        title: 'Sala final: Voltorbs, lasers, computadores e quebra-cabeça',
        summary: 'Remova os Voltorbs, atravesse os lasers com um Pokémon rápido, ligue os computadores em ordem aleatória e monte o símbolo da Team Galactic.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Remova os Voltorbs (acorde-os e espere o Self Destruction). Há um Galactic Shield Elixir escondido debaixo do Voltorb do canto norte-direito.',
            'Siga até o fim evitando os Glameows. No final há um botão: escolha um Pokémon rápido para controlar e clique no botão para iniciar a corrida.',
            'Evite os lasers (causam dano). Se o Pokémon morrer, escolha o próximo e refaça o percurso ou use um revive.',
            'No final, pise no botão para voltar ao controle do personagem e clique no botão ao lado para abrir a última sala. Dá para voltar à sala dos lasers para pegar um baú.',
          ] },
          { k: 'h', t: 'Sala dos Computadores' },
          { k: 'ul', items: [
            'Clique nos computadores e ligue na ordem correta (aleatória). Uma lâmpada acende quando acerta. Ao ligar todos, a porta do último andar abre.',
            'Ali há muitos Glameows e Puruglys (capturáveis) e dois Galactic Shield Elixirs, cada um valendo 3 elixirs.',
          ] },
          { k: 'h', t: 'Encontrando o Alakazam' },
          { k: 'ul', items: [
            'Mova um banco para chegar ao botão e destrave a porta.',
            'Quebra-cabeça: mova os blocos para formar o símbolo da Team Galactic. Resolvido, clique no computador na parede para liberar a sala do Alakazam.',
            'Siga a escada ao norte para pegar um Galactic Medkit. Arraste a mesa no segundo andar para achar o botão do puzzle (relato do fórum).',
          ] },
        ],
      },
    ],
  },
  {
    id: 'bosses',
    title: '6. Shiny Mega Alakazam e Saturn',
    steps: [
      {
        id: 'alakazam',
        title: 'Derrotar o Shiny Mega Alakazam',
        summary: 'Psychic. Use Dark, Ghost ou Bug. É a parte mais difícil da rift: foque em desviar dos movimentos marcados e use Galactic Shield Elixir para trocar de Pokémon.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Use o locker para ajustar o time. À esquerda dele está o cristal que leva à sala do boss; no centro dessa sala há outro cristal que ativa a luta (ao clicar, a Wishing Star tem a recarga resetada).',
            'Dica: durante a luta você pode fugir alguns segundos do boss para recuperar a vida do Pokémon.',
            'Ao chegar em 20% de vida o Alakazam perde a Mega Evolução e continua extremamente forte. Dá 20 segundos para restaurar a vida (use Wishing Star).',
            'Depois de causar algum dano, aparecem 4 teleporters. Cada um dá 8 segundos de imunidade e envia para outra arena; use para trocar de Pokémon e causar dano. Só vale 1x por teleporter.',
            'A batalha termina quando o Alakazam chega a 4% de vida.',
          ] },
          { k: 'h', t: 'Movimentos e mecânicas' },
          { k: 'table', head: ['Movimento', 'O que faz', 'Como lidar'], rows: [
            ['Psybeam', 'Dano em área frontal', 'Saia da frente'],
            ['Psy Pulse', 'Vários Psy Pulses onde seu Pokémon está', 'Fique andando: não é atingido'],
            ['Psywave', 'Dano frontal e empurrão (Pokémon e jogador)', 'Evite a linha de frente'],
            ['Void Shot', 'Marca o chão onde você está e causa grande dano', 'Mexa-se'],
            ['Future Sight', 'A cada 10% (aprox. 89%, 79%, 74%, 63%, 52%, 41%), teleporta ao centro e a arena diminui; o boss fica imóvel e invulnerável', 'Corra para uma das 4 pontas; com o Pokémon fora da pokébola, o jogador não toma dano. Perto de 40% não há local seguro: use tank com protect'],
            ['Illusion', 'Cria ilusões e fica imune até todas sumirem', 'Derrote as ilusões'],
            ['Rachadura', 'Dano contínuo muito forte no personagem', 'Fique em movimento'],
          ] },
          { k: 'tip', t: 'Fique correndo durante a luta para desviar dos movimentos Target.', from: 'Xandy, fórum 243029' },
          { k: 'tip', t: 'Alolan Persian como tank e Zoroark com device para dano são os Pokémon mais citados para o Alakazam e o Giratina.', from: 'Xandy, abril de 2024' },
        ],
      },
      {
        id: 'saturn',
        title: 'Duelar contra Saturn',
        summary: 'Locker e Medkit disponíveis. Clique na colher flutuante para iniciar a cinemática e o duelo forçado.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Você é movido para uma área com Galactic Medkit e Locker. Ajuste o time e clique na colher no centro do mapa.',
            'Durante a transição da cinemática, você fica imune por 12 segundos.',
            'Time do Saturn: Rhyperior, Shiny Gallade, Toxicroak, Shiny Crobat, Shiny Bronzong e Magmortar.',
            'Rhyperior: passiva faz receber dano neutro de todos os movimentos que seriam super efetivos.',
            'Shiny Bronzong: passiva faz receber dano muito inefetivo de movimentos Fire.',
          ] },
          { k: 'tip', t: 'Deixe o Pokémon em um canto da arena e fique do lado oposto. Sempre que trocar, use um Galactic Shield Elixir. É uma luta tranquila, mas a arena é pequena.', from: 'Wiki, Voidmania Rift - Shiny Mega Alakazam' },
          { k: 'tip', t: 'Depois do Alakazam um jogador viu dois portais: o da esquerda continua a quest até o NPC e o da direita parece voltar para Cerulean NW. Segundo outro jogador, o da direita é isca: uma cena impede de sair e você é obrigado a continuar.', from: 'R E I N H A R D e Nylleth, fórum 249417, fevereiro de 2025' },
        ],
      },
      {
        id: 'fendas',
        title: 'Escolher a fenda: use a Fenda Azul',
        summary: 'Saturn some por um portal. Duas fendas aparecem: a Branca (esquerda) desmorona, e a Azul (direita) interage com a Griseous Orb e leva ao Distortion World.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'table', head: ['Fenda', 'Resultado'], rows: [
            ['Azul (lado direito)', 'A Griseous Orb interage com a fenda e leva ao Distortion World'],
            ['Branca (lado esquerdo)', 'A fenda desmorona antes que você atravesse'],
          ] },
          { k: 'warn', t: 'O fórum (2023) mandava clicar na fenda branca. A wiki diz que a Fenda Azul é a que funciona com a Griseous Orb e que a branca desmorona. Siga a wiki e confirme no jogo.' },
        ],
      },
    ],
  },
  {
    id: 'final',
    title: '7. Distortion World e Giratina',
    steps: [
      {
        id: 'distortion',
        title: 'Cruzar o Distortion World',
        summary: 'Seus comandos ficam invertidos até a sala do Giratina. O caminho é aleatório a cada entrada; as rotas são mostradas em imagens na wiki e no fórum.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'ul', items: [
            'Você cai na sala inicial. Ao tentar ir para a direita, o personagem vai para a esquerda (e assim por diante) até chegar à sala do Giratina.',
            'Se sair da borda dos pilares, volta ao início e perde uma pequena porcentagem de vida.',
            'O objetivo é achar a sequência correta dos portais até o saguão do Giratina, onde há um Giratina Locker. Ao norte do locker, o caminho leva à arena.',
            'Existem 5 caminhos conhecidos. Depois de pular o primeiro teleporter você descobre qual é o seu. A wiki mostra para cada um o "caminho direto" (5 a 9 passos) e, em quase todos, o caminho "todos os baús" (11 a 16 passos).',
          ] },
          { k: 'table', head: ['Caminho', 'Passos (direto)', 'Passos (todos os baús)'], rows: [
            ['1', '9', '15'], ['2', '5', 'não informado'], ['3', '8', '16'], ['4', '9', '11'], ['5', '6', '16'],
          ] },
          { k: 'p', t: 'As setas de cada passo estão em imagens. Consulte a wiki (Voidmania Rift - Distortion World) ou o tópico 242716 do fórum com uma segunda tela aberta; o tempo no fim da rift é curto.' },
          { k: 'tip', t: 'O pouco tempo no final desse rift pode ser desesperador: estude os caminhos antes de entrar.', from: 'Mass Roon, fórum 242716, novembro de 2023' },
        ],
      },
      {
        id: 'giratina',
        title: 'Enfrentar o Giratina',
        summary: 'Basta bater até ele chegar a cerca de 89% de vida e sobreviver aos movimentos dele. Seus movimentos voltam ao normal. Depois uma cinemática encerra a rift.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'p', t: 'Giratina aparece por uma fenda. Ao chegar perto de 89% da vida você é resgatado pelo Yamask do Professor Styx e, em seguida, pela Nyx com sua Mega Gardevoir. A fenda explode e você sai da cinemática.' },
          { k: 'table', head: ['Movimento', 'Efeito', 'Como lidar'], rows: [
            ['Shadow Ball', 'Esfera de energia em área frontal', 'Saia da frente'],
            ['Dragon Claw', 'Dano de curta distância', 'Mantenha distância'],
            ['Aura Sphere', 'Marca uma grande área; após 3 s causa dano contínuo (Pokémon e jogador)', 'Saia da área marcada'],
            ['Shadow Sneak', 'Invisível, avança em área frontal; atinge só o Pokémon; dura 2 turnos', 'Desvie'],
            ['Shadow Claw', 'Teleporta a um canto e marca área à frente; derrota instantaneamente quem for atingido (dá HS)', 'Fique fora da área'],
            ['Dragon Breath', 'Dano em área frontal', 'Saia da frente'],
            ['Hex', 'Fica invulnerável por 5 s e causa dano em toda a arena (dá HS)', 'Procure um SQM seguro'],
            ['Draco Meteor', 'Voa e fica invulnerável por 30 s com chuva de meteoros', 'Use poções e carregue o tempo dos movimentos'],
            ['Shadow Force', 'Some em um portal e reaparece com dano em grande área; derrota instantaneamente (dá HS)', 'Saia da área'],
          ] },
        ],
      },
    ],
  },
  {
    id: 'pos-quest',
    title: '8. Recompensas e pós-quest',
    steps: [
      {
        id: 'recompensas',
        title: 'Recompensas da rift',
        summary: 'Primeira conclusão: 75kk EXP e 1,1kk NW EXP, mais a caixa da Nyx. Cada conclusão dá 15kk EXP, 100k NW EXP e itens da lista.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'h', t: 'Toda conclusão' },
          { k: 'ul', items: [
            '15.000.000 de EXP e 100.000 de EXP NW.',
            'Possíveis itens: Book: Rifts - Voidmania (Vol. 1 e 2), Void Wallpaper, Void Carpet, Sinnoh Stone, Technological Crystals (Tier 8), Star Dusts, Galactic Team Backpack, Corrupted Griseous Core, Giratina TV Cam, Mega Alakazam Backpack, Shiny Mega Alakazam Backpack, Giratina Legendary Toy, Giratina Origin Form Legendary Toy, Giratina Legendary Locker e Giratina Legendary Statue (e a colorida).',
            'Derrotar mini-bosses (Shiny Machamp, Zoroark, Shiny Muk ou Shiny Hypno) dá chance de dropar esses itens; dois mini-bosses aumentam as chances.',
            'Corrupted Griseous Core: permite entrar na Turnback Cave.',
          ] },
          { k: 'h', t: 'Recompensa extra (só na primeira vez)' },
          { k: 'ul', items: [
            'Fale com Nyx, ao lado do portal da Voidmania: 60.000.000 de EXP, 1.000.000 de EXP NW e a Team Galactic Suitcase.',
            'A Team Galactic Suitcase (jogadores a chamam de Voidmania box) contém Boost +80, Held T8 e o TM do seu clã, segundo o fórum. Em 2023 os jogadores já a associavam ao TM Burst; confira o conteúdo no jogo.',
            'Total na primeira conclusão: 75kk de EXP e 1,1kk de EXP NW (15kk + 60kk e 100k + 1kk).',
          ] },
          { k: 'tip', t: 'Jogadores venderam a caixa depois de concluir a rift, depois de já terem comprado o TM Burst.', from: 'Lujiviton e Water Storm, fóruns 245234 e 242796' },
        ],
      },
      {
        id: 'baus',
        title: 'Baús invisíveis (use Light)',
        summary: 'Cada baú dá 3x Technological T8 e 20 Stardust (relato do fórum). Marque as coordenadas no minimapa antes de entrar.',
        sources: ['wiki', 'forum'],
        spoiler: [
          { k: 'p', t: 'As coordenadas do fórum são aproximadas. Para o Distortion World foram usadas as da wiki, que praticamente coincidem com as do fórum.' },
          { k: 'table', head: ['Baú', 'Local', 'Coordenadas'], rows: [
            ['1', 'Início da rift', '32960, 24279, 5'],
            ['2', 'Shiny Muk', '32942, 24314, 7'],
            ['3', 'Shiny Hypno', '33073, 24301, 2'],
            ['4', 'Shiny Machamp', '32985, 24243, 4'],
            ['5', 'Base da Team Galactic', '33186, 24270, 4'],
            ['6', 'Distortion World', '33488, 24238, 3'],
            ['7', 'Distortion World', '33461, 24262, 3'],
            ['8', 'Distortion World', '33422, 24294, 3'],
            ['9', 'Distortion World', '33493, 24310, 3'],
            ['10', 'Distortion World', '33391, 24315, 3'],
          ] },
          { k: 'warn', t: 'O fórum numera os baús como "n/??": podem existir baús não catalogados. A wiki cita ainda um baú na sala dos lasers da Base Galáctica.' },
        ],
      },
      {
        id: 'turnback',
        title: 'Turnback Cave (semanal)',
        summary: 'A Corrupted Griseous Core dá acesso a uma dungeon semanal no Distortion World com Pokémon raros.',
        sources: ['wiki'],
        spoiler: [
          { k: 'ul', items: [
            'Use a Corrupted Griseous Core em uma Zona de Proteção ou dentro de casa. Você vai ao Distortion World, ao sul do ponto de chegada fica a entrada da dungeon e ao norte o portal de saída.',
            'Acesso reseta toda segunda-feira às 7h40 BRT. Tempo limite de 30 minutos. Morrer perde EXP e bless; deslogar remove você da dungeon.',
            'Pokémon exclusivos: Turtwig, Grotle, Chimchar, Monferno, Piplup, Prinplup, Shinx e Luxio. Também há Pokémon Tier 1C e 1B (não há 1A nem 1H).',
            'Recompensas: Nightmare Ore (1 a 3), Nightmare Unusual Ore (1, raro), Pedras de Evolução (variável) e Star Piece aleatória (lendário). 1.500.000 de EXP e 6.000 de EXP NW.',
          ] },
        ],
      },
    ],
  },
  {
    id: 'comunidade',
    title: '9. Estado atual e opiniões da comunidade',
    steps: [
      {
        id: 'situacao',
        title: 'O que os jogadores dizem em 2026',
        summary: 'A quest continua considerada muito cara e difícil de organizar: poucas rifts míticas no Market, itens de giants raros e dificuldade em achar grupo.',
        sources: ['forum'],
        spoiler: [
          { k: 'ul', items: [
            'Rifts míticas raras e caras depois do nerf das rifts: The Game já chegou a custar 15kk em alguns servidores e Dragon Sky e The Game quase não aparecem à venda (relatos de 2026).',
            'Pedidos recorrentes: reduzir a quantidade de itens do craft de Hammer, Capsule e Bomb, reduzir de 10 para 4 a garantia dos ores, aumentar a chance dos bosses de Windy Peak e não perder a rift ao morrer.',
            'Muitos jogadores fazem a quest em dupla ou trio fixo e cobram a parte de outros membros "abaixo do Market" para completar as rifts de 3 e 4 jogadores.',
            'A recompensa de TM Burst costuma ser defendida como o motivo de a quest ser tão cara. Em 2024 e 2026, críticas dizem que a reentrada não compensa.',
          ] },
          { k: 'tip', t: 'Hoje tem mais profissão liberada e semanal de arqueologia que dá relíquias para NW Finders, que viram rifts. Mas as rifts vêm por RNG e podem não incluir as de catch ou de giants.', from: 'Hellblazer, fórum 258850, 2026' },
          { k: 'warn', t: 'Os números de rifts e preços do fórum variam por servidor e mudam rápido. Confira o Market do seu servidor antes de planejar.' },
        ],
      },
    ],
  },
];
