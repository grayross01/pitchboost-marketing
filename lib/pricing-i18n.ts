/**
 * The words on the plan cards (components/marketing/pricing-plans.tsx) in every
 * language the site is published in. English is the source and is what /pricing
 * and the English home page show. The plan names (Free, Starter, Pro, Business)
 * and the four prices are not here: they are the same in every language and
 * stay in the component (each language says only how a price is written). The terms follow the "credits and plans" help article
 * in each language (lib/help.*.ts), so a plan reads the same in both places.
 */
import type { Locale } from "./redesign-i18n";

export interface PlanCopy {
  desc: string;
  /** The line under the price: what the plan costs when billed yearly. */
  period: string;
  features: string[];
  cta: string;
}

export interface PlansCopy {
  /** How a price is written, {amount} being the number: "$7" in English, "7 $" in German. */
  price: string;
  /** Follows the price: "$7" then "/mo". */
  perMonth: string;
  /** The badge on the Pro card. On the home page it shares a line with the label printed on that ticket ("FRONT ROW"), and neither can wrap, so keep both short: the two together should be no longer than the English pair. */
  popular: string;
  free: PlanCopy;
  starter: PlanCopy;
  pro: PlanCopy;
  business: PlanCopy;
  /** The line under the cards for someone with one deck to fix: the question in bold, then the rest. */
  oneDeck: { question: string; body: string };
}

export const PLANS_COPY: Record<Locale, PlansCopy> = {
  en: {
    price: "${amount}",
    perMonth: "/mo",
    popular: "Most Popular",
    free: {
      desc: "Perfect for trying PitchBoost",
      period: "Free forever",
      features: [
        "150 credits a month (1 AI deck)",
        "Decks up to 10 slides",
        "Live link, PowerPoint, PDF and Google Slides, with badge",
        "Full viewer analytics and saved templates",
        "Research and fact checking included",
        "Your team, at no charge per person",
      ],
      cta: "Get Started",
    },
    starter: {
      desc: "Your decks, without the badge",
      period: "or $5.83/mo billed annually",
      features: [
        "More AI credits: 300 a month",
        "Decks up to 25 slides",
        "No PitchBoost badge, anywhere",
        "AI photos in your decks",
        "PowerPoint, PDF and Google Slides downloads",
        "Top-up credit packs",
        "Full viewer analytics and saved templates",
        "Your team, at no charge per person",
      ],
      cta: "Start with Starter",
    },
    pro: {
      desc: "For people who present every week",
      period: "or $24/mo billed annually",
      features: [
        "Even more AI credits: 1,500 a month",
        "Decks up to 60 slides",
        "AI photos in your decks",
        "Custom domains",
        "API and MCP access",
        "Unlimited deals, no badge",
        "Full viewer analytics and saved templates",
        "Your team, at no charge per person",
      ],
      cta: "Start with Pro",
    },
    business: {
      desc: "For teams that share a brand",
      period: "or $66/mo billed annually",
      features: [
        "Everything in Pro",
        "Our largest AI credit allowance: 4,400 a month",
        "Analytics export",
        "Sending from your own domain",
        "Your team, at no charge per person",
      ],
      cta: "Get Started",
    },
    oneDeck: {
      question: "Just one deck?",
      body: "Pay once for that deck, no subscription: $9 up to 25 slides, $19 up to 60. Every slide rebuilt, no PitchBoost badge, the PowerPoint, PDF and Google Slides downloads, and 100 credits for edits. Start Starter or Pro within 30 days and it counts toward the first month.",
    },
  },
  es: {
    price: "${amount}",
    perMonth: "/mes",
    popular: "Favorito",
    free: {
      desc: "Ideal para probar PitchBoost",
      period: "Gratis para siempre",
      features: [
        "150 créditos al mes (1 presentación con IA)",
        "Presentaciones de hasta 10 diapositivas",
        "Enlace en vivo, PowerPoint, PDF y Google Slides, con insignia",
        "Analíticas completas de visualización y plantillas guardadas",
        "Investigación y verificación de datos incluidas",
        "Tu equipo, sin costo por persona",
      ],
      cta: "Empezar",
    },
    starter: {
      desc: "Tus presentaciones, sin la insignia",
      period: "o $5.83/mes con facturación anual",
      features: [
        "Más créditos de IA: 300 al mes",
        "Presentaciones de hasta 25 diapositivas",
        "Sin insignia de PitchBoost en ningún lugar",
        "Fotos con IA en tus presentaciones",
        "Descargas de PowerPoint, PDF y Google Slides",
        "Paquetes de créditos adicionales",
        "Analíticas completas de visualización y plantillas guardadas",
        "Tu equipo, sin costo por persona",
      ],
      cta: "Empezar con Starter",
    },
    pro: {
      desc: "Para quienes presentan todas las semanas",
      period: "o $24/mes con facturación anual",
      features: [
        "Aún más créditos de IA: 1,500 al mes",
        "Presentaciones de hasta 60 diapositivas",
        "Fotos con IA en tus presentaciones",
        "Dominios personalizados",
        "Acceso a la API y al MCP",
        "Negocios ilimitados, sin insignia",
        "Analíticas completas de visualización y plantillas guardadas",
        "Tu equipo, sin costo por persona",
      ],
      cta: "Empezar con Pro",
    },
    business: {
      desc: "Para equipos que comparten una marca",
      period: "o $66/mes con facturación anual",
      features: [
        "Todo lo de Pro",
        "Nuestra mayor asignación de créditos de IA: 4,400 al mes",
        "Exportación de analíticas",
        "Envío desde tu propio dominio",
        "Tu equipo, sin costo por persona",
      ],
      cta: "Empezar",
    },
    oneDeck: {
      question: "¿Solo una presentación?",
      body: "Paga una sola vez por esa presentación, sin suscripción: $9 hasta 25 diapositivas, $19 hasta 60. Todas las diapositivas rehechas, sin insignia de PitchBoost, las descargas de PowerPoint, PDF y Google Slides, y 100 créditos para ediciones. Si empiezas Starter o Pro en los 30 días siguientes, cuenta para el primer mes.",
    },
  },
  pt: {
    price: "${amount}",
    perMonth: "/mês",
    popular: "Favorito",
    free: {
      desc: "Perfeito para experimentar o PitchBoost",
      period: "Grátis para sempre",
      features: [
        "150 créditos por mês (1 apresentação com IA)",
        "Apresentações de até 10 slides",
        "Link ao vivo, PowerPoint, PDF e Google Slides, com selo",
        "Análises completas dos visualizadores e modelos salvos",
        "Pesquisa e checagem de fatos incluídas",
        "Sua equipe, sem custo por pessoa",
      ],
      cta: "Começar",
    },
    starter: {
      desc: "Suas apresentações, sem o selo",
      period: "ou $5,83/mês com cobrança anual",
      features: [
        "Mais créditos de IA: 300 por mês",
        "Apresentações de até 25 slides",
        "Sem selo do PitchBoost em lugar nenhum",
        "Fotos com IA nas suas apresentações",
        "Downloads em PowerPoint, PDF e Google Slides",
        "Pacotes extras de créditos",
        "Análises completas dos visualizadores e modelos salvos",
        "Sua equipe, sem custo por pessoa",
      ],
      cta: "Começar com o Starter",
    },
    pro: {
      desc: "Para quem apresenta toda semana",
      period: "ou $24/mês com cobrança anual",
      features: [
        "Ainda mais créditos de IA: 1.500 por mês",
        "Apresentações de até 60 slides",
        "Fotos com IA nas suas apresentações",
        "Domínios personalizados",
        "Acesso à API e ao MCP",
        "Negócios ilimitados, sem selo",
        "Análises completas dos visualizadores e modelos salvos",
        "Sua equipe, sem custo por pessoa",
      ],
      cta: "Começar com o Pro",
    },
    business: {
      desc: "Para equipes que compartilham uma marca",
      period: "ou $66/mês com cobrança anual",
      features: [
        "Tudo do Pro",
        "Nossa maior cota de créditos de IA: 4.400 por mês",
        "Exportação de análises",
        "Envio a partir do seu próprio domínio",
        "Sua equipe, sem custo por pessoa",
      ],
      cta: "Começar",
    },
    oneDeck: {
      question: "Só uma apresentação?",
      body: "Pague uma vez por essa apresentação, sem assinatura: $9 até 25 slides, $19 até 60. Todos os slides refeitos, sem selo do PitchBoost, os downloads em PowerPoint, PDF e Google Slides e 100 créditos para edições. Se você assinar o Starter ou o Pro em até 30 dias, o valor conta para o primeiro mês.",
    },
  },
  fr: {
    price: "${amount}",
    perMonth: "/mois",
    popular: "Le favori",
    free: {
      desc: "Parfait pour essayer PitchBoost",
      period: "Gratuit pour toujours",
      features: [
        "150 crédits par mois (1 présentation IA)",
        "Présentations jusqu'à 10 diapositives",
        "Lien en direct, PowerPoint, PDF et Google Slides, avec badge",
        "Statistiques de lecture complètes et modèles enregistrés",
        "Recherche et vérification des faits incluses",
        "Votre équipe, sans frais par personne",
      ],
      cta: "Commencer",
    },
    starter: {
      desc: "Vos présentations, sans le badge",
      period: "ou $5.83/mois en facturation annuelle",
      features: [
        "Plus de crédits IA : 300 par mois",
        "Présentations jusqu'à 25 diapositives",
        "Aucun badge PitchBoost, nulle part",
        "Photos IA dans vos présentations",
        "Téléchargements PowerPoint, PDF et Google Slides",
        "Packs de recharge de crédits",
        "Statistiques de lecture complètes et modèles enregistrés",
        "Votre équipe, sans frais par personne",
      ],
      cta: "Commencer avec Starter",
    },
    pro: {
      desc: "Pour ceux qui présentent chaque semaine",
      period: "ou $24/mois en facturation annuelle",
      features: [
        "Encore plus de crédits IA : 1 500 par mois",
        "Présentations jusqu'à 60 diapositives",
        "Photos IA dans vos présentations",
        "Domaines personnalisés",
        "Accès API et MCP",
        "Deals illimités, sans badge",
        "Statistiques de lecture complètes et modèles enregistrés",
        "Votre équipe, sans frais par personne",
      ],
      cta: "Commencer avec Pro",
    },
    business: {
      desc: "Pour les équipes qui partagent une marque",
      period: "ou $66/mois en facturation annuelle",
      features: [
        "Tout ce que comprend Pro",
        "Notre plus grande allocation de crédits IA : 4 400 par mois",
        "Export des statistiques",
        "Envoi depuis votre propre domaine",
        "Votre équipe, sans frais par personne",
      ],
      cta: "Commencer",
    },
    oneDeck: {
      question: "Une seule présentation ?",
      body: "Payez une fois pour cette présentation, sans abonnement : $9 jusqu'à 25 diapositives, $19 jusqu'à 60. Toutes les diapositives reconstruites, aucun badge PitchBoost, les téléchargements PowerPoint, PDF et Google Slides, et 100 crédits pour les modifications. Si vous passez à Starter ou à Pro dans les 30 jours, ce paiement compte pour le premier mois.",
    },
  },
  ar: {
    price: "${amount}",
    perMonth: "شهريًا",
    popular: "الأكثر رواجًا",
    free: {
      desc: "مثالية لتجربة PitchBoost",
      period: "مجانية دائمًا",
      features: [
        "150 رصيدًا شهريًا (عرض واحد بالذكاء الاصطناعي)",
        "عروض حتى 10 شرائح",
        "رابط منشور وملفات PowerPoint وPDF وGoogle Slides، مع شارة",
        "تحليلات كاملة للمشاهدين وقوالب محفوظة",
        "البحث والتحقق من الحقائق مشمولان",
        "فريقك، دون رسوم عن كل شخص",
      ],
      cta: "ابدأ الآن",
    },
    starter: {
      desc: "عروضك، من دون الشارة",
      period: "أو $5.83 شهريًا عند الدفع سنويًا",
      features: [
        "أرصدة ذكاء اصطناعي أكثر: 300 شهريًا",
        "عروض حتى 25 شريحة",
        "لا شارة PitchBoost في أي مكان",
        "صور بالذكاء الاصطناعي داخل عروضك",
        "تنزيلات PowerPoint وPDF وGoogle Slides",
        "حزم أرصدة إضافية",
        "تحليلات كاملة للمشاهدين وقوالب محفوظة",
        "فريقك، دون رسوم عن كل شخص",
      ],
      cta: "ابدأ مع Starter",
    },
    pro: {
      desc: "لمن يقدّمون عروضًا كل أسبوع",
      period: "أو $24 شهريًا عند الدفع سنويًا",
      features: [
        "أرصدة ذكاء اصطناعي أكثر وأكثر: 1,500 شهريًا",
        "عروض حتى 60 شريحة",
        "صور بالذكاء الاصطناعي داخل عروضك",
        "نطاقات مخصّصة",
        "الوصول إلى API وMCP",
        "صفقات غير محدودة، بلا شارة",
        "تحليلات كاملة للمشاهدين وقوالب محفوظة",
        "فريقك، دون رسوم عن كل شخص",
      ],
      cta: "ابدأ مع Pro",
    },
    business: {
      desc: "للفرق التي تتشارك علامة تجارية واحدة",
      period: "أو $66 شهريًا عند الدفع سنويًا",
      features: [
        "كل ما في Pro",
        "أكبر حصة لدينا من أرصدة الذكاء الاصطناعي: 4,400 شهريًا",
        "تصدير التحليلات",
        "الإرسال من نطاقك الخاص",
        "فريقك، دون رسوم عن كل شخص",
      ],
      cta: "ابدأ الآن",
    },
    oneDeck: {
      question: "عرض واحد فقط؟",
      body: "ادفع مرة واحدة عن ذلك العرض، دون اشتراك: $9 حتى 25 شريحة، و$19 حتى 60. يُعاد بناء كل شريحة، بلا شارة PitchBoost، مع تنزيلات PowerPoint وPDF وGoogle Slides و100 رصيد للتعديلات. وإن بدأت Starter أو Pro خلال 30 يومًا، يُحتسب ما دفعته من الشهر الأول.",
    },
  },
  de: {
    price: "{amount} $",
    perMonth: "/Monat",
    popular: "Favorit",
    free: {
      desc: "Ideal, um PitchBoost auszuprobieren",
      period: "Für immer kostenlos",
      features: [
        "150 Credits im Monat (1 KI-Präsentation)",
        "Präsentationen bis 10 Folien",
        "Live-Link, PowerPoint, PDF und Google Slides, mit Badge",
        "Volle Aufrufstatistiken und gespeicherte Vorlagen",
        "Recherche und Faktencheck inklusive",
        "Dein Team, ohne Aufpreis pro Person",
      ],
      cta: "Loslegen",
    },
    starter: {
      desc: "Deine Präsentationen, ohne Badge",
      period: "oder 5,83 $/Monat bei jährlicher Zahlung",
      features: [
        "Mehr KI-Credits: 300 im Monat",
        "Präsentationen bis 25 Folien",
        "Kein PitchBoost-Badge, nirgends",
        "KI-Fotos in deinen Präsentationen",
        "Downloads als PowerPoint, PDF und Google Slides",
        "Credit-Pakete zum Nachkaufen",
        "Volle Aufrufstatistiken und gespeicherte Vorlagen",
        "Dein Team, ohne Aufpreis pro Person",
      ],
      cta: "Mit Starter loslegen",
    },
    pro: {
      desc: "Für alle, die jede Woche präsentieren",
      period: "oder 24 $/Monat bei jährlicher Zahlung",
      features: [
        "Noch mehr KI-Credits: 1.500 im Monat",
        "Präsentationen bis 60 Folien",
        "KI-Fotos in deinen Präsentationen",
        "Eigene Domains",
        "Zugang zu API und MCP",
        "Unbegrenzt viele Deals, ohne Badge",
        "Volle Aufrufstatistiken und gespeicherte Vorlagen",
        "Dein Team, ohne Aufpreis pro Person",
      ],
      cta: "Mit Pro starten",
    },
    business: {
      desc: "Für Teams, die sich eine Marke teilen",
      period: "oder 66 $/Monat bei jährlicher Zahlung",
      features: [
        "Alles aus Pro",
        "Unser größtes KI-Credit-Kontingent: 4.400 im Monat",
        "Export der Statistiken",
        "Versand über deine eigene Domain",
        "Dein Team, ohne Aufpreis pro Person",
      ],
      cta: "Loslegen",
    },
    oneDeck: {
      question: "Nur eine Präsentation?",
      body: "Zahl einmal für diese Präsentation, ohne Abo: 9 $ bis 25 Folien, 19 $ bis 60. Alle Folien neu aufgebaut, kein PitchBoost-Badge, die Downloads als PowerPoint, PDF und Google Slides und 100 Credits für Änderungen. Startest du innerhalb von 30 Tagen Starter oder Pro, wird der Betrag auf den ersten Monat angerechnet.",
    },
  },
};
