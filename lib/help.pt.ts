import type { HelpArticle } from "./help";

/**
 * GENERATED from lib/help.ts by the translation job (Claude, strict style
 * guide: idiomatic, no em dashes, product names, prices and UI labels
 * matched to the app's own pt strings). Slugs match the English articles
 * one to one so hreflang works. Regenerate with .test-dist/translate-help.mts
 * in the app repo; do not hand-edit facts here, edit help.ts and rerun.
 */
export const HELP_ARTICLES_PT: HelpArticle[] = [
  {
    "slug": "redesign-a-powerpoint",
    "category": "redesign",
    "title": "Como redesenhar um PowerPoint com o PitchBoost",
    "metaDescription": "Envie um .pptx, aponte o PitchBoost para o seu site e receba a apresentação redesenhada na sua marca em poucos minutos. Passo a passo, com o que acontece ao seu conteúdo.",
    "answer": "Para redesenhar um PowerPoint no PitchBoost, escolha \"Redesenhar uma apresentação\" depois de fazer login, envie o .pptx ou um PDF da apresentação (até 50 MB e 75 slides), informe o site da sua empresa para que ele capture seu logo e cores, e inicie a reconstrução. A apresentação reconstruída chega em cerca de 2 a 5 minutos como uma apresentação web que você pode editar, compartilhar como link, baixar como PowerPoint ou PDF, ou abrir no Google Slides. O conteúdo dos slides é mantido; o layout, a tipografia, o espaçamento e a marca são reconstruídos.",
    "steps": [
      {
        "title": "Faça login e escolha \"Redesenhar uma apresentação\"",
        "body": "Crie uma conta gratuita ou faça login. A primeira tela de uma conta nova já pede a apresentação; depois disso, é o cartão \"Redesenhar uma apresentação\" no Início. Se você chegou de uma página de redesign neste site, já aterrissa lá automaticamente."
      },
      {
        "title": "Envie o .pptx ou PDF",
        "body": "Arraste o arquivo PowerPoint, ou um PDF da apresentação, ou clique para procurar. São aceitos arquivos de até 50 MB e 75 slides. Usuários de Keynote e Google Slides devem exportar para .pptx primeiro (um clique no menu em qualquer um dos apps)."
      },
      {
        "title": "Informe o site da sua empresa",
        "body": "O PitchBoost escaneia por cerca de 15 segundos e captura seu logo, cores da marca, fontes e tom de voz. Não tem site? Deixe o campo em branco. Se ele capturou o logo errado, você pode adicionar o certo ao lado da sua primeira apresentação pronta, e a qualquer momento no kit de marca."
      },
      {
        "title": "Decida o que fazer com uma apresentação longa",
        "body": "Se a apresentação tem mais slides do que seu plano abre, o PitchBoost a reconstrói mesmo assim e bloqueia os slides extras até você desbloquear, ou você pode escolher condensá-la para caber. A maioria das apresentações abaixo do limite pula esta etapa."
      },
      {
        "title": "Inicie a reconstrução e aguarde, ou saia",
        "body": "No Início, clique na seta da caixa de prompt; na primeira tela de uma conta nova, clique em \"Criar minha apresentação\". A reconstrução geralmente leva de 2 a 5 minutos, incluindo uma revisão de qualidade. Você pode assistir os slides chegarem ou fechar a aba: o PitchBoost envia por email um link para a apresentação finalizada."
      },
      {
        "title": "Revise, edite, compartilhe",
        "body": "Abra qualquer slide no editor para escrever nele, arrastar o que quiser ou pedir uma mudança à IA, publique a apresentação como um link não listado, ou baixe como PowerPoint ou PDF ou abra no Google Slides na tela de compartilhamento."
      }
    ],
    "sections": [
      {
        "heading": "O que muda e o que não muda",
        "paragraphs": [
          "O conteúdo de cada slide é preservado: títulos, texto do corpo, números, valores de gráficos e estrutura voltada ao apresentador. O que é reconstruído é tudo visual: layout, hierarquia, tipografia, cor, espaçamento e imagens, tudo na marca capturada do seu site.",
          "Slides densos são reestruturados em vez de encolhidos. Uma parede de bullets se torna um layout que combina com seu conteúdo (etapas, uma comparação, uma grade). Uma verificação de fatos compara a apresentação reconstruída com o seu original."
        ]
      },
      {
        "heading": "Limites de slides por plano",
        "paragraphs": [
          "O plano Free abre os primeiros 10 slides de uma apresentação, Starter até 25 e Pro até 60. Uma apresentação mais longa é reconstruída mesmo assim (até 20 slides no plano Free) com os slides extras bloqueados, ou pode ser condensada para caber antes da reconstrução começar. A tela de compartilhamento mostra quais slides estão bloqueados e como abri-los."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Funciona com arquivos .ppt?",
        "a": "Envie .pptx. Abra um .ppt legado no PowerPoint e use Salvar Como para convertê-lo; nada é perdido."
      },
      {
        "q": "Posso redesenhar apenas alguns slides?",
        "a": "A reconstrução roda na apresentação inteira. Depois, cada slide é editável, e você pode regenerar ou restaurar slides individuais no editor."
      },
      {
        "q": "Quanto custa?",
        "a": "O plano Free inclui uma apresentação com IA por mês, até 10 slides, com um pequeno selo PitchBoost, e os downloads em PowerPoint, PDF e Google Slides são grátis. Starter custa $7 por mês para até 25 slides e sem selo; Pro custa $29 por mês para até 60 slides e domínios personalizados."
      }
    ],
    "related": [
      "google-slides-and-keynote",
      "slide-limits-by-plan",
      "download-powerpoint-or-pdf",
      "how-long-does-a-deck-take"
    ],
    "updated": "2026-12-28"
  },
  {
    "slug": "google-slides-and-keynote",
    "category": "redesign",
    "title": "Como redesenhar apresentações do Google Slides ou Keynote",
    "metaDescription": "O PitchBoost lê arquivos PowerPoint e PDF. Exporte sua apresentação do Google Slides ou Keynote para PowerPoint em um passo, envie e receba redesenhada com sua marca.",
    "answer": "O PitchBoost aceita arquivos PowerPoint (.pptx) e PDF, e tanto o Google Slides quanto o Keynote exportam para .pptx em um passo com texto, imagens e gráficos intactos. Exporte o arquivo, envie para o PitchBoost e o redesenho funciona exatamente como funciona para uma apresentação PowerPoint.",
    "steps": [
      {
        "title": "Google Slides: Arquivo > Fazer o download > Microsoft PowerPoint (.pptx)",
        "body": "O download é uma cópia completa da apresentação. Anotações do apresentador e gráficos vêm junto, vídeos incorporados não."
      },
      {
        "title": "Keynote: Arquivo > Exportar para > PowerPoint",
        "body": "Mantenha as configurações padrão. O Keynote converte seus layouts e texto para objetos PowerPoint que o PitchBoost pode ler."
      },
      {
        "title": "Envie o .pptx para o PitchBoost",
        "body": "Faça login, escolha \"Redesenhar uma apresentação\" e solte o arquivo exportado. Depois adicione seu site para que a reconstrução use sua marca."
      }
    ],
    "sections": [
      {
        "heading": "Voltando para o Google Slides ou Keynote depois",
        "paragraphs": [
          "Na tela de compartilhamento, a linha Google Slides, em Baixar, salva uma cópia editável da apresentação no seu Google Drive, pronta para abrir no Google Slides (na primeira vez, o Google pede sua permissão). Para o Keynote, baixe o PowerPoint editável: o Keynote abre .pptx diretamente. Cada palavra continua editável. O link da apresentação web também funciona sozinho, sem nenhum app."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Minhas fontes do Google Slides vão sobreviver?",
        "a": "O redesenho substitui as fontes da apresentação pela tipografia da sua marca, obtida do seu site, então as fontes originais não são necessárias."
      },
      {
        "q": "Posso enviar um PDF?",
        "a": "Sim. Envie um PDF da apresentação do mesmo jeito: o PitchBoost lê cada página, inclusive gráficos, tabelas e slides que são só imagens, e a reconstrói na sua marca. Um PDF protegido por senha precisa ser desbloqueado antes."
      }
    ],
    "related": [
      "redesign-a-powerpoint",
      "download-powerpoint-or-pdf",
      "brand-from-your-website"
    ],
    "updated": "2026-11-10"
  },
  {
    "slug": "slide-limits-by-plan",
    "category": "redesign",
    "title": "Quantos slides o PitchBoost reconstrói em cada plano",
    "metaDescription": "Free abre os primeiros 10 slides de um deck, Starter até 25, Pro e Business até 60. Um deck mais longo é reconstruído mesmo assim: os slides extras ficam bloqueados até você desbloquear.",
    "answer": "O plano gratuito abre os primeiros 10 slides de um deck, Starter até 25, e Pro e Business até 60. Um deck mais longo é reconstruído mesmo assim, até 20 slides no plano gratuito: os slides além do seu limite ficam prontos, mas bloqueados. Eles abrem com um plano ou com um pagamento único para aquele deck (US$ 9 para decks de até 25 slides, US$ 19 até 60). Se preferir um deck mais curto, o PitchBoost pode condensá-lo para caber no seu limite. Os primeiros 10 slides também têm download grátis, em PowerPoint, PDF ou Google Slides.",
    "sections": [
      {
        "heading": "Os limites",
        "paragraphs": [
          "Free: os primeiros 10 slides de cada deck ficam abertos, um deck pode ter até 20 slides, um deck com IA por mês. Starter ($7 por mês): até 25 slides. Pro ($29 por mês) e Business ($79 por mês): até 60 slides. O limite se aplica ao deck que o PitchBoost produz, não ao arquivo que você envia: você pode enviar um deck de 45 slides em qualquer plano. O próprio arquivo pode ter até 75 slides."
        ]
      },
      {
        "heading": "Slides bloqueados, ou um deck mais curto",
        "paragraphs": [
          "Quando um deck ultrapassa o seu limite, o PitchBoost o reconstrói mesmo assim. Os slides dentro do seu limite ficam abertos; os demais também ficam prontos e aparecem desfocados, com um cadeado. O link gratuito mostra os slides abertos para qualquer pessoa, e todos os slides a partir do momento em que você desbloqueia. No plano gratuito, os slides abertos também têm download grátis, em PowerPoint, PDF ou Google Slides, com um pequeno selo. Os demais são desbloqueados na tela de compartilhamento, com um plano cujo limite cubra o deck ou com um pagamento único para aquele deck, que também traz o download do deck inteiro e remove o selo.",
          "Prefere um deck mais curto? Antes da geração você pode escolher condensá-lo para o seu limite. Condensar mantém a história e reescreve slides para caber, o que combina com um pitch: a maioria dos bons pitch decks tem de 10 a 15 slides. Mantenha todos os slides quando o deck é uma sequência (um módulo de treinamento, um processo passo a passo) onde a ordem importa mais que a extensão."
        ]
      },
      {
        "heading": "Decks muito longos",
        "paragraphs": [
          "O PitchBoost aceita PowerPoints de até 75 slides e lê os primeiros 60, então um deck de 70 slides no Pro volta com no máximo 60 slides. No plano gratuito um deck vai até 20 slides: de um arquivo mais longo o PitchBoost reconstrói os primeiros 20, ou você faz upgrade antes e ele reconstrói até o limite do seu plano. Um arquivo com mais de 75 slides é recusado no envio, com um aviso explicando o motivo. Divida decks muito longos em módulos e reconstrua cada um."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Os slides bloqueados abrem quando faço upgrade?",
        "a": "Sim, na hora: eles já estão prontos. Um deck que foi condensado, ou cortado em 20 slides no plano gratuito, é diferente: após fazer upgrade, abra o negócio e execute a reconstrução novamente; a tela de compartilhamento tem um botão para isso."
      },
      {
        "q": "O limite se aplica também a novos decks?",
        "a": "Sim. Um deck criado a partir de um briefing usa o mesmo limite de slides por plano."
      },
      {
        "q": "Um deck condensado conta como um deck completo?",
        "a": "Sim. Uma reconstrução é uma apresentação com IA, com preço pelo tamanho: 100 créditos até 10 slides, mais 8 por slide a partir daí."
      }
    ],
    "related": [
      "redesign-a-powerpoint",
      "credits-and-plans",
      "download-powerpoint-or-pdf"
    ],
    "updated": "2026-12-22"
  },
  {
    "slug": "download-powerpoint-or-pdf",
    "category": "output",
    "title": "Como baixar sua apresentação como PowerPoint ou PDF",
    "metaDescription": "Baixe uma apresentação como PowerPoint editável, PowerPoint com aparência exata ou PDF, grátis até 10 slides. Onde estão os botões e qual arquivo escolher.",
    "answer": "Abra a tela de compartilhamento da apresentação e use os botões de download: \"Baixar PowerPoint\" fornece um .pptx com aparência exata onde cada slide é uma imagem da apresentação web, \"PowerPoint editável\" fornece um .pptx com a mesma aparência da apresentação web, com cada palavra como uma caixa de texto real do PowerPoint que você pode alterar, e \"PDF\" fornece uma página por slide. No plano gratuito, os primeiros 10 slides de uma apresentação têm download grátis, com um pequeno selo do PitchBoost em cada um. Os planos pagos baixam a apresentação inteira e sem selo, assim como um pagamento único por uma apresentação (US$ 9 até 25 slides, US$ 19 até 60).",
    "steps": [
      {
        "title": "Abra a apresentação",
        "body": "No seu painel, abra o negócio e clique na apresentação. A tela de compartilhamento mostra a prévia com os controles de download e publicação ao lado."
      },
      {
        "title": "Escolha o arquivo que você precisa",
        "body": "PowerPoint editável para tudo que você vai continuar trabalhando. PowerPoint com aparência exata quando a apresentação precisa ficar idêntica à versão web na máquina de outra pessoa. PDF para anexos de e-mail e impressão."
      },
      {
        "title": "Aguarde o arquivo",
        "body": "O botão mostra \"Preparando\" enquanto o arquivo é renderizado, geralmente alguns segundos. O download inicia automaticamente."
      }
    ],
    "sections": [
      {
        "heading": "Editável versus aparência exata",
        "paragraphs": [
          "O PowerPoint editável tem a aparência da apresentação web: cada palavra é uma caixa de texto real do PowerPoint que você pode editar, mover ou mudar de estilo, e quase todas as caixas e painéis são formas reais cujo preenchimento, contorno e tamanho você pode alterar. O restante do design de cada slide (fotos, desenhos e gráficos) vem como uma imagem por trás. O arquivo leva dentro as fontes da apresentação, então o PowerPoint a mostra igual em um computador que nunca as teve. O arquivo de aparência exata é pixel a pixel idêntico porque cada slide é uma única imagem de alta resolução, o que também significa que o texto dele não pode ser editado. Em caso de dúvida, pegue os dois; depois que os downloads de uma apresentação estão liberados, cada arquivo não custa nada a mais."
        ]
      },
      {
        "heading": "O selo",
        "paragraphs": [
          "No plano gratuito, cada slide carrega um pequeno selo \"Powered by PitchBoost\", inclusive no link ao vivo. O Starter ($7 por mês) remove o selo de todas as apresentações e exportações, e você também pode removê-lo de uma única apresentação com uma compra única de US$ 9 na tela de compartilhamento, que também libera todos os slides de uma apresentação mais longa, downloads incluídos."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Posso baixar grátis uma apresentação com mais de 10 slides?",
        "a": "Sim, os primeiros 10 slides, em PowerPoint, PDF ou Google Slides, com um pequeno selo em cada um. A apresentação inteira vem com um plano pago ou com um pagamento único para aquela apresentação."
      },
      {
        "q": "Posso baixar sem publicar?",
        "a": "Sim. Downloads funcionam em um rascunho privado. Publicar só importa para o link web."
      },
      {
        "q": "As fontes estão incorporadas no PowerPoint editável?",
        "a": "Sim. O PowerPoint editável leva as fontes da apresentação dentro do arquivo, então fica igual em um computador que não as tem instaladas. O arquivo de aparência exata nunca precisou delas, porque seus slides são imagens."
      },
      {
        "q": "Existe exportação para Google Slides?",
        "a": "Sim. Na tela de compartilhamento, a linha Google Slides, em Baixar, salva uma cópia editável da apresentação no seu Google Drive, pronta para abrir no Google Slides. Funciona como os downloads em PowerPoint e PDF: os primeiros 10 slides grátis, e uma apresentação mais longa inteira com um plano pago ou um pagamento único."
      }
    ],
    "related": [
      "share-a-deck-link",
      "google-slides-and-keynote",
      "credits-and-plans"
    ],
    "updated": "2026-12-22"
  },
  {
    "slug": "share-a-deck-link",
    "category": "sharing",
    "title": "Como compartilhar uma apresentação por link e ver quem abriu",
    "metaDescription": "Toda apresentação finalizada tem um link não listado. Envie para um prospect e seja notificado no momento em que ele abrir. O que o link rastreia, em todos os planos.",
    "answer": "Uma apresentação finalizada é publicada automaticamente: abra a tela de compartilhamento dela e clique em \"Copiar link\". O link não é listado (qualquer pessoa com ele pode visualizar; ninguém pode encontrá-lo de outra forma). Quando um prospect abre o link, o PitchBoost envia um email para você. Todos os planos mostram quais slides cada visualizador leu e por quanto tempo.",
    "steps": [
      {
        "title": "Copie o link",
        "body": "Quando uma apresentação termina de ser gerada, o PitchBoost a publica como um link não listado. Na tela de compartilhamento, clique em \"Copiar link\". Uma apresentação que você tornou privada mostra \"Publicar e copiar link\" no lugar."
      },
      {
        "title": "Envie o link ou adicione destinatários",
        "body": "Cole o link em qualquer lugar. Para rastreamento nominal, adicione destinatários no negócio: cada um recebe um link privado para que você saiba exatamente quem abriu o quê."
      },
      {
        "title": "Acompanhe o negócio",
        "body": "Você recebe um email no momento em que a apresentação é aberta. A página do negócio mostra cada visita, com o tempo por slide e quais slides foram pulados."
      },
      {
        "title": "Tire do ar quando quiser",
        "body": "\"Tornar privada\" na tela de compartilhamento interrompe o funcionamento do link até você publicar novamente."
      }
    ],
    "sections": [
      {
        "heading": "A sala de negócios",
        "paragraphs": [
          "O link abre uma página que contém a apresentação mais qualquer outra coisa que você anexou ao negócio (um resumo, um Q&A). Os visualizadores podem fazer uma pergunta na página; ela chega na sua caixa de entrada com o email deles, se deixaram um. Um visualizador vê a apresentação, nunca suas anotações ou o resto da sua conta."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Posso usar meu próprio domínio para o link?",
        "a": "Domínios personalizados estão incluídos no Pro e Business. Free e Starter compartilham links em app.pitchboost.ai."
      },
      {
        "q": "Preciso do email do visualizador para rastreá-lo?",
        "a": "Não. Cada abertura é rastreada no próprio link. Adicionar destinatários dá a cada pessoa seu próprio link para que as análises sejam nominais."
      },
      {
        "q": "O link expira?",
        "a": "Não. Ele funciona até você tornar a apresentação privada ou excluir o negócio."
      }
    ],
    "related": [
      "download-powerpoint-or-pdf",
      "credits-and-plans",
      "redesign-a-powerpoint"
    ],
    "updated": "2026-11-25"
  },
  {
    "slug": "connect-chatgpt",
    "category": "assistants",
    "title": "Como usar o PitchBoost no ChatGPT",
    "metaDescription": "Adicione o plugin do PitchBoost ao ChatGPT, faça login uma vez e peça para redesenhar uma apresentação anexada ou criar uma nova. Funciona em contas gratuitas do ChatGPT.",
    "answer": "O PitchBoost é um plugin do diretório de plugins do ChatGPT e funciona em contas gratuitas do ChatGPT. Adicione o plugin, faça login no PitchBoost uma vez (uma conta gratuita basta) e depois converse com o ChatGPT normalmente: anexe um .pptx e diga \"deixe isto com cara profissional\", ou descreva a apresentação de que você precisa. O ChatGPT envia o trabalho ao PitchBoost e responde com um link para a apresentação finalizada; abra-a no PitchBoost para ver a prévia completa e baixar o PowerPoint e o PDF.",
    "open": {
      "where": "chatgpt",
      "label": "Abrir o PitchBoost no ChatGPT"
    },
    "steps": [
      {
        "title": "Adicione o plugin do PitchBoost",
        "body": "No ChatGPT, abra o diretório de plugins, procure por PitchBoost e adicione o plugin. Ele está disponível nas contas gratuitas do ChatGPT e também nos planos pagos."
      },
      {
        "title": "Faça login no PitchBoost",
        "body": "Na primeira vez que você usa, o ChatGPT abre uma janela de login do PitchBoost. Faça login ou crie uma conta gratuita. Você só faz isso uma vez; o ChatGPT lembra da conexão."
      },
      {
        "title": "Anexe uma apresentação e peça",
        "body": "Em um chat, anexe seu .pptx (Google Slides e Keynote exportam para .pptx em um passo) e diga o que você quer: \"redesenhe isto na nossa marca\", \"deixe minha apresentação da aula com cara profissional\" ou descreva uma apresentação nova do zero. Os redesenhos usam a marca salva na sua conta do PitchBoost."
      },
      {
        "title": "Abra a apresentação no PitchBoost",
        "body": "Alguns minutos depois, o ChatGPT responde com o link. Clique em \"Open the deck in PitchBoost\" para ver a prévia completa, baixar o PowerPoint editável ou um PDF e compartilhar o link rastreado."
      }
    ],
    "sections": [
      {
        "heading": "O que o ChatGPT pode fazer com o PitchBoost",
        "paragraphs": [
          "Reconstruir uma apresentação que você anexar, verificar se uma reconstrução terminou, criar uma nova apresentação a partir de um briefing, listar suas apresentações recentes, obter o link de uma delas e publicar um rascunho. Ele também pode fazer uma apresentação de exemplo antes de você fazer login, com um selo, que você pode resgatar depois.",
          "Ele não pode alterar seu plano, excluir nada nem ver apresentações fora da sua conta. Reconstruções e novas apresentações usam a mesma cota mensal do app: uma apresentação por mês no plano gratuito, de até 10 slides."
        ]
      },
      {
        "heading": "Se você preferir usar o endereço MCP",
        "paragraphs": [
          "O plugin roda no servidor MCP do PitchBoost. Desenvolvedores que quiserem conectar outro cliente MCP manualmente podem usar https://app.pitchboost.ai/api/mcp com uma chave de API; o artigo sobre o Claude tem os detalhes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "O plugin funciona em uma conta gratuita do ChatGPT?",
        "a": "Sim. Adicione-o pelo diretório de plugins, como qualquer outro plugin. Uma conta gratuita do PitchBoost também funciona: uma apresentação por mês, e as de até 10 slides têm download grátis em PowerPoint ou PDF."
      },
      {
        "q": "Para onde vai a apresentação reconstruída?",
        "a": "Para a sua conta do PitchBoost, em um negócio com o nome da apresentação. O link que o ChatGPT fornece abre a apresentação diretamente; de lá você pode editar, baixar e compartilhar como qualquer outra apresentação."
      },
      {
        "q": "O conteúdo da minha apresentação é enviado ao PitchBoost?",
        "a": "Sim, o conteúdo dos slides que o ChatGPT extrai é enviado ao PitchBoost para reconstruir a apresentação e fica armazenado na sua conta com o resultado. A política de privacidade explica a retenção e a exclusão."
      }
    ],
    "related": [
      "connect-claude",
      "redesign-a-powerpoint",
      "credits-and-plans"
    ],
    "updated": "2026-12-22"
  },
  {
    "slug": "connect-claude",
    "category": "assistants",
    "title": "Como usar o PitchBoost no Claude",
    "metaDescription": "Adicione o PitchBoost pelo diretório de conectores do Claude, faça login e peça ao Claude para redesenhar uma apresentação ou criar uma nova. Os passos para claude.ai e Claude Code.",
    "answer": "O PitchBoost está no diretório de conectores do Claude. Abra a página dele, clique em Conectar, faça login no PitchBoost ou crie uma conta gratuita e peça ao Claude para redesenhar uma apresentação que você anexar ou para criar uma nova. O Claude passa o trabalho para o PitchBoost e retorna o link para a apresentação finalizada. Funciona em todos os planos do Claude, inclusive no Free.",
    "open": {
      "where": "claude",
      "label": "Abrir o PitchBoost no Claude"
    },
    "steps": [
      {
        "title": "Abra o PitchBoost no diretório do Claude",
        "body": "Acesse claude.ai/directory/connectors/pitchboost ou procure por PitchBoost no diretório de conectores, a partir de claude.ai/customize/connectors. Em um plano Team ou Enterprise, um proprietário da organização o adiciona uma única vez para todos, em Configurações da organização, Conectores. Depois disso, cada pessoa só precisa se conectar."
      },
      {
        "title": "Conecte sua conta",
        "body": "Clique em Conectar ou Adicionar, conforme a sua versão do Claude. Uma janela de login do PitchBoost abre: faça login ou crie uma conta gratuita. O Claude mantém a conexão e, de tempos em tempos, pede que você faça login de novo."
      },
      {
        "title": "Peça uma apresentação",
        "body": "Em um chat, clique no botão + e confira se o PitchBoost está ativado, em Conectores ou em Plugins. Anexe um .pptx e diga \"reconstrua isso na nossa marca\", ou descreva o prospecto e a oferta e peça uma apresentação de vendas. O Claude retorna com o link quando estiver pronto."
      }
    ],
    "sections": [
      {
        "heading": "Adicionar pelo endereço",
        "paragraphs": [
          "Se o seu Claude não mostrar o diretório, adicione o PitchBoost como conector personalizado: em claude.ai/customize/connectors, clique em Adicionar e depois em Adicionar conector personalizado, cole https://app.pitchboost.ai/api/mcp como URL e clique em Continuar. Dê o nome PitchBoost, deixe as opções de login como o Claude as definiu e clique em Adicionar. O plano Free permite um conector personalizado."
        ]
      },
      {
        "heading": "Claude Code e outros clientes MCP",
        "paragraphs": [
          "No Claude Code, adicione com o CLI (claude mcp add --transport http pitchboost https://app.pitchboost.ai/api/mcp), depois execute claude mcp login pitchboost e complete o login na janela do navegador que abre.",
          "Qualquer outro cliente que fala MCP sobre Streamable HTTP pode usar o mesmo endereço com uma chave de API. Crie a sua no PitchBoost, em Configurações, Chaves de API, e faça o cliente enviá-la em um cabeçalho Authorization: a palavra Bearer, um espaço e a chave."
        ]
      },
      {
        "heading": "O que o Claude pode fazer com o PitchBoost",
        "paragraphs": [
          "Reconstruir uma apresentação enviada, verificar o status da reconstrução até estar pronta, criar uma nova apresentação a partir de um briefing, listar suas apresentações recentes, buscar uma por id e reativar o link de uma apresentação privada. Ele trabalha na sua própria conta do PitchBoost, então você faz login primeiro; uma conta gratuita basta. Nada do que ele faz é destrutivo, e ele nunca altera seu plano.",
          "Uma reconstrução parte do texto dos seus slides. As imagens do arquivo não são aproveitadas, então adicione-as de novo no editor do PitchBoost."
        ]
      }
    ],
    "faqs": [
      {
        "q": "O PitchBoost está no diretório de conectores do Claude?",
        "a": "Sim, desde 22 de dezembro de 2026. A página dele é claude.ai/directory/connectors/pitchboost. Os conectores do diretório funcionam em todos os planos do Claude, inclusive no Free."
      },
      {
        "q": "Usa meus créditos?",
        "a": "Sim, o mesmo que no app: uma reconstrução ou uma nova apresentação custa 100 créditos até 10 slides, mais 8 por slide a partir daí. Listar e buscar apresentações é gratuito. Os créditos do plano gratuito cobrem uma apresentação por mês, e uma de até 10 slides tem download grátis em PowerPoint ou PDF."
      }
    ],
    "related": [
      "connect-chatgpt",
      "redesign-a-powerpoint",
      "credits-and-plans"
    ],
    "updated": "2026-12-22"
  },
  {
    "slug": "credits-and-plans",
    "category": "account",
    "title": "Como funcionam os créditos e os planos",
    "metaDescription": "Todo plano tem créditos mensais: até 10 slides custam 100 créditos e cada slide além de 10 soma 8. O que cada plano inclui, o que renova todo mês e como comprar mais.",
    "answer": "Todo plano do PitchBoost inclui uma cota mensal de créditos, e cada ação de IA tem um preço fixo: uma apresentação (nova ou reconstruída) de até 10 slides custa 100 créditos, cada slide além de 10 soma 8 (4 no novo motor de apresentações), uma imagem com IA custa 10, uma edição de slide 10, uma edição da apresentação inteira 50, uma varredura de site 10 (no Free, a primeira não custa nada). O Free inclui 150 créditos por mês (uma apresentação), o Starter 300, o Pro 1.500 e o Business 4.400. Os créditos do plano renovam todo mês; os créditos comprados em um pacote extra (planos pagos) passam para o mês seguinte. No app você vê a porcentagem da sua cota já usada, nunca um valor corrente em dólares.",
    "sections": [
      {
        "heading": "Os planos",
        "paragraphs": [
          "Free: 150 créditos por mês, um negócio, apresentações de até 10 slides com um pequeno selo, um link ao vivo compartilhável com análises completas dos visualizadores e modelos salvos. Os downloads em PowerPoint, PDF e Google Slides estão incluídos, com o selo. Não precisa de cartão.",
          "Starter, $7 por mês: mais créditos de IA, 300 por mês, negócios ilimitados, apresentações de até 25 slides, sem selo em lugar nenhum, fotos com IA nas suas apresentações, downloads em PowerPoint, PDF e Google Slides, pacotes extras.",
          "Pro, $29 por mês: ainda mais créditos de IA, 1.500 por mês, apresentações de até 60 slides, domínios personalizados, acesso à API e ao MCP.",
          "Business, $79 por mês: nossa maior cota de créditos de IA, 4.400 por mês, exportação de análises e envio a partir do seu próprio domínio.",
          "Análises completas dos visualizadores, modelos salvos e colegas de equipe estão em todos os planos, inclusive no Free, sem custo por pessoa. Todos compartilham os créditos de IA do espaço de trabalho.",
          "A cobrança anual é mais barata: Starter $70 por ano (cerca de $5,83 por mês), Pro $24 e Business $66 por mês no pagamento anual."
        ]
      },
      {
        "heading": "Quanto custa uma apresentação",
        "paragraphs": [
          "Uma apresentação tem preço pelo tamanho, por esta lista, sem orçamento antes de ser criada: até 10 slides são 100 créditos; cada slide além de 10 custa mais 8 (4 no novo motor de apresentações, em Configurações); cada imagem com IA, 10. Documentos anexados estão incluídos até cerca de 10 páginas de texto e depois somam cerca de 1 crédito por página.",
          "Quando uma apresentação começa, os créditos do tamanho esperado ficam reservados, e o valor se ajusta ao que ela entrega: se ela sair menor, a diferença volta para você. Uma apresentação de 24 slides custa 212 créditos; uma de 60 slides, 500. Se faltar crédito, a mensagem diz quanto a apresentação precisa e quanto você ainda tem."
        ]
      },
      {
        "heading": "Acúmulo e pacotes",
        "paragraphs": [
          "Os créditos do plano renovam todo mês, em todos os planos, e os não usados não passam para o mês seguinte. Os créditos que você compra em um pacote passam. Pacotes extras de 200 ($5), 700 ($15) e 1.900 ($40) créditos estão disponíveis nos planos pagos e nunca expiram enquanto você for assinante."
        ]
      },
      {
        "heading": "O que é gratuito",
        "paragraphs": [
          "Verificação de fatos, extração de gráficos, publicação, compartilhamento, consulta às análises e download de arquivos nunca custam créditos. Só a geração por IA custa. No plano Free, a primeira varredura do seu site também é grátis."
        ]
      }
    ],
    "faqs": [
      {
        "q": "O que acontece quando meus créditos acabam?",
        "a": "As ações de IA ficam pausadas até o próximo período, ou até o momento em que você compra um pacote ou faz upgrade. Tudo o que já foi gerado continua disponível; downloads e links continuam funcionando."
      },
      {
        "q": "Como mudo ou cancelo meu plano?",
        "a": "No app, abra Configurações e vá até \"Plano e cobrança\". As mudanças valem na hora; ao cancelar, você mantém o plano pago até o fim do período que já pagou."
      },
      {
        "q": "A IA pode criar fotos para a minha apresentação?",
        "a": "Sim, em todos os planos pagos. Peça ao descrever a apresentação (\"com fotos realistas de cada clima\") e entram até cinco, cada uma feita para o seu slide. No editor, peça uma para o slide em que você está. As suas próprias fotos entram em todos os planos, inclusive no Free, e para mostrar uma pessoa real, o seu escritório ou o seu produto elas são o único caminho: uma foto com IA não consegue."
      },
      {
        "q": "Posso remover o selo sem assinatura?",
        "a": "Sim. A tela de compartilhamento oferece uma remoção única para aquela apresentação. O Starter remove o selo de todas as apresentações."
      }
    ],
    "related": [
      "slide-limits-by-plan",
      "download-powerpoint-or-pdf",
      "share-a-deck-link"
    ],
    "updated": "2026-12-29"
  },
  {
    "slug": "how-long-does-a-deck-take",
    "category": "redesign",
    "title": "Quanto tempo leva uma apresentação e o que fazer enquanto espera",
    "metaDescription": "Uma reconstrução ou apresentação nova geralmente leva de 2 a 5 minutos incluindo a revisão de qualidade. Você pode fechar a aba: PitchBoost envia um link por email quando estiver pronta.",
    "answer": "Uma reconstrução ou apresentação nova geralmente leva de 2 a 5 minutos, incluindo uma revisão de qualidade e checagem de fatos que executam após os slides serem rascunhados. Você não precisa esperar na página: feche a aba e PitchBoost envia um link por email para a apresentação finalizada, com uma prévia e download em PowerPoint. A apresentação também aparece no seu painel assim que estiver pronta.",
    "sections": [
      {
        "heading": "O que acontece durante esses minutos",
        "paragraphs": [
          "Primeiro PitchBoost lê seu arquivo e marca capturada e rascunha cada slide; o primeiro rascunho aparece na tela em um ou dois minutos. Então um revisor aperta layouts e textos, uma passagem de crítica verifica a apresentação contra seu original em busca de qualquer coisa inventada ou omitida, e imagens são geradas onde o design pede. Apresentações mais longas e apresentações com muitos gráficos levam mais tempo."
        ]
      },
      {
        "heading": "Se parecer travada",
        "paragraphs": [
          "Atualize a página; a tela de progresso retoma do estado atual. Se dez minutos passarem sem rascunho, a reconstrução falhou e nenhum crédito é cobrado. Tente novamente, e se falhar duas vezes envie um email para support@pitchboost.ai com o link do negócio para que possamos examinar o arquivo exato."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Vou receber um email mesmo no plano gratuito?",
        "a": "Sim. Toda conta recebe o email de apresentação pronta, no idioma em que o app estava configurado quando a apresentação foi criada."
      },
      {
        "q": "Posso começar outra apresentação enquanto uma está gerando?",
        "a": "Em planos pagos, sim. O plano Free inclui um negócio, então finalize a primeira apresentação antes de começar outra."
      }
    ],
    "related": [
      "redesign-a-powerpoint",
      "download-powerpoint-or-pdf",
      "share-a-deck-link"
    ],
    "updated": "2026-11-10"
  },
  {
    "slug": "brand-from-your-website",
    "category": "redesign",
    "title": "Como o PitchBoost captura sua marca e como alterá-la",
    "metaDescription": "O PitchBoost captura seu logo, cores, fontes e tom do seu site em cerca de 15 segundos. Como verificar, substituir o logo e adicionar imagens de produtos.",
    "answer": "O PitchBoost captura sua marca do seu site: insira o endereço e uma varredura de 15 segundos captura seu logo, cores da marca, fontes e tom de voz. Ao lado da sua primeira apresentação pronta, você pode substituir o logo, escolher outra cor ou adicionar imagens, e o kit de marca guarda seu logo e suas cores para todas as próximas. O redesign é construído a partir dessa marca, não de um modelo, então a apresentação fica com a cara da sua empresa em vez de parecer uma ferramenta de slides.",
    "steps": [
      {
        "title": "Insira seu site",
        "body": "Cole o endereço da sua página inicial no campo \"Seu site\" da primeira tela de uma conta nova. Depois, faça isso no kit de marca, em \"Ler no nosso site\". O PitchBoost busca a página, lê seus serviços e proposta de valor, e extrai cores, fontes e o logo."
      },
      {
        "title": "Verifique a marca capturada",
        "body": "O kit de marca, em \"Marca e biblioteca\" no menu, mostra o que foi encontrado. Se o logo estiver errado (um selo de parceiro, um ícone em vez do logotipo), envie o seu ali em PNG ou SVG. Na sua primeira apresentação, você também pode fazer isso ao lado dos slides prontos, em \"Deixe com a sua cara\"."
      },
      {
        "title": "Adicione imagens se você tiver",
        "body": "Insira fotos de produtos, retratos ou capturas de tela. Elas são a maior melhoria na aparência de uma apresentação. Qualquer imagem que não se encaixe no layout gerado é mantida nos recursos de marca do negócio para uso no editor."
      }
    ],
    "sections": [
      {
        "heading": "Ainda não tem site",
        "paragraphs": [
          "Deixe o campo do site em branco e conte em poucas palavras o que o seu negócio faz. O PitchBoost escolhe uma paleta e uma tipografia que combinem com ele, e você pode enviar um logo manualmente."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Posso alterar as cores depois que a apresentação for gerada?",
        "a": "Sim, no editor, por slide ou para toda a apresentação. A próxima apresentação para a mesma empresa reutiliza a marca corrigida."
      },
      {
        "q": "Ele copia texto do meu site para a apresentação?",
        "a": "Para um rebuild, não: o conteúdo vem dos seus slides carregados. O site é usado para marca e contexto. Para uma nova apresentação construída a partir de um briefing, o posicionamento do seu site informa o texto."
      }
    ],
    "related": [
      "redesign-a-powerpoint",
      "google-slides-and-keynote",
      "how-long-does-a-deck-take"
    ],
    "updated": "2026-12-28"
  },
  {
    "slug": "crm-workflow-decks",
    "category": "integrations",
    "title": "Como criar apresentações a partir dos fluxos de trabalho do seu CRM",
    "metaDescription": "Instale o PitchBoost no seu CRM, conecte a conta do PitchBoost que paga as apresentações e adicione a etapa Create PitchBoost deck a qualquer fluxo de trabalho. O que fica no contato, como o link passa para as próximas etapas e os dois gatilhos.",
    "answer": "Para criar apresentações a partir dos fluxos de trabalho do seu CRM, instale o PitchBoost na subconta pelo link de instalação, conecte na página que se abre a conta do PitchBoost que pagará as apresentações e adicione a etapa Create PitchBoost deck a qualquer fluxo. A etapa responde na hora com o link da apresentação, a apresentação fica pronta em cerca de dois a quatro minutos e o link é gravado no campo PitchBoost deck do contato e em uma nota. Dois gatilhos, Deck ready e Deck viewed, iniciam os fluxos de acompanhamento.",
    "steps": [
      {
        "title": "Instale o PitchBoost no seu CRM",
        "body": "Abra o link de instalação que você recebeu (ou a página do PitchBoost no marketplace de aplicativos do seu CRM), clique em Install, escolha as subcontas e conceda as permissões solicitadas. O PitchBoost pede acesso apenas a contatos, campos personalizados, oportunidades, dados da localização e fluxos de trabalho."
      },
      {
        "title": "Conecte a conta do PitchBoost que paga",
        "body": "Após a instalação, abre-se uma página do PitchBoost perguntando a qual conta do PitchBoost as apresentações serão cobradas. Entre (uma conta gratuita serve) e clique em Connect. As apresentações criadas por qualquer fluxo das contas instaladas usam a cota dessa conta."
      },
      {
        "title": "Confira a página do PitchBoost no menu à esquerda",
        "body": "Dentro da subconta, o menu à esquerda agora tem uma entrada PitchBoost. Ela mostra Connected com o nome da conta, lista as apresentações criadas a partir de fluxos e tem as opções Disconnect e Remove."
      },
      {
        "title": "Adicione a etapa Create PitchBoost deck a um fluxo",
        "body": "No editor de fluxos, adicione uma ação, abra a aba Apps e escolha Create PitchBoost deck. Escolha o tipo (apresentação ou folha de vendas de uma página), escreva um briefing curto como \"Comece pelo preço\" e deixe os campos de empresa e site do prospect mapeados para a empresa e o site do contato, a menos que queira substituí-los."
      },
      {
        "title": "Use o link da apresentação nas próximas etapas",
        "body": "A etapa devolve deck_url imediatamente. Adicione-o ao e-mail, SMS ou tarefa seguinte; o link abre uma página provisória enquanto a apresentação é construída e a apresentação pronta quando termina. A etapa também devolve status (building, not_linked ou error) e deck_title, então um fluxo pode se ramificar se uma execução falhar."
      },
      {
        "title": "Inicie acompanhamentos a partir dos dois gatilhos",
        "body": "Crie um fluxo com o gatilho Deck ready para enviar a apresentação quando estiver pronta e outro com Deck viewed para fazer o acompanhamento quando o prospect a abrir. Deck viewed dispara no máximo uma vez a cada dez minutos por apresentação."
      }
    ],
    "sections": [
      {
        "heading": "O que fica no contato",
        "paragraphs": [
          "Quando a construção termina, o PitchBoost grava o link da apresentação em um campo personalizado chamado PitchBoost deck (criado no primeiro uso) e adiciona uma nota no contato com o link e o título. A apresentação também aparece na página do PitchBoost no menu à esquerda.",
          "A apresentação é construída a partir do nome da empresa e do site do contato e do seu briefing. Se o contato não tiver site, o PitchBoost trabalha só com o nome da empresa e o briefing, então uma frase sobre o que você vende e quem é o contato faz diferença de verdade."
        ]
      },
      {
        "heading": "Cobrança e limites",
        "paragraphs": [
          "As apresentações são construídas e hospedadas pelo PitchBoost e cobradas da conta do PitchBoost que você conectou: uma conta gratuita inclui uma apresentação por mês e os planos pagos acrescentam mais. Seu CRM pode contar etapas de fluxo de aplicativos instalados como execuções premium e cobrá-las à parte depois da cota gratuita.",
          "Se a etapa responder com status not_linked, ninguém conectou ainda uma conta do PitchBoost a essa subconta nem à agência: abra a página do PitchBoost no menu à esquerda e clique em Connect."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Várias subcontas podem compartilhar uma conta do PitchBoost?",
        "a": "Sim. Quando o aplicativo é instalado para a agência inteira, cada subconta cobra da conta do PitchBoost conectada pela agência, a menos que essa subconta conecte a sua própria, que tem prioridade."
      },
      {
        "q": "A apresentação muda quando o contato muda?",
        "a": "Não. Uma apresentação é construída uma vez com os dados do contato no momento em que a etapa roda. Rode a etapa de novo para criar outra; o campo e a nota do contato são atualizados com a mais recente."
      },
      {
        "q": "Qual é a diferença entre Disconnect e Remove?",
        "a": "Disconnect mantém o aplicativo instalado, mas desvincula a conta do PitchBoost, então as etapas respondem not_linked até alguém conectar de novo. Remove desinstala o aplicativo da subconta, e os fluxos que ainda contêm suas etapas as pulam."
      },
      {
        "q": "Posso baixar as apresentações?",
        "a": "Sim. Toda apresentação abre no PitchBoost, onde pode ser editada e baixada como PowerPoint, PDF ou Google Slides como qualquer outra apresentação do PitchBoost."
      }
    ],
    "related": [
      "share-a-deck-link",
      "download-powerpoint-or-pdf",
      "credits-and-plans"
    ],
    "updated": "2026-10-20"
  },
];
