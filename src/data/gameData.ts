import { RoomDefinition, PreservationPlanDomain } from '../types';

export const GAME_ROOMS: RoomDefinition[] = [
  {
    id: 'sala-fotografias',
    title: 'Sala das Fotografias',
    subtitle: 'Preservação de Memórias Visuais e Direitos de Imagem',
    iconName: 'Camera',
    themeDescription: 'Fotografias congelam instantes do tempo, rostos e celebrações comunitárias. Mas sem identificação, proteção contra a luz ou respeito às pessoas retratadas, o sentido dessa memória pode ser apagado.',
    roomGoal: 'Resgatar a identificação, proteger contra a luz e a umidade, garantir segurança digital e zelar pela ética e consentimento nas imagens.',
    learningGoal: 'Compreender a fotografia como fonte histórica, a necessidade de metadados, a proteção física do papel fotográfico e o respeito ao direito de imagem.',
    roomBadge: {
      id: 'badge-foto',
      title: 'Guardião do Olhar Histórico',
      description: 'Dominou os métodos de conservação preventiva, catalogação e ética de imagens fotográficas.'
    },
    challenges: [
      {
        id: 'foto-1',
        roomId: 'sala-fotografias',
        roomTitle: 'Sala das Fotografias',
        title: 'A Fotografia Sem Rosto e Sem Data',
        itemType: 'foto',
        metadata: {
          catalogCode: 'FOT-1954-001',
          title: 'Retrato de Grupo no Mutirão do Bairro',
          sourceType: 'Fotografia em preto e branco (papel emulsionado)',
          estimatedDate: 'Aproximadamente 1954 (estimativa inicial)',
          location: 'Comunidade da Vila Esperança',
          originalCollectorOrCreator: 'Doador anônimo na caixa de sapatos',
          materialMedium: 'Papel fotográfico prateado com desgaste nas bordas',
          communityContext: 'Fotografia mostra dezenas de moradores construindo coletivamente a primeira ponte de madeira do bairro.',
          audioDescription: 'Fotografia horizontal em tons sépia e preto e branco. Cerca de quinze pessoas de diferentes idades seguram ferramentas e vigas de madeira ao lado de um riacho. Ao fundo, casas simples de madeira e vegetação. A imagem está sem legendas ou anotações no verso.',
          preservationWarning: 'Documento sem registro de autoria, nomes das pessoas retratadas ou ano exato.'
        },
        scenario: 'Você encontrou uma fotografia marcante de um mutirão comunitário dentro de uma caixa antiga. No verso não há nenhuma anotação. Ninguém sabe os nomes das pessoas, o ano exato ou quem registrou aquele instante.',
        scenarioDetailed: 'Sem identificação, a imagem corre o risco de virar apenas um objeto decorativo sem valor histórico compreendido. O que o Centro de Memória deve fazer para recuperar o significado dessa fonte histórica?',
        pedagogicalQuestion: 'Qual é o procedimento correto para identificar e contextualizar esta fotografia?',
        hint: 'Guardar um documento sem registrar seu contexto não é preservar. A memória oral dos moradores mais antigos e as pesquisas locais são fundamentais.',
        hintExample: 'Exemplo: Fazer rodas de conversa com anciãos da comunidade para reconhecer os rostos e eventos registrados.',
        options: [
          {
            id: 'f1-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Organizar uma roda de memória com moradores antigos para identificar as pessoas, estimar a data e o local, registrando tudo em uma ficha catalográfica.',
            isCorrect: true,
            feedback: 'Excelente! A história oral e a participação comunitária são chaves para transformar uma imagem esquecida em uma fonte histórica viva e contextualizada.',
            pedagogicalConcept: 'Metadados e História Oral: Fotografias necessitam de identificação (quem, quando, onde, por quê) para cumprir seu papel histórico.'
          },
          {
            id: 'f1-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Inventar uma data aproximada bonita no verso com caneta esferográfica para deixar o arquivo preenchido rapidamente.',
            isCorrect: false,
            feedback: 'Atenção: Escrever no verso com caneta comum danifica quimicamente o papel da foto e criar informações falsas compromete a verdade histórica.',
            pedagogicalConcept: 'Autenticidade: Nunca se deve adulterar ou inventar dados sobre fontes históricas.'
          },
          {
            id: 'f1-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Apenas guardar a fotografia em um envelope fechado no fundo do armário sem pesquisar nada, pois só a imagem basta.',
            isCorrect: false,
            feedback: 'Guardar o papel físico é importante, mas sem contexto, as futuras gerações não saberão quem foram aquelas pessoas e o que construíram.',
            pedagogicalConcept: 'Preservação Ativa: Preservar exige documentar o significado social do documento.'
          }
        ],
        learningSummary: 'Fotografias ganham força histórica quando acompanhadas de metadados: autoria, nomes, data, local e a história social do momento.',
        badgeEarned: 'Selo de Identificação Visual',
        badgeDescription: 'Identificou a importância da história oral e dos metadados na catalogação fotográfica.'
      },
      {
        id: 'foto-2',
        roomId: 'sala-fotografias',
        roomTitle: 'Sala das Fotografias',
        title: 'A Ameaça da Luz e da Umidade',
        itemType: 'foto',
        metadata: {
          catalogCode: 'FOT-1938-042',
          title: 'Retrato dos Fundadores da Associação Beneficente',
          sourceType: 'Fotografia em papel albuminado original',
          estimatedDate: '1938',
          location: 'Sede da Associação',
          originalCollectorOrCreator: 'Família Souza',
          materialMedium: 'Papel fotográfico colado em cartão de época',
          communityContext: 'Retrato solene de mulheres e homens negros que criaram o primeiro clube recreativo e beneficente da região.',
          audioDescription: 'Fotografia de época emoldurada em vidro simples. Os rostos estão começando a esmaecer (desbotar) devido à incidência de luz solar direta. Há pequenas manchas escuras de fungos no canto inferior direito causadas por umidade da parede.',
          preservationWarning: 'Exposição solar constante e umidade estão destruindo a emulsão química do papel original.'
        },
        scenario: 'A foto original dos fundadores do clube está pendurada há décadas em uma parede que pega sol pela manhã e sofre com umidade. A imagem está desbotando e com manchas de fungo.',
        scenarioDetailed: 'Os diretores do clube querem que a imagem continue visível para todos os visitantes, mas manter o original exposto dessa forma destruirá a foto em poucos anos.',
        pedagogicalQuestion: 'Como garantir que a imagem continue em exibição pública sem destruir a peça histórica original?',
        hint: 'A luz solar (raios ultravioleta) e a umidade degradam irreversivelmente a química das fotos antigas. A digitalização permite criar réplicas de exibição.',
        hintExample: 'Exemplo: Fazer uma reprodução digital fiel para o quadro da parede e acondicionar o original em envelope especial de conservação.',
        options: [
          {
            id: 'f2-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Higienizar com cautela, digitalizar em altíssima resolução, expor uma cópia fac-símile (réplica) na parede e guardar o original protegido em envelope livre de ácido em local seco e escuro.',
            isCorrect: true,
            feedback: 'Perfeito! É a melhor prática de museus e arquivos: expor a cópia digitalizada de qualidade e manter a matriz original preservada contra a luz, umidade e calor.',
            pedagogicalConcept: 'Conservação Preventiva e Fac-símile: Proteger os suportes sensíveis sem impedir o acesso do público.'
          },
          {
            id: 'f2-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Passar verniz doméstico ou colar fita adesiva transparente sobre a foto para criar uma camada protetora contra o sol.',
            isCorrect: false,
            feedback: 'Cuidado! Vernizes e fitas plásticas soltam ácidos e solventes que destroem quimicamente a fotografia para sempre.',
            pedagogicalConcept: 'Não Danificar o Original: Nunca aplicar produtos químicos caseiros em materiais de acervo.'
          },
          {
            id: 'f2-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Lavar a foto com água e sabão na pia para tirar as manchas de mofo e recolocá-la no mesmo lugar.',
            isCorrect: false,
            feedback: 'Água corrente e sabão amolecem a gelatina e destroem a imagem fotográfica. O mofo deve ser tratado por conservadores com trinchas macias.',
            pedagogicalConcept: 'Controle Ambiental: O combate ao fungo se faz com controle de umidade e higiene especializada.'
          }
        ],
        learningSummary: 'A luz e a umidade são grandes inimigas do papel fotográfico. Para expor sem destruir, use réplicas e proteja os originais em embalagens neutras.',
        badgeEarned: 'Guardião da Conservação Preventiva',
        badgeDescription: 'Protegeu materiais históricos contra fatores ambientais de degradação.'
      },
      {
        id: 'foto-3',
        roomId: 'sala-fotografias',
        roomTitle: 'Sala das Fotografias',
        title: 'O Acervo Preso no Celular Antigo',
        itemType: 'digital',
        metadata: {
          catalogCode: 'DIG-2016-088',
          title: 'Arquivo Digital dos Festivais de Dança e Resistência',
          sourceType: 'Fotografias digitais nativas (JPG/RAW)',
          estimatedDate: '2015 a 2020',
          location: 'Centro Cultural Comunitário',
          originalCollectorOrCreator: 'Coletivo Jovem de Comunicação Popular',
          materialMedium: 'Memória flash interna de smartphone antigo com bateria estufada',
          communityContext: 'Mais de 2.000 fotos de oficinas de hip-hop, ciranda, saraus de poesia e manifestações culturais da juventude.',
          audioDescription: 'Ícone de um smartphone antigo com a tela trincada e aviso de bateria fraca. Dentro dele estão milhares de arquivos fotográficos digitais sem qualquer cópia externa ou backup.',
          preservationWarning: 'Risco iminente de perda total se o aparelho pifar ou a memória corromper.'
        },
        scenario: 'O coletivo de jovens registrou anos de atividades comunitárias, mas todas as fotos estão salvas exclusivamente na memória de um único celular antigo que está começando a travar.',
        scenarioDetailed: 'Muitas pessoas acreditam que “estando no celular, está guardado para sempre”. No entanto, a fragilidade dos dispositivos eletrônicos é uma das maiores causas de perda da memória contemporânea.',
        pedagogicalQuestion: 'Qual política de preservação digital deve ser aplicada para salvar esse acervo fotográfico?',
        hint: 'Preservação digital exige redundância: ter cópias em mais de um lugar e em formatos padronizados (Regra do Backup 3-2-1).',
        hintExample: 'Exemplo: Salvar 3 cópias, em 2 tipos de mídias diferentes (HD externo e nuvem segura), com 1 cópia fora do local.',
        options: [
          {
            id: 'f3-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Transferir imediatamente as imagens, organizando pastas por ano/evento, gerar metadados descritivos e salvar cópias em HD externo do centro e em armazenamento em nuvem seguro (estratégia de redundância).',
            isCorrect: true,
            feedback: 'Sensacional! Arquivos digitais só sobrevivem com organização e cópias de segurança multiplicadas. A memória contemporânea precisa de cuidados contínuos.',
            pedagogicalConcept: 'Preservação Digital e Redundância: Evitar ponto único de falha mantendo múltiplos backups atualizados.'
          },
          {
            id: 'f3-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Deixar as fotos no celular até ele parar de funcionar de vez, pois memórias digitais nunca se perdem.',
            isCorrect: false,
            feedback: 'Infelizmente aparelhos quebram, memórias corrompem e baterias estragam. Esperar o aparelho pifar é certeza de perda histórica.',
            pedagogicalConcept: 'Fragilidade Digital: O meio digital é efêmero e exige manutenção proativa.'
          },
          {
            id: 'f3-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Postar apenas 3 fotos no feed de uma rede social e deletar o restante para liberar espaço no aparelho.',
            isCorrect: false,
            feedback: 'Redes sociais comprimem e diminuem a qualidade das imagens, além de poderem apagar contas ou sair do ar. Elas não são arquivos definitivos.',
            pedagogicalConcept: 'Redes Sociais Não São Arquivos: O acervo comunitário deve ser mantido de forma autônoma e em alta resolução.'
          }
        ],
        learningSummary: 'Arquivos digitais são frágeis e voláteis. Devem ser organizados com metadados e protegidos por cópias de segurança em suportes variados.',
        badgeEarned: 'Escudo da Memória Digital',
        badgeDescription: 'Salvou acervos digitais contemporâneos através da estratégia de cópias múltiplas.'
      },
      {
        id: 'foto-4',
        roomId: 'sala-fotografias',
        roomTitle: 'Sala das Fotografias',
        title: 'Ética, Privacidade e Direito de Imagem',
        itemType: 'foto',
        metadata: {
          catalogCode: 'FOT-1982-019',
          title: 'Celebração Tradicional de Terreiro e Rezadeiras',
          sourceType: 'Fotografia colorida analógica',
          estimatedDate: '1982',
          location: 'Terreiro Ilê Axé da Mata / Casa das Rezadeiras',
          originalCollectorOrCreator: 'Pesquisador visitante dos anos 80',
          materialMedium: 'Cromo fotográfico / Slide 35mm',
          communityContext: 'Registro íntimo de rituais de cura e rezas tradicionais da comunidade quilombola local.',
          audioDescription: 'Fotografia que retrata uma cerimônia sagrada tradicional em espaço fechado. Pessoas rezando com vestimentas rituais e ervas. A imagem foi deixada no centro sem termo de consentimento dos líderes religiosos.',
          preservationWarning: 'Documento contendo práticas sagradas e rostos de famílias que não autorizaram divulgação irrestrita na internet.'
        },
        scenario: 'Chegou ao centro de memória uma foto rara de rituais tradicionais de cura e religiosidade de matriz africana. Um colaborador quer publicar a foto na internet imediatamente para atrair curtidas.',
        scenarioDetailed: 'Preservar memórias de grupos historicamente sub-representados exige respeito à sacralidade, à privacidade e à vontade das próprias comunidades detentoras daquele patrimônio.',
        pedagogicalQuestion: 'Como o Centro de Memória deve agir eticamente em relação a esse documento?',
        hint: 'A ética em arquivos comunitários coloca as pessoas e seus direitos acima de qualquer espetacularização.',
        hintExample: 'Exemplo: Procurar os líderes e famílias para dialogar sobre a guarda, acesso restrito ou público e consentimento informado.',
        options: [
          {
            id: 'f4-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Consultar os líderes da comunidade e famílias representadas, solicitando autorização e definindo juntos se o acesso deve ser público, educativo ou restrito à comunidade.',
            isCorrect: true,
            feedback: 'Brilhante! A preservação responsável respeita a autonomia e os direitos humanos dos grupos representados. Memória se constrói COM a comunidade, não SOBRE ela.',
            pedagogicalConcept: 'Ética Arquivística e Consentimento: O respeito à dignidade humana, crenças e privacidade é pilar fundamental do patrimônio.'
          },
          {
            id: 'f4-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Publicar a imagem em todas as redes abertas sem falar com ninguém, pois qualquer foto do passado vira domínio público irrestrito.',
            isCorrect: false,
            feedback: 'Isso viola o direito de imagem, desrespeita tradições sagradas e pode expor as pessoas a preconceito e intolerância.',
            pedagogicalConcept: 'Direito à Privacidade: O acesso público a certos registros requer consentimento informado das partes.'
          },
          {
            id: 'f4-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Rasgar e queimar a fotografia para que ninguém nunca mais a veja.',
            isCorrect: false,
            feedback: 'Destruir documentos é apagar a história. A solução é a guarda ética e o diálogo respeitoso com os detentores da memória.',
            pedagogicalConcept: 'Preservação Ética: Não se destrói a fonte; gerencia-se seu acesso com respeito.'
          }
        ],
        learningSummary: 'Preservar a memória exige compromisso ético: ouvir os sujeitos históricos, respeitar a privacidade e obter consentimento comunitário.',
        badgeEarned: 'Emblema da Ética Comunitária',
        badgeDescription: 'Garantizou que a dignidade humana e o respeito cultural orientem o acesso aos acervos.'
      }
    ]
  },
  {
    id: 'sala-documentos',
    title: 'Sala dos Documentos Escritos',
    subtitle: 'Cartas, Diários, Atas e Jornais Comunitários',
    iconName: 'FileText',
    themeDescription: 'Documentos escritos guardam as palavras, pensamentos, acordos e lutas cotidianas do passado. O papel sofre com a acidez, insetos, fitas adesivas e a falta de transcrição.',
    roomGoal: 'Impedir intervenções danosas (como durex e plastificação), combater pragas e umidade, produzir transcrições paleográficas acessíveis e resgatar o contexto de origem.',
    learningGoal: 'Reconhecer diferentes tipos de documentos textuais como fontes históricas, compreender o perigo de adesivos comerciais e a importância da transcrição acessível.',
    roomBadge: {
      id: 'badge-doc',
      title: 'Mestre dos Manuscritos',
      description: 'Preservou registros textuais com técnicas arquivísticas desacidificadas e transcrição acessível.'
    },
    challenges: [
      {
        id: 'doc-1',
        roomId: 'sala-documentos',
        roomTitle: 'Sala dos Documentos Escritos',
        title: 'A Carta Rasgada e a Fita Adesiva',
        itemType: 'documento',
        metadata: {
          catalogCode: 'DOC-1932-007',
          title: 'Carta de Amor e Notícias da Migração Nordestina',
          sourceType: 'Manuscrito em tinta ferrogálica sobre papel de fibra vegetal',
          estimatedDate: '1932',
          location: 'Vinda do Ceará para a Vila Operária',
          originalCollectorOrCreator: 'Família do ferroviário Severino',
          materialMedium: 'Papel fino amarelado com rasgo central',
          communityContext: 'Carta emocionante que relata as dificuldades e a esperança de quem migrou para construir a ferrovia local.',
          audioDescription: 'Folha de papel envelhecida com caligrafia caprichada em tinta escura. O papel está rasgado ao meio. Alguém tentou consertar no passado colando um pedaço de fita adesiva amarelada e grudenta que está deixando uma mancha escura e pegajosa.',
          preservationWarning: 'Fitas adesivas comuns (durex) contêm cola ácida que mancha e quebra as fibras do papel com o passar do tempo.'
        },
        scenario: 'Uma carta histórica essencial de 1932 sobre a migração de trabalhadores ferroviários rasgou. Uma pessoa desavisada sugeriu colar com fita adesiva comum ou passar fita crepe para juntar as partes.',
        scenarioDetailed: 'A cola das fitas adesivas comerciais amarela, resseca e libera substâncias ácidas que devoram as fibras do papel histórico, tornando o estrago permanente e irreversível.',
        pedagogicalQuestion: 'Como proceder corretamente com documentos em papel rasgados ou fragilizados?',
        hint: 'Materiais colantes comerciais nunca devem ser colados em papéis de acervo histórico. A conservação usa envelopes inertes ou papel de arroz especial.',
        hintExample: 'Exemplo: Acondicionar as partes juntas dentro de uma capa protetora de polietileno/papel neutro sem colar nada com fita comum.',
        options: [
          {
            id: 'd1-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Não usar fitas adesivas comuns nem plastificação; manter as partes alinhadas dentro de um envelope ou jaqueta de material inerte (livre de ácido) e encaminhar para restauro especializado com papel japonês e cola reversível.',
            isCorrect: true,
            feedback: 'Exatamente! Adesivos comuns e plastificação são vilões dos documentos. Acondicionar em suportes neutros preserva a integridade física e o conteúdo.',
            pedagogicalConcept: 'Reversibilidade e Inércia Química: Em conservação, intervenções devem ser reversíveis e sem adesivos agressivos.'
          },
          {
            id: 'd1-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Passar fita crepe grossa na frente e no verso da carta e depois passar ferro quente por cima para fixar bem.',
            isCorrect: false,
            feedback: 'Isso destruiria a carta em poucas semanas! O calor e a cola ácida aceleram a queima e a desintegração do papel.',
            pedagogicalConcept: 'Danos Irreversíveis: O calor e a fita adesiva queimam as fibras do papel.'
          },
          {
            id: 'd1-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Plastificar o documento na máquina de plastificação da papelaria para ele ficar duro como um crachá.',
            isCorrect: false,
            feedback: 'A plastificação aprisiona a umidade, derrete plástico sobre o papel e impede futuras restaurações ou leituras detalhadas.',
            pedagogicalConcept: 'Proibição da Plastificação: Documentos históricos nunca devem ser plastificados a quente.'
          }
        ],
        learningSummary: 'Nunca use fita adesiva comum ou plastificação em documentos antigos. Proteja as folhas em envelopes neutros e recorra a técnicas reversíveis.',
        badgeEarned: 'Guardião da Papelaria Histórica',
        badgeDescription: 'Evitou o uso de adesivos nocivos e defendeu a conservação reversível do papel.'
      },
      {
        id: 'doc-2',
        roomId: 'sala-documentos',
        roomTitle: 'Sala dos Documentos Escritos',
        title: 'O Jornal Comunitário no Porão Úmido',
        itemType: 'documento',
        metadata: {
          catalogCode: 'DOC-1978-015',
          title: 'Coleção do Jornal "A Voz do Bairro" (1978-1985)',
          sourceType: 'Jornal impresso em papel de imprensa (papel jornal ácido)',
          estimatedDate: '1978 a 1985',
          location: 'Porão da antiga sede do sindicato',
          originalCollectorOrCreator: 'Comitê de Moradores e Trabalhadores',
          materialMedium: 'Papel jornal dobrado em pilhas com poeira e traças',
          communityContext: 'Jornais artesanais mimeografados e impressos que noticiavam a luta por água encanada, asfalto e escolas públicas.',
          audioDescription: 'Pilha alta de jornais de época com páginas amareladas e quebradiças. Há teias de aranha e pequenos furos de traças no papel. O ambiente ao redor é escuro, com chão de terra batida e umidade visível.',
          preservationWarning: 'Papel jornal é naturalmente muito ácido e em ambiente úmido se desfaz com facilidade sob ataque de fungos e insetos.'
        },
        scenario: 'A coleção única de jornais independentes que registrou as conquistas do bairro está empilhada diretamente no chão de um porão úmido e empoeirado, sofrendo com insetos bibliófagos (traças).',
        scenarioDetailed: 'O papel jornal é frágil e barato. Em contato com umidade e pragas, ele se torna escuro, esfarela e perde partes cruciais dos textos de imprensa operária.',
        pedagogicalQuestion: 'Qual é o plano de salvamento e acondicionamento para esse acervo jornalístico?',
        hint: 'Acondicionamento correto exige limpeza suave a seco, desumidificação do ambiente e caixas de arquivo desacidificadas longe do chão.',
        hintExample: 'Exemplo: Higienizar folha a folha com pincel macio e guardar na horizontal em caixas polionda ou papel alcalino sobre prateleiras.',
        options: [
          {
            id: 'd2-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Retirar do chão do porão, higienizar a seco com trincha macia, acondicionar em caixas de arquivo neutras na horizontal, em sala ventilada com controle de umidade, e planejar sua digitalização.',
            isCorrect: true,
            feedback: 'Perfeito! Tirar do chão, higienizar sem água e colocar em caixas de conservação em local seco interrompe o ciclo de destruição das traças e do mofo.',
            pedagogicalConcept: 'Controle de Pragas e Acondicionamento: Acervos em papel devem ficar a pelo menos 15cm do chão e longe de umidade.'
          },
          {
            id: 'd2-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Jogar inseticida líquido em spray diretamente nas folhas dos jornais para matar as traças instantaneamente.',
            isCorrect: false,
            feedback: 'Inseticidas químicos em spray mancham o papel, liberam toxinas e aceleram a decomposição das tintas históricas.',
            pedagogicalConcept: 'Não Usar Sprays Químicos: O controle de pragas em acervos é feito com higiene ambiental e controle de umidade.'
          },
          {
            id: 'd2-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Jogar fora os jornais originais que estiverem amarelados e ficar apenas com lembranças orais.',
            isCorrect: false,
            feedback: 'O jornal comunitário é uma fonte primária insubstituível. Mesmo amarelado, ele pode ser salvo e digitalizado.',
            pedagogicalConcept: 'Valor das Fontes Primárias: Documentos impressos não oficiais guardam vozes que a imprensa tradicional ignorou.'
          }
        ],
        learningSummary: 'Papéis de jornal exigem higienização a seco, caixas neutras e ambiente arejado longe do solo para resistir à acidez e aos insetos.',
        badgeEarned: 'Defensor da Imprensa Popular',
        badgeDescription: 'Salvou jornais comunitários contra o mofo, traças e acondicionamento precário.'
      },
      {
        id: 'doc-3',
        roomId: 'sala-documentos',
        roomTitle: 'Sala dos Documentos Escritos',
        title: 'O Diário Escolar e a Transcrição Acessível',
        itemType: 'documento',
        metadata: {
          catalogCode: 'DOC-1945-021',
          title: 'Diário de Classe e Memórias da Primeira Professora',
          sourceType: 'Caderno encadernado à mão com tinta de caneta-tinteiro',
          estimatedDate: '1945',
          location: 'Escola Municipal Rural das Palmeiras',
          originalCollectorOrCreator: 'Professora Maria Antônia da Silva',
          materialMedium: 'Caderno com capa de percalina e folhas pautadas com caligrafia cursiva inclinada',
          communityContext: 'Narra os desafios pedagógicos, a chegada dos primeiros livros e a alfabetização de filhos de lavradores.',
          audioDescription: 'Caderno aberto com capa de tecido marrom desgastada. As páginas exibem uma caligrafia cursiva rebuscada de época, com abreviações do século XX e tinta azul ligeiramente desbotada.',
          transcription: '“15 de Março de 1945 — Hoje inauguramos a sala de aula de pau-a-pique. Doze crianças vieram a pé, muitas sem calçados, mas com olhos brilhantes de vontade de aprender as primeiras letras...”',
          preservationWarning: 'A caligrafia antiga e o formato físico impedem que pessoas com deficiência visual ou dificuldades de leitura acessem o conteúdo.'
        },
        scenario: 'O diário da pioneira da educação comunitária contém relatos fundamentais sobre a fundação da escola. No entanto, a caligrafia cursiva de 1945 é difícil de ler para estudantes de hoje e inacessível para pessoas cegas.',
        scenarioDetailed: 'Preservar um documento não é apenas guardá-lo trancado em um cofre: o conhecimento histórico precisa ser lido, compreendido e acessível a toda a sociedade.',
        pedagogicalQuestion: 'O que o Centro de Memória deve produzir para democratizar o acesso a esse diário histórico?',
        hint: 'A produção de transcrições fiéis (paleografia) e a disponibilização em texto digital acessível e áudio ampliam o alcance do conhecimento.',
        hintExample: 'Exemplo: Digitalizar as páginas originais e publicar junto a transcrição em texto digitado com leitor de tela e audiodescrição.',
        options: [
          {
            id: 'd3-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Digitalizar o caderno em alta resolução e produzir uma transcrição textual integral comentada, com versão em texto corrido acessível para leitores de tela e audiodescrição.',
            isCorrect: true,
            feedback: 'Brilhante! A transcrição paleográfica e a acessibilidade digital transformam um documento antes restrito em fonte de pesquisa viva para todas as pessoas.',
            pedagogicalConcept: 'Transcrição e Acessibilidade: Democratizar a história criando pontes textuais e auditivas para diferentes públicos.'
          },
          {
            id: 'd3-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Passar caneta hidrocor preta por cima das letras originais do diário para deixar a caligrafia mais grossa e legível.',
            isCorrect: false,
            feedback: 'Isso é adulteração e destruição de patrimônio histórico! Nunca se deve riscar ou reescrever sobre documentos originais.',
            pedagogicalConcept: 'Intocabilidade do Texto Original: A intervenção no traçado original é expressamente proibida.'
          },
          {
            id: 'd3-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Guardar o diário em segredo e permitir que apenas historiadores com doutorado possam olhar para ele.',
            isCorrect: false,
            feedback: 'A memória comunitária pertence à comunidade. Fechar o acesso elitiza a história e afasta as novas gerações de suas raízes.',
            pedagogicalConcept: 'Democratização do Acesso: Arquivos comunitários devem ser públicos, plurais e inclusivos.'
          }
        ],
        learningSummary: 'A transcrição cuidadosa e os recursos de acessibilidade garantem que o conteúdo de manuscritos antigos seja compreendido por toda a comunidade.',
        badgeEarned: 'Pioneiro da Acessibilidade Textual',
        badgeDescription: 'Garantizou que manuscritos históricos recebessem transcrição clara e compatível com tecnologias assistivas.'
      },
      {
        id: 'doc-4',
        roomId: 'sala-documentos',
        roomTitle: 'Sala dos Documentos Escritos',
        title: 'A Ata de Fundação Sem Proveniência',
        itemType: 'documento',
        metadata: {
          catalogCode: 'DOC-1961-003',
          title: 'Ata de Fundação da Cooperativa de Costureiras',
          sourceType: 'Documento datilografado com carimbos e assinaturas',
          estimatedDate: '1961',
          location: 'Encontrado avulso no chão da recepção',
          originalCollectorOrCreator: 'Desconhecido (documento desconectado)',
          materialMedium: 'Folhas de papel sulfite com grampos oxidados de ferro',
          communityContext: 'Registra a união de 40 mulheres costureiras para comprar tecidos juntas e garantir renda digna para suas famílias.',
          audioDescription: 'Três folhas de ata datilografada presas por um grampo de metal enferrujado que está manchando o canto superior esquerdo com ferrugem. O documento está solto, sem pasta nem registro de quem o doou.',
          preservationWarning: 'Grampos metálicos oxidam e furam o papel; a perda da proveniência arquivística dificulta entender o conjunto do acervo.'
        },
        scenario: 'Encontraram uma ata datilografada solta com grampo enferrujado. Não há registro de qual pasta ela veio, quem era a dona do acervo ou quais outros papéis a acompanhavam.',
        scenarioDetailed: 'Na arquivística, o Princípio da Proveniência estabelece que documentos de uma mesma origem não devem ser misturados com outros nem separados de seu fundo de criação.',
        pedagogicalQuestion: 'Quais cuidados físicos e arquivísticos devem ser tomados imediatamente?',
        hint: 'Remover grampos de metal que enferrujam e investigar a cadeia de custódia (proveniência) do documento.',
        hintExample: 'Exemplo: Retirar o grampo enferrujado com espátula plástica e registrar a procedência para reconstituir o fundo da cooperativa.',
        options: [
          {
            id: 'd4-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Remover cuidadosamente o grampo oxidado (substituindo por dobra de papel neutro), registrar as informações de procedência e reintegrar a ata ao fundo documental da Cooperativa de Costureiras.',
            isCorrect: true,
            feedback: 'Excelente! O metal oxidado perfura e destrói o papel. Resgatar a proveniência e o contexto arquivístico devolve a força histórica ao documento.',
            pedagogicalConcept: 'Princípio da Proveniência e Remoção de Metais: Proteger o suporte físico de ferrugem e respeitar o contexto orgânico de criação.'
          },
          {
            id: 'd4-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Colocar mais três grampos de metal para ter certeza de que as folhas nunca vão se soltar.',
            isCorrect: false,
            feedback: 'Grampos metálicos comuns enferrujam rapidamente com a umidade do ar, rasgando o papel com óxido de ferro.',
            pedagogicalConcept: 'Inimigos do Papel: Grampos, clipes de metal comum e alfinetes devem ser retirados de acervos.'
          },
          {
            id: 'd4-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Misturar essas folhas na caixa de contas de luz do centro para economizar espaço nas gavetas.',
            isCorrect: false,
            feedback: 'Misturar documentos de naturezas e origens diferentes quebra a lógica do acervo e faz o documento se perder.',
            pedagogicalConcept: 'Organização Arquivística: Documentos devem ser organizados por fundos e séries coerentes.'
          }
        ],
        learningSummary: 'Preservar documentos escritos exige eliminar metais oxidantes e respeitar a proveniência e a ordem original do arquivo.',
        badgeEarned: 'Guardião da Ordem Arquivística',
        badgeDescription: 'Removeu metais prejudiciais e aplicou o princípio da proveniência.'
      }
    ]
  },
  {
    id: 'sala-vozes',
    title: 'Sala das Vozes e Imagens em Movimento',
    subtitle: 'História Oral, Fitas Magnéticas e Acervos Audiovisuais',
    iconName: 'Mic',
    themeDescription: 'As vozes dos mais velhos, cantigas, discursos e vídeos comunitários transmitem emoções e saberes que nem sempre estão nos livros. Mas fitas magnéticas se desmagnetizam e mídias sem legendas excluem públicos.',
    roomGoal: 'Garantir consentimento formal e informado nas gravações, catalogar depoentes, criar legendas e transcrições acessíveis, e realizar a migração de suportes analógicos obsoletos.',
    learningGoal: 'Compreender o valor da história oral, a importância do consentimento e das transcrições/legendas para acessibilidade e preservação.',
    roomBadge: {
      id: 'badge-audio',
      title: 'Guardião da Oralidade',
      description: 'Preservou relatos orais, entrevistas e registros audiovisuais com ética e acessibilidade integral.'
    },
    challenges: [
      {
        id: 'voz-1',
        roomId: 'sala-vozes',
        roomTitle: 'Sala das Vozes e Imagens em Movimento',
        title: 'A Entrevista Sem Termo de Consentimento',
        itemType: 'audio',
        metadata: {
          catalogCode: 'AUD-2003-011',
          title: 'Depoimento da Parteira e Raizeira Dona Benedita',
          sourceType: 'Gravação em fita minidisc / gravador portátil',
          estimatedDate: '2003',
          location: 'Comunidade do Córrego Fundo',
          originalCollectorOrCreator: 'Estudante universitário que passou pela vila',
          materialMedium: 'MiniDisc gravado em áudio estéreo',
          communityContext: 'Dona Benedita partilhou cantigas ancestrais, rezas de cura, segredos de plantas medicinais e memórias da escravidão contadas por seus avós.',
          audioDescription: 'Ícone de um gravador de voz antigo com medidor de volume pulsando suavemente. No áudio, ouve-se a voz firme e carinhosa de uma senhora de 89 anos cantando uma cantiga de ninar tradicional.',
          transcription: '“Minha mãe me ensinou que a folha da aroeira limpa a dor e que a memória é o único chão que ninguém pode tirar da gente...”',
          preservationWarning: 'A gravação foi feita sem assinatura de Termo de Consentimento Livre e Esclarecido (TCLE).'
        },
        scenario: 'O centro tem um áudio inestimável de uma mestra de saberes tradicionais, mas quem gravou não colheu a assinatura dela autorizando a guarda e o uso educativo da entrevista.',
        scenarioDetailed: 'Na história oral e na ética comunitária, a pessoa entrevistada é coautora do registro. Sem autorização formal ou consentimento de seus herdeiros/comunidade, o uso pode ser abusivo.',
        pedagogicalQuestion: 'Como o Centro de Memória deve regularizar a guarda desse depoimento de forma ética e legal?',
        hint: 'Procurar a dona do depoimento ou sua família/comunidade para apresentar a gravação e firmar o Termo de Cessão e Consentimento.',
        hintExample: 'Exemplo: Visitar a família de Dona Benedita, ouvir juntos o áudio com respeito e pactuar como esse conhecimento será compartilhado.',
        options: [
          {
            id: 'v1-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Visitar Dona Benedita (ou seus herdeiros e representantes comunitários), ouvir juntos o material com respeito e apresentar o Termo de Consentimento Livre e Esclarecido para pactuar os usos educativos do acervo.',
            isCorrect: true,
            feedback: 'Excelente! A história oral se fundamenta no respeito e na partilha. O consentimento informado é um direito inegociável da pessoa que compartilhou sua memória.',
            pedagogicalConcept: 'Consentimento Livre e Esclarecido: A voz gravada pertence ao narrador e só pode ser difundida com autorização e respeito.'
          },
          {
            id: 'v1-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Vender o áudio para uma produtora de televisão comercial sem avisar a comunidade para arrecadar dinheiro fácil.',
            isCorrect: false,
            feedback: 'Comercializar a memória tradicional sem autorização é apropriação indevida e violação ética gravíssima.',
            pedagogicalConcept: 'Não Exploração Comercial: A memória comunitária não é mercadoria a ser explorada sem consentimento.'
          },
          {
            id: 'v1-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Apagar o áudio imediatamente para não ter o trabalho de conversar com a família.',
            isCorrect: false,
            feedback: 'Apagar saberes ancestrais é uma perda irreparável. O caminho correto é dialogar e regularizar o consentimento com amor e respeito.',
            pedagogicalConcept: 'Diálogo Comunitário: O diálogo preserva o patrimônio e fortalece os laços sociais.'
          }
        ],
        learningSummary: 'Toda entrevista de história oral deve conter Termo de Consentimento Livre e Esclarecido, respeitando a autonomia dos narradores.',
        badgeEarned: 'Guardião da Ética da Oralidade',
        badgeDescription: 'Pactuou o consentimento e a guarda respeitosa dos saberes comunitários.'
      },
      {
        id: 'voz-2',
        roomId: 'sala-vozes',
        roomTitle: 'Sala das Vozes e Imagens em Movimento',
        title: 'A Fita Cassete Sem Rótulo',
        itemType: 'audio',
        metadata: {
          catalogCode: 'AUD-1988-005',
          title: 'Cantigas de Roda e Causos do Sertão',
          sourceType: 'Fita cassete magnética analógica (K7)',
          estimatedDate: 'Final dos anos 1980',
          location: 'Região do Vale Verdejante',
          originalCollectorOrCreator: 'Rádio Comunitária Livre',
          materialMedium: 'Fita plástica revestida de óxido de ferro em carcaça acrílica transparente',
          communityContext: 'Gravações ao vivo dos primeiros programas de rádio livre do bairro com cantadores populares e contadores de causos.',
          audioDescription: 'Fita cassete K7 transparente sem nenhuma etiqueta escrita. A fita magnética marrom está visível nas bobinas plásticas.',
          preservationWarning: 'Ausência total de metadados externos: nomes dos cantores, data da transmissão e temas não identificados no invólucro.'
        },
        scenario: 'Na gaveta de áudios, há uma fita cassete K7 sem nada escrito no rótulo. Ao escutar em um tocador, ouve-se uma linda cantiga de roda e um locutor falando de um evento local.',
        scenarioDetailed: 'Fitas magnéticas perdem magnetismo com os anos e sem uma ficha catalográfica com o índice dos minutos e identificação, o registro fica inacessível aos pesquisadores.',
        pedagogicalQuestion: 'Qual procedimento deve ser feito para catalogar e recuperar essa fita cassete?',
        hint: 'Ouvir e decifrar as pistas do áudio (locuções, referências de datas) e registrar uma minutagem com nomes, temas e contexto em ficha técnica.',
        hintExample: 'Exemplo: Registrar: Lado A (00:00 a 04:30) - Cantor Zé do Pife; Lado B (05:00) - Entrevista sobre a enchente de 1988.',
        options: [
          {
            id: 'v2-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Fazer a audição de identificação, anotar minutagem com nomes de artistas, temas e referências históricas citadas, etiquetar a caixa sem colar adesivo na fita e registrar tudo na base de dados.',
            isCorrect: true,
            feedback: 'Perfeito! A minutagem e a ficha técnica sonora permitem que qualquer pessoa localize instantaneamente as falas e músicas sem precisar rebobinar a fita inteira.',
            pedagogicalConcept: 'Catalogação Audiovisual e Minutagem: Identificar trechos sonoros com precisão de tempo e autoria.'
          },
          {
            id: 'v2-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Escrever na fita com caneta marcadora grossa por cima da fita magnética marrom exposta.',
            isCorrect: false,
            feedback: 'Passar caneta na fita magnética corrompe o sinal sonoro e pode danificar a cabeça de leitura do aparelho tocador.',
            pedagogicalConcept: 'Cuidado Físico com Fitas: Nunca tocar ou riscar a fita magnética marrom.'
          },
          {
            id: 'v2-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Apenas colocar a fita na estante como objeto retrô decorativo sem catalogar o que está gravado nela.',
            isCorrect: false,
            feedback: 'O valor principal da fita é o som gravado em seu interior. Transformá-la em mero enfeite silencia a voz dos cantadores.',
            pedagogicalConcept: 'Conteúdo Sonoro: O áudio histórico precisa ser ouvido, catalogado e acessível.'
          }
        ],
        learningSummary: 'Acervos sonoros necessitam de minutagem descritiva e fichas técnicas que facilitem a busca e valorizem os artistas locais.',
        badgeEarned: 'Catalogador de Paisagens Sonoras',
        badgeDescription: 'Realizou minutagem e catalogação técnica de fitas analógicas históricas.'
      },
      {
        id: 'voz-3',
        roomId: 'sala-vozes',
        roomTitle: 'Sala das Vozes e Imagens em Movimento',
        title: 'O Vídeo Histórico Sem Legendas',
        itemType: 'video',
        metadata: {
          catalogCode: 'VID-1996-002',
          title: 'A Luta Pelo Posto de Saúde: Memória em Movimento',
          sourceType: 'Fita de vídeo VHS digitalizada para MP4',
          estimatedDate: '1996',
          location: 'Vila da Esperança',
          originalCollectorOrCreator: 'Cineclube Popular da Juventude',
          materialMedium: 'Vídeo analógico em cores (resolução 480i)',
          communityContext: 'Imagens emocionantes dos moradores organizando abaixo-assinados e erguendo tijolo por tijolo o posto de saúde comunitário.',
          audioDescription: 'Cena de vídeo comunitário dos anos 90. Moradores reunidos em praça pública discursando com megafone. O áudio original contém ruídos de vento e pessoas falando ao mesmo tempo.',
          transcription: '“Locutor: — Se nós não nos unirmos, ninguém vai trazer médicos para as nossas crianças. A saúde comunitária começa com a força das nossas mãos!”',
          preservationWarning: 'O arquivo não possui legendas sincronizadas, audiodescrição ou transcrição em texto, excluindo pessoas surdas e com deficiência auditiva/visual.'
        },
        scenario: 'O cineclube digitalizou um vídeo raro de 1996 sobre a conquista do posto de saúde. Quando foram exibir em uma sessão comunitária, moradores surdos e pessoas idosas com baixa audição não conseguiram acompanhar as falas.',
        scenarioDetailed: 'O acesso à história é um direito humano universal. Materiais em vídeo devem incorporar legendas (Closed Captions), audiodescrição das cenas e transcrição textual completa.',
        pedagogicalQuestion: 'Como tornar essa produção audiovisual plenamente acessível para toda a comunidade?',
        hint: 'Acessibilidade em vídeo requer legendas sincronizadas para pessoas surdas/ensurdecidas e audiodescrição para pessoas com deficiência visual.',
        hintExample: 'Exemplo: Inserir legendas em português com identificação dos falantes e disponibilizar audiodescrição das imagens.',
        options: [
          {
            id: 'v3-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Produzir legendas sincronizadas (com descrição de efeitos sonoros), gerar audiodescrição das imagens visuais e disponibilizar a transcrição textual completa para download e leitura.',
            isCorrect: true,
            feedback: 'Sensacional! Legendas e audiodescrição garantem a inclusão de pessoas com deficiência e enriquecem a compreensão de toda a comunidade.',
            pedagogicalConcept: 'Acessibilidade Audiovisual Plena: Legendas sincronizadas (LSE) e audiodescrição garantem o direito à comunicação e à memória.'
          },
          {
            id: 'v3-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Apenas aumentar o volume da caixa de som no máximo para ver se todo mundo escuta.',
            isCorrect: false,
            feedback: 'Aumentar o volume distorce o som e não ajuda pessoas surdas ou com perdas auditivas severas que dependem de legendas.',
            pedagogicalConcept: 'Volume Não Substitui Legenda: Acessibilidade exige recursos adequados como texto e audiodescrição.'
          },
          {
            id: 'v3-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Exibir o vídeo apenas para quem não tem deficiência e pedir para os outros esperarem lá fora.',
            isCorrect: false,
            feedback: 'Isso é discriminação inaceitável. O Centro de Memória Comunitária deve ser um espaço de acolhimento e universalidade.',
            pedagogicalConcept: 'Inclusão e Cidadania: Ninguém pode ser excluído do acesso à memória coletiva.'
          }
        ],
        learningSummary: 'Vídeos históricos devem contar com legendas sincronizadas, audiodescrição e transcrições para garantir o direito universal à memória.',
        badgeEarned: 'Guardião da Acessibilidade Audiovisual',
        badgeDescription: 'Implementou legendagem inclusiva, audiodescrição e transcrições completas em materiais em vídeo.'
      },
      {
        id: 'voz-4',
        roomId: 'sala-vozes',
        roomTitle: 'Sala das Vozes e Imagens em Movimento',
        title: 'A Obsolescência Tecnológica das Fitas de Rolo',
        itemType: 'audio',
        metadata: {
          catalogCode: 'AUD-1972-001',
          title: 'Gravação Rara de Roda de Capoeira e Samba de Roda',
          sourceType: 'Fita de rolo magnética de 1/4 de polegada',
          estimatedDate: '1972',
          location: 'Terreiro e Galpão de Mestre Camisa',
          originalCollectorOrCreator: 'Pesquisa Folclórica Comunitária',
          materialMedium: 'Carretel de fita de poliéster de 7 polegadas',
          communityContext: 'Toques raros de berimbau gunga e cantigas antigas de mestres de capoeira que já faleceram.',
          audioDescription: 'Carretel aberto de fita magnética com aspecto vintage. As bordas da fita estão ligeiramente ressecadas e não há mais aparelhos antigos funcionando na comunidade para reproduzir o carretel.',
          preservationWarning: 'Obsolescência tecnológica: os equipamentos reprodutores (gravadores de rolo) estão desaparecendo e as fitas se desmagnetizam.'
        },
        scenario: 'O centro guarda uma fita de rolo histórica de 1972 com toques ancestrais de berimbau. O gravador de rolo do centro estragou e ninguém mais tem um aparelho compatível para escutar.',
        scenarioDetailed: 'A obsolescência de tocadores e mídias magnéticas ameaça o patrimônio sonoro mundial. Se não houver migração para formatos modernos abertos, essas vozes ficam mudas para sempre.',
        pedagogicalQuestion: 'Qual é a estratégia de preservação contra a obsolescência de mídias sonoras analógicas?',
        hint: 'A digitalização profissional em formatos de áudio sem perdas (como WAV e FLAC) preserva o som, mantendo a fita original como testemunho histórico.',
        hintExample: 'Exemplo: Fazer parceria com laboratório sonoro para digitalizar a fita em alta fidelidade sem descartar o carretel original.',
        options: [
          {
            id: 'v4-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Realizar a digitalização (migração de suporte) em laboratório especializado para formato de áudio aberto de alta resolução (WAV/FLAC), guardando o carretel original em ambiente climatizado.',
            isCorrect: true,
            feedback: 'Brilhante! A migração de formato salva o conteúdo sonoro contra a obsolescência dos aparelhos, enquanto o suporte original é preservado como patrimônio material.',
            pedagogicalConcept: 'Migração de Suporte e Preservação de Áudio: Converter para formatos abertos sem descartar a matriz física original.'
          },
          {
            id: 'v4-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Puxar a fita de dentro do carretel e usá-la como barbante para amarrar caixas de papelão.',
            isCorrect: false,
            feedback: 'Destruir a fita de rolo apagaria para sempre uma das poucas gravações existentes dos velhos mestres da capoeira.',
            pedagogicalConcept: 'Valor Material do Acervo: Suportes históricos merecem guarda digna e cuidadosa.'
          },
          {
            id: 'v4-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Deixar a fita guardada em uma caixa de metal perto de ímãs e caixas de som pesadas.',
            isCorrect: false,
            feedback: 'Campos magnéticos (ímãs, alto-falantes) apagam o sinal gravado em fitas magnéticas instantaneamente!',
            pedagogicalConcept: 'Proteção Magnética: Fitas de áudio e vídeo devem ficar longe de ímãs e motores elétricos.'
          }
        ],
        learningSummary: 'Mídias magnéticas sofrem com a obsolescência de tocadores e desmagnetização. É vital digitalizar para formatos abertos mantendo os originais seguros.',
        badgeEarned: 'Mestre da Migração Sonora',
        badgeDescription: 'Venceu a obsolescência tecnológica convertendo registros raros para padrões digitais duradouros.'
      }
    ]
  },
  {
    id: 'sala-objetos',
    title: 'Sala dos Objetos e Arquivos Digitais',
    subtitle: 'Objetos Tridimensionais, Instrumentos de Trabalho e Formatos Digitais',
    iconName: 'Box',
    themeDescription: 'Objetos guardam as marcas do trabalho, do afeto e do cotidiano de um povo. Junto com os arquivos digitais modernos, eles exigem catalogação tridimensional, prevenção contra obsolescência e respeito às origens.',
    roomGoal: 'Catalogar objetos tridimensionais com narrativas orais associadas, resgatar patrimônios comunitários com ética e converter formatos digitais obsoletos para padrões abertos.',
    learningGoal: 'Reconhecer que objetos materiais carregam memórias imateriais e aprender a lidar com a obsolescência de arquivos e mídias de computador.',
    roomBadge: {
      id: 'badge-obj',
      title: 'Curador do Patrimônio Material e Digital',
      description: 'Preservou ferramentas históricas, objetos afetivos e dados digitais contra perdas tecnológicas e descontextualização.'
    },
    challenges: [
      {
        id: 'obj-1',
        roomId: 'sala-objetos',
        roomTitle: 'Sala dos Objetos e Arquivos Digitais',
        title: 'O Ferro de Passar a Brasa e as Histórias de Trabalho',
        itemType: 'objeto',
        metadata: {
          catalogCode: 'OBJ-1940-008',
          title: 'Ferro de Passar Roupas a Carvão / Brasa',
          sourceType: 'Objeto tridimensional em ferro fundido com cabo de madeira',
          estimatedDate: 'Década de 1940',
          location: 'Casa da lavadeira e líder comunitária Dona Odete',
          originalCollectorOrCreator: 'Doação da família Ferreira',
          materialMedium: 'Ferro fundido maciço com marcas de fuligem e desgaste pelo uso',
          communityContext: 'Utilizado por três gerações de mulheres lavadeiras que sustentaram seus lares e financiaram os estudos dos filhos com o trabalho doméstico.',
          audioDescription: 'Ferro de passar antigo em ferro escuro com tampa superior que abre para colocar brasas de carvão. O cabo de madeira está gasto pelo contato constante com as mãos. O objeto é pesado e apresenta pequenos pontos de ferrugem superficial.',
          preservationWarning: 'Objeto sem ficha de contexto corre o risco de ser visto apenas como "sucata velha", esquecendo-se as lutas das mulheres que o empunharam.'
        },
        scenario: 'Foi doado ao centro um pesado ferro de passar a brasa. Alguns voluntários queriam apenas colocá-lo na estante como enfeite sem anotar quem usou ou como funcionava.',
        scenarioDetailed: 'Um objeto histórico só revela seu verdadeiro valor quando conectado às histórias de vida, ao trabalho e às memórias sociais de quem o utilizou no dia a dia.',
        pedagogicalQuestion: 'Como catalogar e valorizar adequadamente esse objeto histórico tridimensional?',
        hint: 'A catalogação de objetos inclui dimensões físicas, estado de conservação, fotografias em múltiplos ângulos e, sobretudo, a memória oral associada ao seu uso.',
        hintExample: 'Exemplo: Registrar as medidas, fotografar detalhes do desgaste e gravar o depoimento da família sobre a rotina das lavadeiras.',
        options: [
          {
            id: 'o1-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Fotografar o objeto em vários ângulos, medir suas dimensões, higienizar e aplicar proteção antiferrugem apropriada, e registrar a história de vida de Dona Odete e das lavadeiras na ficha de catalogação.',
            isCorrect: true,
            feedback: 'Maravilhoso! Objetos são veículos de histórias humanas. Conectar a matéria de ferro à vida das lavadeiras enche o museu de significado e justiça social.',
            pedagogicalConcept: 'Patrimônio Material e Imaterial Integrados: O objeto ganha alma histórica através da narrativa de seus usuários.'
          },
          {
            id: 'o1-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Pintar o ferro com tinta spray dourada brilhante e lixar até tirar todas as marcas de fuligem para parecer um produto de loja moderno.',
            isCorrect: false,
            feedback: 'Lixar e pintar com tinta comum destrói as marcas do tempo e as evidências históricas de uso real da peça.',
            pedagogicalConcept: 'Integridade das Marcas do Tempo: As marcas de uso e fuligem contam a história do trabalho humano.'
          },
          {
            id: 'o1-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Usar o ferro histórico para quebrar nozes e segurar a porta do banheiro aberta.',
            isCorrect: false,
            feedback: 'Itens de acervo museológico devem ser protegidos contra impactos e desgastes desnecessários.',
            pedagogicalConcept: 'Salvaguarda de Bens Culturais: Tratar o patrimônio com respeito e zelo institucional.'
          }
        ],
        learningSummary: 'Objetos históricos ganham sentido quando preservamos tanto sua matéria física quanto as narrativas das pessoas que os utilizaram.',
        badgeEarned: 'Guardião dos Saberes do Trabalho',
        badgeDescription: 'Integrou a história do trabalho e memórias orais à catalogação de objetos tridimensionais.'
      },
      {
        id: 'obj-2',
        roomId: 'sala-objetos',
        roomTitle: 'Sala dos Objetos e Arquivos Digitais',
        title: 'O Pendrive Danificado e a Fragilidade dos Dados',
        itemType: 'digital',
        metadata: {
          catalogCode: 'DIG-2008-034',
          title: 'Atas e Fotos da Criação da Biblioteca Comunitária (2005-2012)',
          sourceType: 'Arquivos digitais (DOC, PDF, JPG)',
          estimatedDate: '2005 a 2012',
          location: 'Acervo Administrativo do Centro',
          originalCollectorOrCreator: 'Secretaria da Biblioteca Popular',
          materialMedium: 'Pendrive USB 2.0 de 4GB com conector amassado',
          communityContext: 'Todos os estatutos, listas de primeiros livros doados e registros dos fundadores da biblioteca estavam salvos apenas nesse dispositivo.',
          audioDescription: 'Ícone de um pendrive metálico com luz vermelha piscando e mensagem de aviso de sistema: "Unidade corrompida. Deseja formatar?".',
          preservationWarning: 'Pendrives usam chips de memória flash que sofrem desgaste elétrico e não foram feitos para armazenamento definitivo de longo prazo.'
        },
        scenario: 'O coordenador do centro guardou todos os documentos digitais de fundação da biblioteca em um único pendrive de brinde. Hoje, ao espetar no computador, o sistema avisa que a unidade precisa ser formatada.',
        scenarioDetailed: 'Pendrives, cartões SD e discos ópticos (CDs/DVDs) possuem vida útil curta e alta taxa de falhas. Depender de um único dispositivo é o erro número um da era digital.',
        pedagogicalQuestion: 'Como recuperar os dados com segurança e que política implementar para nunca mais passar por esse risco?',
        hint: 'Nunca clique em "formatar"! Usar softwares de recuperação de dados e adotar armazenamento em nuvem e HDs externos redundantes.',
        hintExample: 'Exemplo: Recuperar em modo de somente leitura e sincronizar cópias automáticas em dois locais distintos.',
        options: [
          {
            id: 'o2-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Não formatar o pendrive; usar ferramentas seguras de recuperação de dados, extrair os arquivos e estabelecer imediatamente uma política de backup 3-2-1 (3 cópias, 2 mídias diferentes, 1 em nuvem segura).',
            isCorrect: true,
            feedback: 'Perfeito! Clicar em "formatar" apagaria tudo. Salvar os arquivos e estruturar uma rotina de backups contínuos salva a memória institucional.',
            pedagogicalConcept: 'Regra 3-2-1 de Preservação Digital: Múltiplas cópias em tecnologias distintas impedem perdas definitivas.'
          },
          {
            id: 'o2-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Clicar em "Formatar Disco" na esperança de que a formatação conserte os textos mágicamente.',
            isCorrect: false,
            feedback: 'Atenção: A formatação apaga a tabela de arquivos e pode tornar a recuperação de documentos praticamente impossível.',
            pedagogicalConcept: 'Cuidado com Avisos do Sistema: Jamais formate mídias que contenham arquivos únicos a serem resgatados.'
          },
          {
            id: 'o2-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Jogar o pendrive no lixo comum e desistir de ter documentos históricos da década de 2000.',
            isCorrect: false,
            feedback: 'A história recente é tão importante quanto o passado distante. Com calma e ferramentas adequadas, muitos arquivos podem ser salvos.',
            pedagogicalConcept: 'Resgate Digital: Sempre esgotar as tentativas técnicas de recuperação de patrimônio digital.'
          }
        ],
        learningSummary: 'Pendrives são transportadores de arquivos temporários, não cofres definitivos. Mantenha sempre cópias em nuvem e discos confiáveis.',
        badgeEarned: 'Estrategista do Backup Seguro',
        badgeDescription: 'Evitou a perda de arquivos digitais institucionais aplicando a regra 3-2-1.'
      },
      {
        id: 'obj-3',
        roomId: 'sala-objetos',
        roomTitle: 'Sala dos Objetos e Arquivos Digitais',
        title: 'O Arquivo Preso em Formato Obsoleto',
        itemType: 'digital',
        metadata: {
          catalogCode: 'DIG-1998-009',
          title: 'Histórico da Luta pela Moradia em Formato Proprietário Antigo',
          sourceType: 'Arquivo digital salvo na extensão .WPD (WordPerfect de 1995)',
          estimatedDate: '1998',
          location: 'Disquete de 3.5 polegadas resgatado',
          originalCollectorOrCreator: 'Associação de Moradores de Bairro',
          materialMedium: 'Arquivo binário em disquete magnético antigo',
          communityContext: 'Contém a lista de famílias assentadas, atas das assembleias e o primeiro mapa digitalizado das ruas do loteamento.',
          audioDescription: 'Tela de computador exibindo um arquivo com ícone de ponto de interrogação: "Erro: Formato de arquivo não reconhecido pelo aplicativo atual". Ao abrir em bloco de notas comum, aparecem apenas símbolos estranhos e caracteres desordenados.',
          preservationWarning: 'Formatos proprietários fechados deixam de ser suportados por softwares modernos com o passar dos anos.'
        },
        scenario: 'Foi resgatado um arquivo digital crucial de 1998 com o mapeamento das primeiras casas do bairro. No entanto, o arquivo está em uma extensão fechada antiga (.WPD) que os computadores atuais não conseguem abrir.',
        scenarioDetailed: 'A obsolescência de formatos de arquivo é uma das maiores ameaças à história moderna. Arquivos para preservação devem ser salvos em formatos abertos e padronizados (como PDF/A, ODT, TXT, TIFF, PNG e CSV).',
        pedagogicalQuestion: 'Como garantir a leitura hoje e a durabilidade desse documento pelas próximas décadas?',
        hint: 'Utilizar conversores ou emuladores para migrar o conteúdo para formatos abertos e sustentáveis como PDF/A e ODT.',
        hintExample: 'Exemplo: Converter o arquivo para PDF/A (padrão internacional de arquivamento) e manter cópia do arquivo original bruto.',
        options: [
          {
            id: 'o3-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Utilizar ferramentas de conversão para migrar o conteúdo para formatos abertos, livres e padronizados (como PDF/A para textos e ODT/TXT), preservando também o arquivo original para conferência.',
            isCorrect: true,
            feedback: 'Sensacional! O formato PDF/A (PDF for Archiving) e padrões abertos garantem que futuros computadores consigam ler o documento sem depender de softwares pagos ou extintos.',
            pedagogicalConcept: 'Formatos Abertos e Sustentabilidade Digital: Priorizar padrões ISO abertos que não fiquem reféns de empresas de tecnologia.'
          },
          {
            id: 'o3-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Mudar apenas as três letrinhas da extensão no nome do arquivo (.wpd para .mp3) e achar que ele vai virar uma música legível.',
            isCorrect: false,
            feedback: 'Apenas renomear a extensão não altera a codificação binária interna e só causa mais erros no sistema operacional.',
            pedagogicalConcept: 'Codificação de Arquivos: A conversão real exige conversores que reestruturem os dados.'
          },
          {
            id: 'o3-opt-3',
            label: 'Ação Incompleta',
            actionText: 'Tirar uma foto com a câmera do celular da tela cheia de códigos estranhos e dar o trabalho por encerrado.',
            isCorrect: false,
            feedback: 'Fotografar código binário ilegível não resgata o texto das atas nem os mapas que a comunidade precisa ler.',
            pedagogicalConcept: 'Legibilidade e Acesso: Preservar é garantir que o ser humano consiga ler e pesquisar o conteúdo.'
          }
        ],
        learningSummary: 'Preservação digital sustentável exige formatos abertos (como PDF/A e TXT) que resistam à morte dos softwares comerciais.',
        badgeEarned: 'Mestre da Sustentabilidade Digital',
        badgeDescription: 'Venceu a obsolescência de formatos migrando dados para padrões abertos de preservação.'
      },
      {
        id: 'obj-4',
        roomId: 'sala-objetos',
        roomTitle: 'Sala dos Objetos e Arquivos Digitais',
        title: 'O Estandarte Folclórico e o Pertencimento Comunitário',
        itemType: 'objeto',
        metadata: {
          catalogCode: 'OBJ-1965-001',
          title: 'Estandarte Bordado do Grupo Folclórico Estrela do Oriente',
          sourceType: 'Têxtil bordado em veludo com lantejoulas, fitas e pedrarias',
          estimatedDate: '1965',
          location: 'Comunidade Tradicional dos Mestres de Folia',
          originalCollectorOrCreator: 'Bordadeiras e Mestres de Reisado',
          materialMedium: 'Tecido de veludo com bordados manuais em fios metálicos',
          communityContext: 'Símbolo máximo das festividades de Reis e manifestações culturais populares que desfilavam pelas ruas durante meio século.',
          audioDescription: 'Estandarte de veludo bordado à mão com estrelas, espelhos e flores coloridas. Ao centro, o nome "Estrela do Oriente - 1965". O tecido apresenta pontos de desgaste nas dobras e algumas lantejoulas soltas.',
          preservationWarning: 'Um museu da capital queria levar a peça embora sem autorização da comunidade, retirando o estandarte de seu território de origem.'
        },
        scenario: 'Um grande museu de outra cidade descobriu o histórico estandarte da Folia de Reis e quis levá-lo embora definitivamente para seu cofre fechado, sem consultar a comunidade criadora.',
        scenarioDetailed: 'A Museologia Social e a legislação de patrimônio ensinam que bens culturais têm raízes vivas em suas comunidades de origem. O patrimônio deve ser cuidado em diálogo permanente com quem lhe deu vida.',
        pedagogicalQuestion: 'Qual é o modelo ético de preservação para esse bem cultural e afetivo?',
        hint: 'Apoiar a salvaguarda local, oferecendo capacitação técnica para que a própria comunidade continue com a guarda e a celebração de seu patrimônio.',
        hintExample: 'Exemplo: Estabelecer parceria técnica para conservar o estandarte no próprio centro comunitário, onde continua vivo nas festividades.',
        options: [
          {
            id: 'o4-opt-1',
            label: 'Ação Recomendada',
            actionText: 'Fortalecer o Centro de Memória local com suporte técnico de conservação têxtil preventiva, garantindo que o estandarte permaneça em seu território e sob a liderança de sua própria comunidade.',
            isCorrect: true,
            feedback: 'Extraordinário! A memória viva pertence ao povo que a criou. A museologia comunitária valoriza a permanência dos bens culturais onde eles têm sentido, afeto e celebração.',
            pedagogicalConcept: 'Museologia Social e Patrimônio Vivo: Proteger o patrimônio no território de origem, fortalecendo a identidade comunitária.'
          },
          {
            id: 'o4-opt-2',
            label: 'Ação Inadequada',
            actionText: 'Vender o estandarte para um colecionador particular no exterior para o centro ganhar dinheiro rápido.',
            isCorrect: false,
            feedback: 'Vender patrimônio comunitário para colecionadores privados arranca a história de seu povo e privatiza a memória pública.',
            pedagogicalConcept: 'Não Alienação do Patrimônio: Bens de valor coletivo não devem ser privatizados.'
          },
          {
            id: 'o4-opt-3',
            label: 'Ação Inadequada',
            actionText: 'Trancar o estandarte em uma caixa de vidro blindada e nunca mais deixar as pessoas cantarem ao redor dele.',
            isCorrect: false,
            feedback: 'Patrimônio cultural vivo precisa de celebração e vínculo social. A conservação deve dialogar com o uso cultural da comunidade.',
            pedagogicalConcept: 'Patrimônio Vivo: A preservação deve conviver com as práticas culturais e rituais da comunidade.'
          }
        ],
        learningSummary: 'Objetos culturais pertencem aos seus povos e territórios. A preservação comunitária cuida da matéria sem apagar o afeto e a vida.',
        badgeEarned: 'Guardião do Patrimônio Vivo',
        badgeDescription: 'Defendeu o direito da comunidade de cuidar e celebrar seu próprio patrimônio cultural.'
      }
    ]
  }
];

export const PRESERVATION_PLAN_DOMAINS: PreservationPlanDomain[] = [
  {
    id: 'plan-1-identificacao',
    domainName: '1. Identificação e Catalogação',
    icon: 'FileSpreadsheet',
    dilemma: 'O Centro de Memória recebeu centenas de itens sem registro. Como organizar a entrada de novas fontes históricas?',
    options: [
      {
        id: 'p1-opt-a',
        title: 'Ficha Catalográfica Completa e Metadados Comunitários',
        description: 'Criar fichas com código único, título, data estimada, autor/produtor, procedência, estado de conservação, resumo do conteúdo e depoimentos orais.',
        isOptimal: true,
        feedback: 'Excelente escolha! Metadados consistentes permitem que qualquer pessoa encontre e compreenda o significado histórico de cada peça.',
        pedagogicalLesson: 'Identificar é o primeiro passo da preservação: sem metadados, o documento perde seu contexto e sua voz.'
      },
      {
        id: 'p1-opt-b',
        title: 'Guardar tudo em caixas sem etiqueta',
        description: 'Colocar tudo misturado em caixas de papelão e só abrir quando alguém pedir um documento específico.',
        isOptimal: false,
        feedback: 'Essa atitude gera desorganização e faz com que documentos valiosos fiquem perdidos no esquecimento.',
        pedagogicalLesson: 'Acervos desorganizados impedem a pesquisa e aumentam o risco de perdas acidentais.'
      },
      {
        id: 'p1-opt-c',
        title: 'Catalogar apenas documentos oficiais de prefeitos',
        description: 'Ignorar cartas de moradores, desenhos de crianças e fotos de festas populares.',
        isOptimal: false,
        feedback: 'A história comunitária é feita por todas as pessoas. Privilegiar apenas governantes exclui a memória popular.',
        pedagogicalLesson: 'A história é plural: fontes de grupos sub-representados e cotidianas têm imenso valor historiográfico.'
      }
    ]
  },
  {
    id: 'plan-2-conservacao',
    domainName: '2. Conservação Física dos Originais',
    icon: 'ShieldCheck',
    dilemma: 'A sala física de guarda tem variação de temperatura, luz solar nas janelas e risco de insetos. Qual a política de conservação preventiva?',
    options: [
      {
        id: 'p2-opt-a',
        title: 'Gestão Ambiental Preventiva e Materiais Livres de Ácido',
        description: 'Instalar cortinas blackout contra raios UV, controle de umidade relativa (45-55%), caixas polionda/alcalinas neutras e limpeza a seco periódica sem produtos químicos agressivos.',
        isOptimal: true,
        feedback: 'Perfeito! A conservação preventiva é a forma mais eficaz e econômica de prolongar a vida útil de documentos e fotografias.',
        pedagogicalLesson: 'Evitar o dano antes que ele ocorra é a regra de ouro da preservação física.'
      },
      {
        id: 'p2-opt-b',
        title: 'Plastificar todos os documentos e passar fita adesiva nos cantos',
        description: 'Cobrir cada papel com plástico fundido a quente e colar fita nas bordas.',
        isOptimal: false,
        feedback: 'Plastificação e fitas adesivas são intervenções destrutivas que danificam para sempre a celulose do papel.',
        pedagogicalLesson: 'Toda intervenção deve respeitar a reversibilidade e a inércia química dos materiais.'
      },
      {
        id: 'p2-opt-c',
        title: 'Lavar todo o acervo com água sanitária semanalmente',
        description: 'Desinfetar o papel com esponja úmida e cloro para matar qualquer bactéria.',
        isOptimal: false,
        feedback: 'Água e cloro desmancham as fibras e desbotam tintas imediatamente.',
        pedagogicalLesson: 'Higienização de acervos históricos só deve ser feita a seco, com trinchas de cerdas macias e aspiradores com filtro especial.'
      }
    ]
  },
  {
    id: 'plan-3-digitalizacao',
    domainName: '3. Digitalização Responsável',
    icon: 'Scan',
    dilemma: 'A equipe vai digitalizar 5.000 fotos e documentos. O que fazer com os originais e qual padrão técnico adotar?',
    options: [
      {
        id: 'p3-opt-a',
        title: 'Digitalização em Alta Resolução (TIFF/RAW) e Guarda Cuidadosa dos Originais',
        description: 'Digitalizar em padrão de preservação (mínimo 300-600 DPI) em formato sem perdas, criar cópias leves para acesso público e continuar guardando os originais com todo zelo.',
        isOptimal: true,
        feedback: 'Sensacional! Digitalizar NÃO substitui o original. A matriz física e a cópia digital cumprem papéis complementares.',
        pedagogicalLesson: 'A digitalização amplia o acesso e protege o original do manuseio excessivo, mas o original físico deve ser preservado.'
      },
      {
        id: 'p3-opt-b',
        title: 'Digitalizar com câmera de baixa qualidade e picar os papéis originais na guilhotina',
        description: 'Jogar fora todas as cartas e fotos originais no lixo reciclado para esvaziar as gavetas.',
        isOptimal: false,
        feedback: 'Destruir os originais após escanear é um erro trágico que apaga a materialidade, a textura e a prova histórica real.',
        pedagogicalLesson: 'Originais históricos são insubstituíveis; a digitalização não autoriza o descarte de patrimônio.'
      },
      {
        id: 'p3-opt-c',
        title: 'Tirar foto rápida com reflexo de flash e salvar tudo em um único arquivo do Word',
        description: 'Sem controle de foco, resolução ou metadados associados.',
        isOptimal: false,
        feedback: 'Imagens com flash e baixa resolução perdem detalhes e dificultam a pesquisa futura.',
        pedagogicalLesson: 'A digitalização de acervos segue padrões técnicos para capturar a integridade visual da fonte.'
      }
    ]
  },
  {
    id: 'plan-4-backup',
    domainName: '4. Política de Cópias de Segurança (Backup 3-2-1)',
    icon: 'HardDrive',
    dilemma: 'Como blindar o acervo digital contra queima de computadores, ataques de vírus e falhas humanas?',
    options: [
      {
        id: 'p4-opt-a',
        title: 'Estratégia 3-2-1 com Cópias em Suportes Diferentes e Nuvem Criptografada',
        description: 'Manter 3 cópias do acervo, armazenadas em 2 mídias diferentes (ex: servidor local e HD externo desconectado), com 1 cópia externa em nuvem segura com verificação de integridade periódica (Checksum).',
        isOptimal: true,
        feedback: 'Excepcional! A regra 3-2-1 é o padrão ouro internacional de segurança e preservação de dados digitais.',
        pedagogicalLesson: 'A redundância de dados é a única garantia contra a falha de discos e obsolescência de mídias.'
      },
      {
        id: 'p4-opt-b',
        title: 'Deixar todos os arquivos apenas na Área de Trabalho do computador da recepção',
        description: 'Sem nenhuma cópia externa, pois o computador é novo.',
        isOptimal: false,
        feedback: 'Computadores quebram, sofrem picos de energia e podem ser infectados por vírus. Sem backup, a perda é total.',
        pedagogicalLesson: 'Ponto único de falha é uma vulnerabilidade grave em gestão de arquivos.'
      },
      {
        id: 'p4-opt-c',
        title: 'Salvar tudo em um disquete antigo e guardar no bolso da jaqueta',
        description: 'Confiar em mídias obsoletas e de baixa capacidade.',
        isOptimal: false,
        feedback: 'Disquetes magnéticos perdem dados facilmente com calor e campos magnéticos.',
        pedagogicalLesson: 'A preservação digital exige mídias modernas e verificações constantes de integridade.'
      }
    ]
  },
  {
    id: 'plan-5-acessibilidade',
    domainName: '5. Acessibilidade Universal e Transcrições',
    icon: 'Eye',
    dilemma: 'Como garantir que o Centro de Memória seja verdadeiramente acessível para todas as pessoas, incluindo pessoas com deficiência?',
    options: [
      {
        id: 'p5-opt-a',
        title: 'Audiodescrição, Transcrições Paleográficas, Legendas e Plataforma Acessível (WCAG)',
        description: 'Fornecer audiodescrição para fotos e objetos, legendas sincronizadas para vídeos, transcrições textuais integrais de áudios e manuscritos, navegação por teclado e alto contraste.',
        isOptimal: true,
        feedback: 'Brilhante! O direito à memória é um direito humano fundamental que deve abraçar a todas as pessoas sem qualquer barreira.',
        pedagogicalLesson: 'Acessibilidade não é favor: é princípio democrático para que a história pertença a todo o povo.'
      },
      {
        id: 'p5-opt-b',
        title: 'Disponibilizar os arquivos apenas em imagens não pesquisáveis sem nenhum texto alternativo',
        description: 'Deixar que cada pessoa se vire para tentar entender o que está nas imagens.',
        isOptimal: false,
        feedback: 'Isso exclui pessoas cegas, surdas ou com dificuldades de leitura, construindo muros invisíveis.',
        pedagogicalLesson: 'Arquivos públicos devem derrubar barreiras físicas e digitais de comunicação.'
      },
      {
        id: 'p5-opt-c',
        title: 'Cobrar ingressos caros para quem precisar de audiodescrição ou transcrição',
        description: 'Transformar a acessibilidade em um serviço pago opcional.',
        isOptimal: false,
        feedback: 'Cobrar por recursos de acessibilidade é discriminatório e ilegal.',
        pedagogicalLesson: 'Acessibilidade é parte intrínseca do serviço público de memória e cultura.'
      }
    ]
  },
  {
    id: 'plan-6-etica',
    domainName: '6. Ética, Consentimento e Protagonismo Comunitário',
    icon: 'HeartHandshake',
    dilemma: 'Como construir a gestão do acervo garantindo respeito às comunidades tradicionais e aos direitos humanos?',
    options: [
      {
        id: 'p6-opt-a',
        title: 'Gestão Compartilhada, Termos de Consentimento e Salvaguarda Territorial',
        description: 'Adotar Termos de Consentimento Livre e Esclarecido, respeitar a privacidade e a sacralidade de rituais, consultar conselhos comunitários sobre acesso e manter os bens culturais em diálogo com seus territórios.',
        isOptimal: true,
        feedback: 'Insuperável! A memória viva ganha potência quando feita de forma colaborativa, ética, participativa e respeitosa.',
        pedagogicalLesson: 'Preservação de memória é ato de amor, cidadania e respeito às pessoas e às suas identidades culturais.'
      },
      {
        id: 'p6-opt-b',
        title: 'Expor histórias secretas e rituais sagrados na internet sem autorização para viralizar',
        description: 'Priorizar visualizações nas redes sociais em vez do respeito às pessoas retratadas.',
        isOptimal: false,
        feedback: 'Violar a privacidade e desrespeitar tradições sagradas causa danos profundos às comunidades.',
        pedagogicalLesson: 'A ética e a dignidade humana estão acima da curiosidade ou do engajamento digital.'
      },
      {
        id: 'p6-opt-c',
        title: 'Não devolver objetos emprestados e proibir a comunidade de entrar no centro',
        description: 'Afastar os moradores do espaço de memória.',
        isOptimal: false,
        feedback: 'Um centro de memória sem a comunidade vira um museu morto e sem afeto.',
        pedagogicalLesson: 'A comunidade é a verdadeira guardiã e protagonista de sua própria história.'
      }
    ]
  }
];
