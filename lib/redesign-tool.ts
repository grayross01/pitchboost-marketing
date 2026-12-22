import type { Locale } from "./locales";

/**
 * The free redesign tool (/tools/powerpoint-redesign) in every language: the
 * words of the page, and those of the box that takes the file
 * (components/marketing/redesign-tool). The app does the work
 * (/api/public/redesign); it refuses in English with a code beside it, and the
 * box says the same thing in the page's language (`errors`).
 *
 * {n} and {total} are numbers of slides, {file} the file's name. In the Arabic a
 * left-to-right mark stands before ".pptx", or its dot lands on the other side.
 */
export type RedesignError =
  | "no_file" | "not_pptx" | "unreadable" | "locked" | "too_many_slides" | "no_text" | "too_large"
  | "hour_limit" | "day_limit" | "full_today" | "busy" | "failed" | "unknown" | "unreachable";

export interface RedesignBoxStrings {
  drop: string;
  choose: string;
  another: string;
  websiteLabel: string;
  websitePlaceholder: string;
  websiteHint: string;
  button: string;
  note: string;
  shrinking: string;
  sending: string;
  building: string;
  reading: string;
  brand: string;
  layout: string;
  slideNow: string;
  leave: string;
  copy: string;
  copied: string;
  before: string;
  after: string;
  done: string;
  firstOf: string;
  keep: string;
  open: string;
  again: string;
  keepNote: string;
  longer: string;
  frameTitle: string;
  untitled: string;
  errors: Record<RedesignError, string>;
}

export interface RedesignToolCopy {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  navLabel: string;
  eyebrow: string;
  h1: string;
  sub: string;
  howLabel: string;
  howTitle: string;
  how: Array<{ title: string; body: string }>;
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  box: RedesignBoxStrings;
}

const en: RedesignToolCopy = {
  metaTitle: "Free PowerPoint Redesign, No Sign-Up | PitchBoost",
  metaDescription: "Drop a .pptx and get the whole deck back redesigned, up to 10 slides, in your own words, pictures and colors. Free, with no account; a free account downloads the PowerPoint.",
  ogTitle: "Redesign your PowerPoint for free",
  navLabel: "Free PowerPoint redesign",
  eyebrow: "Free tool, no account",
  h1: "Redesign your PowerPoint for free",
  sub: "Drop a .pptx and the whole deck comes back redesigned, up to 10 slides. Your words, your pictures, your colors, in the order you had them. It takes about two minutes.",
  howLabel: "How it works",
  howTitle: "Same slides. Better clothes.",
  how: [
    { title: "The words stay yours", body: "Each slide keeps its text and its place in the order. What changes is the layout, the type and how each point is shown." },
    { title: "It looks like you", body: "Give your website and the deck takes its logo, colors and fonts. Give nothing and it takes the ones already in your file." },
    { title: "Your pictures come along", body: "Photos, screenshots and charts go back on the slides they came from. The clip art stays home." },
    { title: "Then use it", body: "Share the link right away. Keep the deck in a free account to change anything on it and download the PowerPoint." },
  ],
  faqTitle: "Questions people ask",
  faqs: [
    { q: "Is it really free, with no account?", a: "Yes. No account, no email, no card. You get the whole redesigned deck at a link you can share, three times a day." },
    { q: "Do I get a PowerPoint back?", a: "Keep the deck in a free account and it downloads as a PowerPoint, free up to 10 slides, with a small PitchBoost badge on each slide. A paid plan takes the badge off." },
    { q: "My deck has more than 10 slides. What happens?", a: "The first 10 are redesigned. For the rest, upload the file with an account: plans for longer decks start at $7 a month." },
    { q: "Does it change what my slides say?", a: "It is told to leave your words as you wrote them and change only the design. Read it through before you present, as you would with anything that matters." },
    { q: "How does it know my brand?", a: "From your website, if you give one: logo, colors and fonts. Otherwise from the file itself. If your file uses PowerPoint's standard look, the design is chosen to suit the subject." },
    { q: "Which files work?", a: "PowerPoint .pptx. From Google Slides or Keynote, export to PowerPoint first. A heavy file is fine: its pictures are made smaller in your browser before it is sent." },
    { q: "What happens to my file?", a: "It is read and not stored. The new deck and its pictures stay at their link for 7 days, then they are deleted, unless you keep the deck in an account. Nothing is used to train AI." },
  ],
  ctaTitle: "Doing this more than once?",
  ctaBody: "A free account remembers your brand, keeps your decks and lets you change every slide. Your first deck each month is free.",
  ctaButton: "Create a free account",
  box: {
    drop: "Drop your .pptx here",
    choose: "or choose a file",
    another: "Choose another file",
    websiteLabel: "Your website (optional)",
    websitePlaceholder: "acme.com",
    websiteHint: "We take the logo, colors and fonts from it. Without one, we use what is in your file.",
    button: "Redesign my deck",
    note: "Your file is read, not stored. The new deck stays at its own link for 7 days.",
    shrinking: "Making the pictures small enough to send",
    sending: "Sending {file}",
    building: "Redesigning your deck",
    reading: "Reading your slides",
    brand: "Finding your colors and logo",
    layout: "Laying out the first slide",
    slideNow: "Slide {n} of {total}",
    leave: "About two minutes. You can leave this page: the deck will be at this link.",
    copy: "Copy the link",
    copied: "Copied",
    before: "Before",
    after: "After",
    done: "Here it is, {total} slides",
    firstOf: "Here it is, the first {n} of your {total} slides",
    keep: "Keep it and get the PowerPoint",
    open: "Open it full screen",
    again: "Redesign another",
    keepNote: "Keeping it takes a free account. Then you can edit it and download it as a PowerPoint, with a small PitchBoost badge. The link by itself works for 7 days.",
    longer: "For all {total}, upload the file with an account. Plans for longer decks start at $7 a month.",
    frameTitle: "Your redesigned deck",
    untitled: "Slide {n}",
    errors: {
      no_file: "Choose a PowerPoint first.",
      not_pptx: "That needs to be a .pptx. From Google Slides or Keynote, export to PowerPoint first.",
      unreadable: "We couldn't open that file. Save it as a .pptx from PowerPoint, Keynote or Google Slides and try again.",
      locked: "That file has a password, or is in the old .ppt format. Save it as a .pptx without one and try again.",
      too_many_slides: "That file is longer than we can open here. Save the slides you want redesigned as a file of their own.",
      no_text: "We couldn't find enough words on those slides. They may be pictures in a format we can't read.",
      too_large: "That file is too heavy to send, even with its pictures made smaller. Save a copy without the video or the largest pictures and try again.",
      hour_limit: "That's a lot of files in one hour from this connection. Try again in a little while.",
      day_limit: "That's three free redesigns today from this connection. A free account makes more, and keeps them.",
      full_today: "Today's free redesigns are all taken. A free account does the same thing, with no daily limit like this one.",
      busy: "The tool is busy right now. Try again in a few minutes.",
      failed: "This one didn't work out, and it doesn't count as one of today's three. Try again, or try another file.",
      unknown: "That redesign is no longer here. They are kept for 7 days.",
      unreachable: "We couldn't reach PitchBoost just now. Check your connection and try again.",
    },
  },
};

const es: RedesignToolCopy = {
  metaTitle: "Rediseña tu PowerPoint gratis, sin registro | PitchBoost",
  metaDescription: "Sube un .pptx y recibe la presentación entera rediseñada, hasta 10 diapositivas, con tus palabras, tus imágenes y tus colores. Gratis y sin cuenta; con una cuenta gratis descargas el PowerPoint.",
  ogTitle: "Rediseña tu PowerPoint gratis",
  navLabel: "Rediseño de PowerPoint gratis",
  eyebrow: "Herramienta gratis, sin cuenta",
  h1: "Rediseña tu PowerPoint gratis",
  sub: "Suelta un .pptx y la presentación entera vuelve rediseñada, hasta 10 diapositivas. Tus palabras, tus imágenes y tus colores, en el mismo orden. Tarda unos dos minutos.",
  howLabel: "Cómo funciona",
  howTitle: "Las mismas diapositivas. Mejor vestidas.",
  how: [
    { title: "Las palabras siguen siendo tuyas", body: "Cada diapositiva conserva su texto y su lugar. Lo que cambia es la composición, la tipografía y la forma de mostrar cada idea." },
    { title: "Se parece a ti", body: "Danos tu sitio web y la presentación toma su logo, colores y tipografías. Si no, toma los que ya están en tu archivo." },
    { title: "Tus imágenes vienen también", body: "Fotos, capturas y gráficos vuelven a las diapositivas de donde salieron. El clip art se queda en casa." },
    { title: "Y a usarla", body: "Comparte el enlace al momento. Guarda la presentación en una cuenta gratis para cambiar lo que quieras y descargar el PowerPoint." },
  ],
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿De verdad es gratis y sin cuenta?", a: "Sí. Sin cuenta, sin correo y sin tarjeta. Recibes la presentación entera rediseñada en un enlace que puedes compartir, tres veces al día." },
    { q: "¿Me devuelve un PowerPoint?", a: "Guarda la presentación en una cuenta gratis y se descarga como PowerPoint, gratis hasta 10 diapositivas, con una pequeña insignia de PitchBoost en cada una. Un plan de pago la quita." },
    { q: "Mi presentación tiene más de 10 diapositivas. ¿Qué pasa?", a: "Se rediseñan las 10 primeras. Para el resto, sube el archivo con una cuenta: los planes para presentaciones más largas empiezan en 7 $ al mes." },
    { q: "¿Cambia lo que dicen mis diapositivas?", a: "Tiene la instrucción de dejar tus palabras como las escribiste y cambiar solo el diseño. Léela antes de presentar, como harías con cualquier cosa importante." },
    { q: "¿Cómo sabe cuál es mi marca?", a: "Por tu sitio web, si lo das: logo, colores y tipografías. Si no, por el propio archivo. Si tu archivo usa el aspecto estándar de PowerPoint, el diseño se elige según el tema." },
    { q: "¿Qué archivos sirven?", a: "PowerPoint .pptx. Desde Google Slides o Keynote, exporta primero a PowerPoint. Un archivo pesado no es problema: sus imágenes se reducen en tu navegador antes de enviarlo." },
    { q: "¿Qué pasa con mi archivo?", a: "Se lee y no se guarda. La nueva presentación y sus imágenes quedan en su enlace 7 días y luego se borran, salvo que la guardes en una cuenta. Nada se usa para entrenar IA." },
  ],
  ctaTitle: "¿Vas a hacerlo más de una vez?",
  ctaBody: "Una cuenta gratis recuerda tu marca, guarda tus presentaciones y te deja cambiar cada diapositiva. La primera de cada mes es gratis.",
  ctaButton: "Crear una cuenta gratis",
  box: {
    drop: "Suelta aquí tu .pptx",
    choose: "o elige un archivo",
    another: "Elegir otro archivo",
    websiteLabel: "Tu sitio web (opcional)",
    websitePlaceholder: "acme.com",
    websiteHint: "De ahí tomamos el logo, los colores y las tipografías. Sin sitio web, usamos lo que haya en tu archivo.",
    button: "Rediseñar mi presentación",
    note: "Tu archivo se lee, no se guarda. La nueva presentación queda en su propio enlace 7 días.",
    shrinking: "Reduciendo las imágenes para poder enviarlas",
    sending: "Enviando {file}",
    building: "Rediseñando tu presentación",
    reading: "Leyendo tus diapositivas",
    brand: "Buscando tus colores y tu logo",
    layout: "Componiendo la primera diapositiva",
    slideNow: "Diapositiva {n} de {total}",
    leave: "Unos dos minutos. Puedes salir de esta página: la presentación estará en este enlace.",
    copy: "Copiar el enlace",
    copied: "Copiado",
    before: "Antes",
    after: "Después",
    done: "Aquí está, {total} diapositivas",
    firstOf: "Aquí están las primeras {n} de tus {total} diapositivas",
    keep: "Guardarla y obtener el PowerPoint",
    open: "Abrir a pantalla completa",
    again: "Rediseñar otra",
    keepNote: "Para guardarla hace falta una cuenta gratis. Así puedes editarla y descargarla como PowerPoint, con una pequeña insignia de PitchBoost. El enlace solo funciona 7 días.",
    longer: "Para las {total}, sube el archivo con una cuenta. Los planes para presentaciones más largas empiezan en 7 $ al mes.",
    frameTitle: "Tu presentación rediseñada",
    untitled: "Diapositiva {n}",
    errors: {
      no_file: "Elige primero un PowerPoint.",
      not_pptx: "Tiene que ser un .pptx. Desde Google Slides o Keynote, exporta primero a PowerPoint.",
      unreadable: "No pudimos abrir ese archivo. Guárdalo como .pptx desde PowerPoint, Keynote o Google Slides e inténtalo de nuevo.",
      locked: "Ese archivo tiene contraseña o está en el antiguo formato .ppt. Guárdalo como .pptx sin contraseña e inténtalo de nuevo.",
      too_many_slides: "Ese archivo es más largo de lo que podemos abrir aquí. Guarda en un archivo aparte las diapositivas que quieras rediseñar.",
      no_text: "No encontramos suficiente texto en esas diapositivas. Puede que sean imágenes en un formato que no podemos leer.",
      too_large: "Ese archivo pesa demasiado para enviarlo, incluso con las imágenes reducidas. Guarda una copia sin el video o sin las imágenes más grandes e inténtalo de nuevo.",
      hour_limit: "Son muchos archivos en una hora desde esta conexión. Inténtalo de nuevo dentro de un rato.",
      day_limit: "Ya van tres rediseños gratis hoy desde esta conexión. Una cuenta gratis hace más, y los guarda.",
      full_today: "Los rediseños gratis de hoy se agotaron. Una cuenta gratis hace lo mismo, sin un límite diario como este.",
      busy: "La herramienta está ocupada en este momento. Inténtalo de nuevo en unos minutos.",
      failed: "Este no salió, y no cuenta como uno de los tres de hoy. Inténtalo de nuevo o prueba con otro archivo.",
      unknown: "Ese rediseño ya no está aquí. Se guardan 7 días.",
      unreachable: "No pudimos conectar con PitchBoost. Revisa tu conexión e inténtalo de nuevo.",
    },
  },
};

const pt: RedesignToolCopy = {
  metaTitle: "Refaça o design do seu PowerPoint grátis, sem cadastro | PitchBoost",
  metaDescription: "Envie um .pptx e receba a apresentação inteira com um novo design, até 10 slides, com suas palavras, suas imagens e suas cores. Grátis e sem conta; com uma conta grátis você baixa o PowerPoint.",
  ogTitle: "Refaça o design do seu PowerPoint grátis",
  navLabel: "Redesign de PowerPoint grátis",
  eyebrow: "Ferramenta grátis, sem conta",
  h1: "Refaça o design do seu PowerPoint grátis",
  sub: "Solte um .pptx e a apresentação inteira volta com um novo design, até 10 slides. Suas palavras, suas imagens e suas cores, na mesma ordem. Leva uns dois minutos.",
  howLabel: "Como funciona",
  howTitle: "Os mesmos slides. Mais bem vestidos.",
  how: [
    { title: "As palavras continuam suas", body: "Cada slide mantém o texto e o lugar na ordem. O que muda é o layout, a tipografia e o jeito de mostrar cada ideia." },
    { title: "Fica com a sua cara", body: "Informe seu site e a apresentação usa o logo, as cores e as fontes dele. Sem site, ela usa o que já está no seu arquivo." },
    { title: "Suas imagens vêm junto", body: "Fotos, capturas de tela e gráficos voltam para os slides de onde saíram. O clip-art fica em casa." },
    { title: "Aí é só usar", body: "Compartilhe o link na hora. Guarde a apresentação em uma conta grátis para mudar o que quiser e baixar o PowerPoint." },
  ],
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "É grátis mesmo, sem conta?", a: "Sim. Sem conta, sem e-mail, sem cartão. Você recebe a apresentação inteira refeita em um link que pode compartilhar, três vezes por dia." },
    { q: "Recebo um PowerPoint de volta?", a: "Guarde a apresentação em uma conta grátis e ela baixa como PowerPoint, grátis até 10 slides, com um pequeno selo do PitchBoost em cada slide. Um plano pago tira o selo." },
    { q: "Minha apresentação tem mais de 10 slides. E aí?", a: "Os 10 primeiros são refeitos. Para o resto, envie o arquivo com uma conta: os planos para apresentações mais longas começam em US$ 7 por mês." },
    { q: "Ele muda o que meus slides dizem?", a: "A instrução é deixar suas palavras como você escreveu e mudar só o design. Leia antes de apresentar, como faria com qualquer coisa importante." },
    { q: "Como ele sabe qual é a minha marca?", a: "Pelo seu site, se você informar: logo, cores e fontes. Senão, pelo próprio arquivo. Se o arquivo usa o visual padrão do PowerPoint, o design é escolhido de acordo com o assunto." },
    { q: "Quais arquivos funcionam?", a: "PowerPoint .pptx. Do Google Slides ou do Keynote, exporte primeiro para PowerPoint. Arquivo pesado não é problema: as imagens são reduzidas no seu navegador antes do envio." },
    { q: "O que acontece com o meu arquivo?", a: "Ele é lido e não é armazenado. A nova apresentação e as imagens ficam no link por 7 dias e depois são apagadas, a menos que você a guarde em uma conta. Nada é usado para treinar IA." },
  ],
  ctaTitle: "Vai fazer isso mais de uma vez?",
  ctaBody: "Uma conta grátis lembra da sua marca, guarda suas apresentações e deixa você mudar cada slide. A primeira de cada mês é grátis.",
  ctaButton: "Criar uma conta grátis",
  box: {
    drop: "Solte seu .pptx aqui",
    choose: "ou escolha um arquivo",
    another: "Escolher outro arquivo",
    websiteLabel: "Seu site (opcional)",
    websitePlaceholder: "acme.com.br",
    websiteHint: "Dele tiramos o logo, as cores e as fontes. Sem site, usamos o que estiver no seu arquivo.",
    button: "Refazer minha apresentação",
    note: "Seu arquivo é lido, não armazenado. A nova apresentação fica em um link próprio por 7 dias.",
    shrinking: "Reduzindo as imagens para o envio",
    sending: "Enviando {file}",
    building: "Refazendo sua apresentação",
    reading: "Lendo seus slides",
    brand: "Procurando suas cores e seu logo",
    layout: "Montando o primeiro slide",
    slideNow: "Slide {n} de {total}",
    leave: "Uns dois minutos. Você pode sair desta página: a apresentação estará neste link.",
    copy: "Copiar o link",
    copied: "Copiado",
    before: "Antes",
    after: "Depois",
    done: "Aqui está, {total} slides",
    firstOf: "Aqui estão os primeiros {n} dos seus {total} slides",
    keep: "Guardar e baixar o PowerPoint",
    open: "Abrir em tela cheia",
    again: "Refazer outra",
    keepNote: "Para guardar é preciso uma conta grátis. Aí você pode editar e baixar como PowerPoint, com um pequeno selo do PitchBoost. O link sozinho funciona por 7 dias.",
    longer: "Para os {total}, envie o arquivo com uma conta. Os planos para apresentações mais longas começam em US$ 7 por mês.",
    frameTitle: "Sua apresentação refeita",
    untitled: "Slide {n}",
    errors: {
      no_file: "Escolha um PowerPoint primeiro.",
      not_pptx: "Precisa ser um .pptx. Do Google Slides ou do Keynote, exporte primeiro para PowerPoint.",
      unreadable: "Não conseguimos abrir esse arquivo. Salve como .pptx no PowerPoint, no Keynote ou no Google Slides e tente de novo.",
      locked: "Esse arquivo tem senha ou está no antigo formato .ppt. Salve como .pptx sem senha e tente de novo.",
      too_many_slides: "Esse arquivo é mais longo do que conseguimos abrir aqui. Salve em um arquivo separado os slides que você quer refazer.",
      no_text: "Não encontramos texto suficiente nesses slides. Talvez sejam imagens em um formato que não conseguimos ler.",
      too_large: "Esse arquivo é pesado demais para enviar, mesmo com as imagens reduzidas. Salve uma cópia sem o vídeo ou sem as imagens maiores e tente de novo.",
      hour_limit: "São muitos arquivos em uma hora nesta conexão. Tente de novo daqui a pouco.",
      day_limit: "Já foram três redesigns grátis hoje nesta conexão. Uma conta grátis faz mais, e guarda todos.",
      full_today: "Os redesigns grátis de hoje acabaram. Uma conta grátis faz a mesma coisa, sem um limite diário como este.",
      busy: "A ferramenta está ocupada agora. Tente de novo em alguns minutos.",
      failed: "Este não deu certo, e não conta como um dos três de hoje. Tente de novo ou com outro arquivo.",
      unknown: "Esse redesign não está mais aqui. Eles ficam guardados por 7 dias.",
      unreachable: "Não conseguimos falar com o PitchBoost agora. Confira sua conexão e tente de novo.",
    },
  },
};

const fr: RedesignToolCopy = {
  metaTitle: "Refaire un PowerPoint gratuitement, sans compte | PitchBoost",
  metaDescription: "Déposez un .pptx et récupérez toute la présentation redessinée, jusqu'à 10 diapositives, avec vos mots, vos images et vos couleurs. Gratuit et sans compte ; avec un compte gratuit, vous téléchargez le PowerPoint.",
  ogTitle: "Refaites votre PowerPoint gratuitement",
  navLabel: "Refonte de PowerPoint gratuite",
  eyebrow: "Outil gratuit, sans compte",
  h1: "Refaites votre PowerPoint gratuitement",
  sub: "Déposez un .pptx et toute la présentation revient redessinée, jusqu'à 10 diapositives. Vos mots, vos images, vos couleurs, dans le même ordre. Comptez deux minutes environ.",
  howLabel: "Comment ça marche",
  howTitle: "Les mêmes diapositives. Mieux habillées.",
  how: [
    { title: "Les mots restent les vôtres", body: "Chaque diapositive garde son texte et sa place. Ce qui change, c'est la mise en page, la typographie et la façon de montrer chaque idée." },
    { title: "Elle vous ressemble", body: "Donnez votre site et la présentation reprend son logo, ses couleurs et ses polices. Sinon, elle reprend celles de votre fichier." },
    { title: "Vos images suivent", body: "Photos, captures et graphiques retournent sur les diapositives d'où ils viennent. Les cliparts restent à la maison." },
    { title: "Et maintenant, servez-vous-en", body: "Partagez le lien tout de suite. Gardez la présentation dans un compte gratuit pour modifier ce que vous voulez et télécharger le PowerPoint." },
  ],
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "C'est vraiment gratuit, sans compte ?", a: "Oui. Sans compte, sans e-mail, sans carte. Vous recevez toute la présentation redessinée sur un lien à partager, trois fois par jour." },
    { q: "Est-ce que je récupère un PowerPoint ?", a: "Gardez la présentation dans un compte gratuit et elle se télécharge en PowerPoint, gratuitement jusqu'à 10 diapositives, avec un petit badge PitchBoost sur chacune. Une offre payante retire le badge." },
    { q: "Ma présentation dépasse 10 diapositives. Que se passe-t-il ?", a: "Les 10 premières sont refaites. Pour la suite, importez le fichier avec un compte : les offres pour les présentations plus longues commencent à 7 $ par mois." },
    { q: "Est-ce que ça change ce que disent mes diapositives ?", a: "L'outil a pour consigne de laisser vos mots tels que vous les avez écrits et de ne changer que le design. Relisez avant de présenter, comme pour tout ce qui compte." },
    { q: "Comment connaît-il ma marque ?", a: "Par votre site, si vous le donnez : logo, couleurs et polices. Sinon, par le fichier lui-même. Si votre fichier a l'aspect standard de PowerPoint, le design est choisi selon le sujet." },
    { q: "Quels fichiers fonctionnent ?", a: "PowerPoint .pptx. Depuis Google Slides ou Keynote, exportez d'abord en PowerPoint. Un fichier lourd ne pose pas de problème : ses images sont réduites dans votre navigateur avant l'envoi." },
    { q: "Que devient mon fichier ?", a: "Il est lu, pas conservé. La nouvelle présentation et ses images restent 7 jours à leur lien, puis elles sont supprimées, sauf si vous la gardez dans un compte. Rien ne sert à entraîner une IA." },
  ],
  ctaTitle: "Vous allez recommencer ?",
  ctaBody: "Un compte gratuit retient votre marque, garde vos présentations et vous laisse modifier chaque diapositive. La première de chaque mois est gratuite.",
  ctaButton: "Créer un compte gratuit",
  box: {
    drop: "Déposez votre .pptx ici",
    choose: "ou choisissez un fichier",
    another: "Choisir un autre fichier",
    websiteLabel: "Votre site (facultatif)",
    websitePlaceholder: "acme.fr",
    websiteHint: "Nous y prenons le logo, les couleurs et les polices. Sans site, nous utilisons ce qui est dans votre fichier.",
    button: "Refaire ma présentation",
    note: "Votre fichier est lu, pas conservé. La nouvelle présentation reste 7 jours à son propre lien.",
    shrinking: "Réduction des images avant l'envoi",
    sending: "Envoi de {file}",
    building: "Refonte de votre présentation",
    reading: "Lecture de vos diapositives",
    brand: "Recherche de vos couleurs et de votre logo",
    layout: "Mise en page de la première diapositive",
    slideNow: "Diapositive {n} sur {total}",
    leave: "Deux minutes environ. Vous pouvez quitter cette page : la présentation sera à ce lien.",
    copy: "Copier le lien",
    copied: "Copié",
    before: "Avant",
    after: "Après",
    done: "La voici, {total} diapositives",
    firstOf: "Voici les {n} premières de vos {total} diapositives",
    keep: "La garder et obtenir le PowerPoint",
    open: "Ouvrir en plein écran",
    again: "En refaire une autre",
    keepNote: "La garder demande un compte gratuit. Vous pouvez alors la modifier et la télécharger en PowerPoint, avec un petit badge PitchBoost. Le lien seul fonctionne 7 jours.",
    longer: "Pour les {total}, importez le fichier avec un compte. Les offres pour les présentations plus longues commencent à 7 $ par mois.",
    frameTitle: "Votre présentation refaite",
    untitled: "Diapositive {n}",
    errors: {
      no_file: "Choisissez d'abord un PowerPoint.",
      not_pptx: "Il faut un .pptx. Depuis Google Slides ou Keynote, exportez d'abord en PowerPoint.",
      unreadable: "Nous n'avons pas pu ouvrir ce fichier. Enregistrez-le en .pptx depuis PowerPoint, Keynote ou Google Slides et réessayez.",
      locked: "Ce fichier a un mot de passe ou est à l'ancien format .ppt. Enregistrez-le en .pptx sans mot de passe et réessayez.",
      too_many_slides: "Ce fichier est plus long que ce que nous pouvons ouvrir ici. Enregistrez à part les diapositives que vous voulez refaire.",
      no_text: "Nous n'avons pas trouvé assez de texte sur ces diapositives. Ce sont peut-être des images dans un format que nous ne lisons pas.",
      too_large: "Ce fichier est trop lourd pour être envoyé, même avec ses images réduites. Enregistrez une copie sans la vidéo ou sans les plus grandes images et réessayez.",
      hour_limit: "Cela fait beaucoup de fichiers en une heure depuis cette connexion. Réessayez un peu plus tard.",
      day_limit: "Cela fait trois refontes gratuites aujourd'hui depuis cette connexion. Un compte gratuit en fait plus, et les garde.",
      full_today: "Les refontes gratuites du jour sont épuisées. Un compte gratuit fait la même chose, sans limite quotidienne comme celle-ci.",
      busy: "L'outil est occupé en ce moment. Réessayez dans quelques minutes.",
      failed: "Celle-ci n'a pas abouti, et elle ne compte pas parmi les trois du jour. Réessayez, ou essayez un autre fichier.",
      unknown: "Cette refonte n'est plus là. Elles sont gardées 7 jours.",
      unreachable: "Impossible de joindre PitchBoost pour l'instant. Vérifiez votre connexion et réessayez.",
    },
  },
};

const ar: RedesignToolCopy = {
  metaTitle: "أعد تصميم ملف PowerPoint مجانًا ودون تسجيل | PitchBoost",
  metaDescription: "أفلت ملف ‎.pptx واستلم العرض كاملًا بتصميم جديد، حتى 10 شرائح، بكلماتك وصورك وألوانك. مجانًا ودون حساب، ومع حساب مجاني تنزّل ملف PowerPoint.",
  ogTitle: "أعد تصميم ملف PowerPoint مجانًا",
  navLabel: "إعادة تصميم PowerPoint مجانًا",
  eyebrow: "أداة مجانية دون حساب",
  h1: "أعد تصميم ملف PowerPoint مجانًا",
  sub: "أفلت ملف ‎.pptx فيعود إليك العرض كاملًا بتصميم جديد، حتى 10 شرائح. كلماتك وصورك وألوانك، بالترتيب نفسه. يستغرق الأمر دقيقتين تقريبًا.",
  howLabel: "كيف تعمل الأداة",
  howTitle: "الشرائح نفسها، بحلّة أجمل.",
  how: [
    { title: "الكلمات تبقى كلماتك", body: "تحتفظ كل شريحة بنصها ومكانها. ما يتغير هو التخطيط والخطوط وطريقة عرض كل فكرة." },
    { title: "يشبهك", body: "أعطنا موقعك فيأخذ العرض شعاره وألوانه وخطوطه. وإن لم تفعل، أخذ ما هو موجود في ملفك." },
    { title: "صورك ترافقه", body: "تعود الصور ولقطات الشاشة والرسوم البيانية إلى الشرائح التي جاءت منها. أما الرسوم الجاهزة فتبقى في البيت." },
    { title: "ثم استخدمه", body: "شارك الرابط فورًا. احتفظ بالعرض في حساب مجاني لتعدّل ما تشاء وتنزّل ملف PowerPoint." },
  ],
  faqTitle: "أسئلة شائعة",
  faqs: [
    { q: "هل هي مجانية حقًا ودون حساب؟", a: "نعم. دون حساب ولا بريد إلكتروني ولا بطاقة. تحصل على العرض كاملًا بتصميم جديد على رابط يمكنك مشاركته، ثلاث مرات في اليوم." },
    { q: "هل أستعيد ملف PowerPoint؟", a: "احتفظ بالعرض في حساب مجاني فيمكنك تنزيله ملف PowerPoint، مجانًا حتى 10 شرائح، مع شارة PitchBoost صغيرة على كل شريحة. الخطة المدفوعة تزيل الشارة." },
    { q: "عرضي أطول من 10 شرائح. ماذا يحدث؟", a: "يُعاد تصميم أول 10 شرائح. للبقية، ارفع الملف من حساب: تبدأ الخطط للعروض الأطول من 7 دولارات شهريًا." },
    { q: "هل تغيّر ما تقوله شرائحي؟", a: "التعليمات أن تبقى كلماتك كما كتبتها وأن يتغير التصميم فقط. راجع العرض قبل تقديمه، كما تفعل مع أي شيء مهم." },
    { q: "كيف تعرف هوية علامتي؟", a: "من موقعك إن أعطيتنا إياه: الشعار والألوان والخطوط. وإلا فمن الملف نفسه. وإن كان ملفك بمظهر PowerPoint المعتاد، يُختار تصميم يناسب الموضوع." },
    { q: "ما الملفات التي تعمل؟", a: "ملفات PowerPoint بصيغة ‎.pptx. من Google Slides أو Keynote، صدّر إلى PowerPoint أولًا. الملف الثقيل لا مشكلة فيه: تُصغَّر صوره في متصفحك قبل إرساله." },
    { q: "ماذا يحدث لملفي؟", a: "يُقرأ ولا يُخزَّن. يبقى العرض الجديد وصوره على الرابط 7 أيام ثم يُحذف، إلا إذا احتفظت به في حساب. لا يُستخدم شيء لتدريب الذكاء الاصطناعي." },
  ],
  ctaTitle: "ستكرر ذلك؟",
  ctaBody: "الحساب المجاني يتذكر علامتك ويحفظ عروضك ويتيح لك تعديل كل شريحة. أول عرض لك كل شهر مجاني.",
  ctaButton: "أنشئ حسابًا مجانيًا",
  box: {
    drop: "أفلت ملف ‎.pptx هنا",
    choose: "أو اختر ملفًا",
    another: "اختر ملفًا آخر",
    websiteLabel: "موقعك (اختياري)",
    websitePlaceholder: "acme.com",
    websiteHint: "نأخذ منه الشعار والألوان والخطوط. ودون موقع نستخدم ما في ملفك.",
    button: "أعد تصميم عرضي",
    note: "يُقرأ ملفك ولا يُخزَّن. يبقى العرض الجديد على رابطه الخاص 7 أيام.",
    shrinking: "نصغّر الصور ليسهل إرسالها",
    sending: "جارٍ إرسال {file}",
    building: "نعيد تصميم عرضك",
    reading: "نقرأ شرائحك",
    brand: "نبحث عن ألوانك وشعارك",
    layout: "نرتّب الشريحة الأولى",
    slideNow: "الشريحة {n} من {total}",
    leave: "دقيقتان تقريبًا. يمكنك مغادرة هذه الصفحة: سيكون العرض على هذا الرابط.",
    copy: "انسخ الرابط",
    copied: "تم النسخ",
    before: "قبل",
    after: "بعد",
    done: "ها هو، {total} شرائح",
    firstOf: "ها هي أول {n} من شرائحك الـ{total}",
    keep: "احتفظ به واحصل على PowerPoint",
    open: "افتحه بملء الشاشة",
    again: "أعد تصميم عرض آخر",
    keepNote: "الاحتفاظ به يحتاج حسابًا مجانيًا. عندها يمكنك تعديله وتنزيله ملف PowerPoint مع شارة PitchBoost صغيرة. أما الرابط وحده فيعمل 7 أيام.",
    longer: "للشرائح الـ{total} كلها، ارفع الملف من حساب. تبدأ الخطط للعروض الأطول من 7 دولارات شهريًا.",
    frameTitle: "عرضك بتصميمه الجديد",
    untitled: "الشريحة {n}",
    errors: {
      no_file: "اختر ملف PowerPoint أولًا.",
      not_pptx: "يجب أن يكون الملف بصيغة ‎.pptx. من Google Slides أو Keynote، صدّر إلى PowerPoint أولًا.",
      unreadable: "تعذّر فتح هذا الملف. احفظه بصيغة ‎.pptx من PowerPoint أو Keynote أو Google Slides ثم حاول مجددًا.",
      locked: "هذا الملف محمي بكلمة مرور أو بصيغة ‎.ppt القديمة. احفظه بصيغة ‎.pptx دون كلمة مرور وحاول مجددًا.",
      too_many_slides: "هذا الملف أطول مما يمكننا فتحه هنا. احفظ الشرائح التي تريد إعادة تصميمها في ملف مستقل.",
      no_text: "لم نجد نصًا كافيًا على هذه الشرائح. ربما كانت صورًا بصيغة لا نستطيع قراءتها.",
      too_large: "هذا الملف أثقل من أن يُرسل حتى بعد تصغير صوره. احفظ نسخة دون الفيديو أو دون أكبر الصور وحاول مجددًا.",
      hour_limit: "هذه ملفات كثيرة في ساعة واحدة من هذا الاتصال. حاول مجددًا بعد قليل.",
      day_limit: "هذه ثلاثة تصاميم مجانية اليوم من هذا الاتصال. الحساب المجاني يصنع المزيد ويحفظها.",
      full_today: "انتهت التصاميم المجانية لهذا اليوم. الحساب المجاني يفعل الشيء نفسه دون حد يومي كهذا.",
      busy: "الأداة مشغولة الآن. حاول مجددًا بعد بضع دقائق.",
      failed: "لم ينجح هذا التصميم، ولا يُحسب من ثلاثة اليوم. حاول مجددًا أو جرّب ملفًا آخر.",
      unknown: "لم يعد هذا التصميم هنا. تُحفظ التصاميم 7 أيام.",
      unreachable: "تعذّر الوصول إلى PitchBoost الآن. تحقق من اتصالك وحاول مجددًا.",
    },
  },
};

const de: RedesignToolCopy = {
  metaTitle: "PowerPoint kostenlos neu gestalten, ohne Anmeldung | PitchBoost",
  metaDescription: "Leg eine .pptx ab und bekomm die ganze Präsentation neu gestaltet zurück, bis zu 10 Folien, mit deinen Worten, Bildern und Farben. Kostenlos und ohne Konto; mit einem kostenlosen Konto lädst du die PowerPoint herunter.",
  ogTitle: "Gestalte deine PowerPoint kostenlos neu",
  navLabel: "PowerPoint kostenlos neu gestalten",
  eyebrow: "Kostenloses Tool, ohne Konto",
  h1: "Gestalte deine PowerPoint kostenlos neu",
  sub: "Leg eine .pptx ab und die ganze Präsentation kommt neu gestaltet zurück, bis zu 10 Folien. Deine Worte, deine Bilder, deine Farben, in derselben Reihenfolge. Das dauert rund zwei Minuten.",
  howLabel: "So funktioniert es",
  howTitle: "Dieselben Folien. Besser angezogen.",
  how: [
    { title: "Die Worte bleiben deine", body: "Jede Folie behält ihren Text und ihren Platz. Neu sind das Layout, die Schrift und die Art, wie jeder Punkt gezeigt wird." },
    { title: "Es sieht nach dir aus", body: "Gib deine Website an und die Präsentation übernimmt Logo, Farben und Schriften. Ohne Website nimmt sie die aus deiner Datei." },
    { title: "Deine Bilder kommen mit", body: "Fotos, Screenshots und Diagramme landen wieder auf den Folien, von denen sie stammen. Die Clipart bleibt zu Hause." },
    { title: "Und dann los", body: "Teil den Link sofort. Behalte die Präsentation in einem kostenlosen Konto, um alles daran zu ändern und die PowerPoint herunterzuladen." },
  ],
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Ist das wirklich kostenlos, ganz ohne Konto?", a: "Ja. Kein Konto, keine E-Mail, keine Karte. Du bekommst die ganze neu gestaltete Präsentation unter einem Link zum Teilen, dreimal am Tag." },
    { q: "Bekomme ich eine PowerPoint zurück?", a: "Behalte die Präsentation in einem kostenlosen Konto und du kannst sie als PowerPoint herunterladen, kostenlos bis 10 Folien, mit einem kleinen PitchBoost-Badge auf jeder Folie. Ein bezahlter Tarif entfernt das Badge." },
    { q: "Meine Präsentation hat mehr als 10 Folien. Was passiert?", a: "Die ersten 10 werden neu gestaltet. Für den Rest lädst du die Datei mit einem Konto hoch: Tarife für längere Präsentationen gibt es ab 7 $ im Monat." },
    { q: "Ändert es, was auf meinen Folien steht?", a: "Das Tool hat den Auftrag, deine Worte so zu lassen, wie du sie geschrieben hast, und nur das Design zu ändern. Lies die Präsentation vor deinem Auftritt durch, wie alles, worauf es ankommt." },
    { q: "Woher kennt es meine Marke?", a: "Von deiner Website, wenn du sie angibst: Logo, Farben und Schriften. Sonst aus der Datei selbst. Nutzt deine Datei das Standardaussehen von PowerPoint, wird das Design passend zum Thema gewählt." },
    { q: "Welche Dateien funktionieren?", a: "PowerPoint .pptx. Aus Google Slides oder Keynote exportierst du zuerst nach PowerPoint. Eine schwere Datei ist kein Problem: Ihre Bilder werden in deinem Browser verkleinert, bevor sie gesendet wird." },
    { q: "Was passiert mit meiner Datei?", a: "Sie wird gelesen, nicht gespeichert. Die neue Präsentation und ihre Bilder bleiben 7 Tage unter ihrem Link und werden dann gelöscht, außer du behältst sie in einem Konto. Nichts davon wird zum Trainieren von KI verwendet." },
  ],
  ctaTitle: "Machst du das öfter?",
  ctaBody: "Ein kostenloses Konto merkt sich deine Marke, bewahrt deine Präsentationen auf und lässt dich jede Folie ändern. Die erste in jedem Monat ist kostenlos.",
  ctaButton: "Kostenloses Konto erstellen",
  box: {
    drop: "Leg deine .pptx hier ab",
    choose: "oder wähl eine Datei aus",
    another: "Andere Datei auswählen",
    websiteLabel: "Deine Website (optional)",
    websitePlaceholder: "acme.de",
    websiteHint: "Von dort nehmen wir Logo, Farben und Schriften. Ohne Website nutzen wir, was in deiner Datei steckt.",
    button: "Präsentation neu gestalten",
    note: "Deine Datei wird gelesen, nicht gespeichert. Die neue Präsentation bleibt 7 Tage unter einem eigenen Link.",
    shrinking: "Bilder werden zum Senden verkleinert",
    sending: "{file} wird gesendet",
    building: "Deine Präsentation wird neu gestaltet",
    reading: "Deine Folien werden gelesen",
    brand: "Deine Farben und dein Logo werden gesucht",
    layout: "Die erste Folie entsteht",
    slideNow: "Folie {n} von {total}",
    leave: "Rund zwei Minuten. Du kannst die Seite verlassen: Die Präsentation liegt dann unter diesem Link.",
    copy: "Link kopieren",
    copied: "Kopiert",
    before: "Vorher",
    after: "Nachher",
    done: "Da ist sie, {total} Folien",
    firstOf: "Da sind die ersten {n} deiner {total} Folien",
    keep: "Behalten und PowerPoint holen",
    open: "Im Vollbild öffnen",
    again: "Noch eine neu gestalten",
    keepNote: "Zum Behalten brauchst du ein kostenloses Konto. Dann kannst du sie bearbeiten und als PowerPoint herunterladen, mit einem kleinen PitchBoost-Badge. Der Link allein funktioniert 7 Tage.",
    longer: "Für alle {total} lädst du die Datei mit einem Konto hoch. Tarife für längere Präsentationen gibt es ab 7 $ im Monat.",
    frameTitle: "Deine neu gestaltete Präsentation",
    untitled: "Folie {n}",
    errors: {
      no_file: "Wähl zuerst eine PowerPoint aus.",
      not_pptx: "Das muss eine .pptx sein. Aus Google Slides oder Keynote exportierst du zuerst nach PowerPoint.",
      unreadable: "Wir konnten die Datei nicht öffnen. Speichere sie als .pptx aus PowerPoint, Keynote oder Google Slides und versuch es noch einmal.",
      locked: "Die Datei hat ein Passwort oder ist im alten .ppt-Format. Speichere sie als .pptx ohne Passwort und versuch es noch einmal.",
      too_many_slides: "Die Datei ist länger, als wir hier öffnen können. Speichere die Folien, die du neu gestalten willst, als eigene Datei.",
      no_text: "Wir haben auf den Folien nicht genug Text gefunden. Vielleicht sind es Bilder in einem Format, das wir nicht lesen können.",
      too_large: "Die Datei ist selbst mit verkleinerten Bildern zu schwer zum Senden. Speichere eine Kopie ohne das Video oder die größten Bilder und versuch es noch einmal.",
      hour_limit: "Das sind viele Dateien in einer Stunde von diesem Anschluss. Versuch es gleich noch einmal.",
      day_limit: "Das waren heute drei kostenlose Neugestaltungen von diesem Anschluss. Ein kostenloses Konto macht mehr und bewahrt sie auf.",
      full_today: "Die kostenlosen Neugestaltungen für heute sind vergeben. Ein kostenloses Konto kann dasselbe, ohne ein Tageslimit wie dieses.",
      busy: "Das Tool ist gerade ausgelastet. Versuch es in ein paar Minuten noch einmal.",
      failed: "Das hat nicht geklappt und zählt nicht zu den dreien von heute. Versuch es noch einmal oder mit einer anderen Datei.",
      unknown: "Diese Neugestaltung ist nicht mehr da. Sie bleiben 7 Tage.",
      unreachable: "Wir konnten PitchBoost gerade nicht erreichen. Prüf deine Verbindung und versuch es noch einmal.",
    },
  },
};

export const REDESIGN_TOOL: Record<Locale, RedesignToolCopy> = { en, es, pt, fr, ar, de };

export const REDESIGN_TOOL_PATH = "/tools/powerpoint-redesign";
export const REDESIGN_TOOL_UPDATED = "2026-12-20";
