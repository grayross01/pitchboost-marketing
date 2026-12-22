/**
 * Locale scaffolding for the /redesign cluster, the pages ChatGPT sends
 * "redesign my PowerPoint" traffic to from everywhere. English lives at the
 * root, Spanish under /es, Brazilian Portuguese under /pt, French under /fr,
 * Arabic under /ar (right to left, see lib/locale-dir.ts), German under /de;
 * every page links to its siblings with hreflang. Page copy is data
 * (lib/redesigns*.ts); the strings here are the shared chrome around it. The
 * list of languages itself is in lib/locales.ts, re-exported here.
 */
import { REDESIGN_UI_AR } from "./i18n.ar";
import { LOCALES, LOCALE_PREFIX, type Locale } from "./locales";

export { LOCALES, LOCALE_PREFIX, OG_LOCALE, LOCALE_NAME, PRESENTATION_LOCALES, hasPresentations } from "./locales";
export type { Locale, PresentationLocale } from "./locales";

export interface RedesignUi {
  breadcrumbHome: string;
  breadcrumbHub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  finePrint: string;
  howLabel: string;
  howTitle: string;
  howBody: string;
  whyLabel: string;
  whyTitle: string;
  getLabel: string;
  getTitle: string;
  faqLabel: string;
  faqTitle: string;
  relatedLabel: string;
  relatedTitle: string;
  relatedFeatureTitle: string;
  relatedFeatureBody: string;
  relatedBulkTitle: string;
  relatedBulkBody: string;
  ctaBody: string;
  alsoIn: string;
  galleryLabel: string;
  galleryTitle: string;
  galleryBody: string;
  galleryBefore: string;
  galleryAfter: string;
  galleryFoot: string;
  galleryFootLink: string;
  /** Where "How the redesign works" and the upload-and-redesign card lead, for a language with its own page on how the redesign works (German: its help article). Without it they lead to the English feature page. */
  howHref?: string;
}

export const REDESIGN_UI: Record<Locale, RedesignUi> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbHub: "Redesign",
    ctaPrimary: "Upload Your Deck Free",
    ctaSecondary: "How the redesign works",
    finePrint: "The free plan includes one AI deck a month. No credit card.",
    howLabel: "How it works",
    howTitle: "Upload, point at your website, done",
    howBody: "The whole thing takes a few minutes, and you review the captured brand before anything generates.",
    whyLabel: "Why now",
    whyTitle: "The situation this page exists for",
    getLabel: "What you get",
    getTitle: "What comes back",
    faqLabel: "FAQ",
    faqTitle: "Common questions",
    relatedLabel: "Related",
    relatedTitle: "More ways teams use the redesign",
    relatedFeatureTitle: "Upload & Redesign",
    relatedFeatureBody: "The feature behind every page here: how the rebuild actually works.",
    relatedBulkTitle: "Bulk Rebuild",
    relatedBulkBody: "Convert a whole folder of PowerPoints into your brand in one run.",
    ctaBody: "Upload the deck, point PitchBoost at your website, and see the redesign for yourself. One free deck a month, no credit card.",
    alsoIn: "Also in",
    galleryLabel: "Before and after",
    galleryTitle: "The same deck, rebuilt",
    galleryBody: "A six-slide sales deck for a fictional fleet-analytics company, built the way most decks are (Calibri, a navy bar, five long bullets), then uploaded and rebuilt one slide to one in the company's brand. Nothing was retyped.",
    galleryBefore: "Before",
    galleryAfter: "After",
    galleryFoot: "Want this on your own slides before signing up?",
    galleryFootLink: "Redesign up to 10 of them free, with no account.",
  },
  es: {
    breadcrumbHome: "Inicio",
    breadcrumbHub: "Rediseño",
    ctaPrimary: "Sube tu presentación gratis",
    ctaSecondary: "Cómo funciona el rediseño",
    finePrint: "El plan gratuito incluye una presentación con IA al mes. Sin tarjeta de crédito.",
    howLabel: "Cómo funciona",
    howTitle: "Sube el archivo, indica tu sitio web, listo",
    howBody: "Todo tarda unos minutos, y revisas la marca detectada antes de que se genere nada.",
    whyLabel: "Por qué ahora",
    whyTitle: "La situación para la que existe esta página",
    getLabel: "Qué obtienes",
    getTitle: "Lo que recibes de vuelta",
    faqLabel: "Preguntas frecuentes",
    faqTitle: "Preguntas habituales",
    relatedLabel: "Relacionado",
    relatedTitle: "Más formas en que los equipos usan el rediseño",
    relatedFeatureTitle: "Subir y rediseñar",
    relatedFeatureBody: "La función detrás de cada página de esta sección: cómo funciona realmente la reconstrucción.",
    relatedBulkTitle: "Reconstrucción masiva",
    relatedBulkBody: "Convierte una carpeta entera de PowerPoints a tu marca en una sola pasada.",
    ctaBody: "Sube la presentación, indica a PitchBoost tu sitio web y comprueba el rediseño por ti mismo. Una presentación gratis al mes, sin tarjeta de crédito.",
    alsoIn: "También en",
    galleryLabel: "Antes y después",
    galleryTitle: "La misma presentación, reconstruida",
    galleryBody: "Una presentación de ventas de seis diapositivas para una empresa ficticia de analítica de flotas, hecha como casi todas (Calibri, una franja azul marino, cinco viñetas largas), subida y reconstruida diapositiva a diapositiva con la marca de la empresa. No se volvió a escribir nada.",
    galleryBefore: "Antes",
    galleryAfter: "Después",
    galleryFoot: "¿Quieres verlo en tus propias diapositivas antes de registrarte?",
    galleryFootLink: "Rediseña hasta 10 gratis, sin cuenta.",
  },
  pt: {
    breadcrumbHome: "Início",
    breadcrumbHub: "Redesign",
    ctaPrimary: "Envie sua apresentação grátis",
    ctaSecondary: "Como funciona o redesign",
    finePrint: "O plano gratuito inclui uma apresentação com IA por mês. Sem cartão de crédito.",
    howLabel: "Como funciona",
    howTitle: "Envie o arquivo, aponte para o seu site, pronto",
    howBody: "Tudo leva alguns minutos, e você revisa a marca capturada antes de qualquer coisa ser gerada.",
    whyLabel: "Por que agora",
    whyTitle: "A situação para a qual esta página existe",
    getLabel: "O que você recebe",
    getTitle: "O que volta para você",
    faqLabel: "Perguntas frequentes",
    faqTitle: "Dúvidas comuns",
    relatedLabel: "Relacionado",
    relatedTitle: "Outras formas de usar o redesign",
    relatedFeatureTitle: "Enviar e redesenhar",
    relatedFeatureBody: "O recurso por trás de cada página desta seção: como a reconstrução realmente funciona.",
    relatedBulkTitle: "Reconstrução em lote",
    relatedBulkBody: "Converta uma pasta inteira de PowerPoints para a sua marca de uma vez.",
    ctaBody: "Envie a apresentação, aponte o PitchBoost para o seu site e veja o redesign com seus próprios olhos. Uma apresentação grátis por mês, sem cartão de crédito.",
    alsoIn: "Também em",
    galleryLabel: "Antes e depois",
    galleryTitle: "A mesma apresentação, reconstruída",
    galleryBody: "Uma apresentação de vendas de seis slides de uma empresa fictícia de análise de frotas, feita como quase todas (Calibri, uma faixa azul-marinho, cinco tópicos longos), enviada e reconstruída slide a slide com a marca da empresa. Nada foi redigitado.",
    galleryBefore: "Antes",
    galleryAfter: "Depois",
    galleryFoot: "Quer ver isso nos seus próprios slides antes de se cadastrar?",
    galleryFootLink: "Refaça até 10 deles grátis, sem conta.",
  },
  fr: {
    breadcrumbHome: "Accueil",
    breadcrumbHub: "Refonte",
    ctaPrimary: "Importez votre présentation gratuitement",
    ctaSecondary: "Comment fonctionne la refonte",
    finePrint: "L'offre gratuite inclut une présentation IA par mois. Sans carte bancaire.",
    howLabel: "Comment ça marche",
    howTitle: "Importez, indiquez votre site web, c'est prêt",
    howBody: "Le tout prend quelques minutes, et vous vérifiez l'identité visuelle détectée avant toute génération.",
    whyLabel: "Pourquoi maintenant",
    whyTitle: "La situation à laquelle répond cette page",
    getLabel: "Ce que vous obtenez",
    getTitle: "Ce que vous recevez",
    faqLabel: "FAQ",
    faqTitle: "Questions fréquentes",
    relatedLabel: "Voir aussi",
    relatedTitle: "D'autres façons d'utiliser la refonte",
    relatedFeatureTitle: "Importer et refondre",
    relatedFeatureBody: "La fonctionnalité derrière chaque page de cette section : comment la reconstruction fonctionne vraiment.",
    relatedBulkTitle: "Reconstruction en masse",
    relatedBulkBody: "Convertissez tout un dossier de PowerPoint aux couleurs de votre marque en une seule fois.",
    ctaBody: "Importez la présentation, indiquez votre site web à PitchBoost et jugez la refonte par vous-même. Une présentation gratuite par mois, sans carte bancaire.",
    alsoIn: "Aussi en",
    galleryLabel: "Avant et après",
    galleryTitle: "La même présentation, reconstruite",
    galleryBody: "Une présentation commerciale de six diapositives pour une entreprise fictive d'analyse de flottes, conçue comme la plupart des présentations (Calibri, un bandeau bleu marine, cinq longues puces), puis importée et reconstruite diapositive par diapositive aux couleurs de l'entreprise. Rien n'a été ressaisi.",
    galleryBefore: "Avant",
    galleryAfter: "Après",
    galleryFoot: "Vous voulez voir le résultat sur vos propres diapositives avant de vous inscrire ?",
    galleryFootLink: "Refaites-en jusqu'à 10 gratuitement, sans compte.",
  },
  ar: REDESIGN_UI_AR,
  de: {
    breadcrumbHome: "Startseite",
    breadcrumbHub: "Redesign",
    ctaPrimary: "Präsentation kostenlos hochladen",
    ctaSecondary: "So funktioniert das Redesign",
    finePrint: "Der Free-Tarif enthält 150 Credits im Monat, genug für eine Präsentation. Ohne Kreditkarte.",
    howLabel: "So funktioniert es",
    howTitle: "Hochladen, Website angeben, fertig",
    howBody: "Das Ganze dauert ein paar Minuten, und du prüfst die erkannte Marke, bevor irgendetwas entsteht.",
    whyLabel: "Warum jetzt",
    whyTitle: "Die Lage, um die es hier geht",
    getLabel: "Was du bekommst",
    getTitle: "Was zurückkommt",
    faqLabel: "Häufige Fragen",
    faqTitle: "Was oft gefragt wird",
    relatedLabel: "Mehr zum Thema",
    relatedTitle: "Wofür Teams das Redesign noch nutzen",
    relatedFeatureTitle: "Hochladen und neu gestalten",
    relatedFeatureBody: "Was hinter jeder Seite hier steckt: wie der Neuaufbau Schritt für Schritt abläuft.",
    relatedBulkTitle: "Viele Präsentationen auf einmal",
    relatedBulkBody: "Einen ganzen Ordner voller PowerPoints in einem Durchgang ins Design deiner Marke bringen (auf Englisch).",
    ctaBody: "Lade die Präsentation hoch, nenn PitchBoost deine Website und sieh dir das Redesign selbst an. Jeden Monat 150 Credits gratis, ohne Kreditkarte.",
    alsoIn: "Auch auf",
    galleryLabel: "Vorher und nachher",
    galleryTitle: "Dieselbe Präsentation, neu aufgebaut",
    galleryBody: "Eine Vertriebspräsentation mit sechs Folien für eine ausgedachte Firma, die Flottendaten auswertet. Gebaut wie die meisten Präsentationen (Calibri, ein marineblauer Balken, fünf lange Aufzählungspunkte), dann hochgeladen und Folie für Folie im Design der Firma neu aufgebaut. Abgetippt wurde nichts.",
    galleryBefore: "Vorher",
    galleryAfter: "Nachher",
    galleryFoot: "Willst du das an deinen eigenen Folien sehen, bevor du dich registrierst?",
    galleryFootLink: "Gestalte bis zu 10 davon kostenlos neu, ohne Konto.",
    howHref: "/de/help/redesign-a-powerpoint",
  },
};

export interface RedesignHubCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subhead: string;
  sectionLabel: string;
  sectionTitle: string;
}

export const HUB_EN: RedesignHubCopy = {
  metaTitle: "PowerPoint Deck Redesign in Your Brand | PitchBoost",
  metaDescription:
    "Redesign any presentation with AI: upload the .pptx, keep the content, get back professional design in your brand in minutes, free up to 10 slides. PowerPoint redesigns, pitch deck makeovers, rebrands, and sales deck refreshes.",
  h1: "Bring us the deck you have. Leave with the deck you meant.",
  subhead:
    "PitchBoost reads your PowerPoint, keeps the story, and rebuilds the design in your brand, pulled straight from your website. A few minutes, not a few weeks.",
  sectionLabel: "Pick your situation",
  sectionTitle: "Every version of “this deck needs help”",
};

/**
 * hreflang map for a path that is published under the same address in each
 * language it has ("/redesign", "/help/<slug>"): those languages, then
 * x-default. Every language unless the page says otherwise; the presentation
 * family passes PRESENTATION_LOCALES, as German has no presentation pages.
 */
export function languageAlternates(path: string, locales: readonly Locale[] = LOCALES): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${LOCALE_PREFIX[l]}${path}`;
  languages["x-default"] = path;
  return languages;
}
