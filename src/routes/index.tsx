import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import Reveal from "@/components/nature/Reveal";
import { useSite } from "@/site/SiteProvider";
import {
  CloudIcon,
  LeafIcon,
  MarketIcon,
  MicIcon,
  SatelliteIcon,
  SoilIcon,
} from "@/components/site/Icons";
import { cropData } from "@/data/crops";
import heroGrass from "@/assets/hero-grass.jpg";
import farmerPortrait from "@/assets/farmer-portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agri on Hands — Simple AI Tools for Farmers" },
      {
        name: "description",
        content:
          "Agri on Hands helps Indian farmers understand crops, weather, soil, yield and the online farm marketplace in one simple place.",
      },
      { property: "og:title", content: "Agri on Hands — Simple AI Tools for Farmers" },
      {
        property: "og:description",
        content: "Simple crop, weather, soil and marketplace tools for farmers in India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

type HomeCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  getStarted: string;
  explore: string;
  sell: string;
  talk: string;
  trust: string;
  trustSub: string;
  servicesEyebrow: string;
  servicesTitle: string;
  servicesSub: string;
  services: { title: string; body: string }[];
  howEyebrow: string;
  howTitle: string;
  steps: { title: string; body: string }[];
  benefitsEyebrow: string;
  benefitsTitle: string;
  benefits: { title: string; body: string }[];
  cropsEyebrow: string;
  cropsTitle: string;
  cropsSub: string;
  cropButton: string;
  feedbackEyebrow: string;
  feedback: string;
  feedbackName: string;
  feedbackRole: string;
  faqEyebrow: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  finalTitle: string;
  finalBody: string;
  finalButton: string;
};

const homeCopy: Record<"en" | "ta" | "hi", HomeCopy> = {
  en: {
    eyebrow: "Simple tools for Indian farmers",
    title: "Make better farm decisions, one step at a time.",
    intro: "Check your crop, understand the weather, estimate your harvest, and buy or sell crops online — all in one easy place.",
    getStarted: "Get Started",
    explore: "Explore Services",
    sell: "Sell Your Crops",
    talk: "Need help? Talk to our AI assistant",
    trust: "Made for everyday farm decisions",
    trustSub: "Use English, Tamil or Hindi. Start with the tool you need today.",
    servicesEyebrow: "What you can do",
    servicesTitle: "Helpful tools, without the confusion.",
    servicesSub: "Choose a service below. Each one opens a clear next step for your farm.",
    services: [
      { title: "AI Farming Assistant", body: "Ask questions about crops, soil, pests and farming in your own language." },
      { title: "Crop Disease Detection", body: "Get guidance when your crop leaves or plants do not look healthy." },
      { title: "Weather Forecast", body: "See today’s weather, a 7-day forecast and practical farm advice." },
      { title: "Market Prices", body: "Explore crop listings and see prices before you decide to buy or sell." },
      { title: "Yield Prediction", body: "Enter simple field details to estimate your crop harvest." },
      { title: "Farmer Marketplace", body: "Buy fresh crops online or send your harvest for sale." },
    ],
    howEyebrow: "How it works",
    howTitle: "Start small. Get a useful answer.",
    steps: [
      { title: "Choose a tool", body: "Pick weather, crop help, yield prediction or the marketplace." },
      { title: "Enter your details", body: "Tell us your crop, place or soil information in a few simple fields." },
      { title: "Take your next step", body: "Use the result to plan work, protect your crop or sell with confidence." },
    ],
    benefitsEyebrow: "Why farmers use it",
    benefitsTitle: "Clear answers for real farm work.",
    benefits: [
      { title: "Easy to understand", body: "Simple words and helpful guidance, even if you are new to AI." },
      { title: "Your language", body: "Switch between English, Tamil and Hindi whenever you need." },
      { title: "Made for India", body: "Use Indian crop names, rupees, districts and local farm examples." },
      { title: "One place", body: "Keep crop help, weather, yield and buying or selling together." },
    ],
    cropsEyebrow: "Crop guide",
    cropsTitle: "Know your crop better.",
    cropsSub: "Tap a crop to see its growing needs and common uses.",
    cropButton: "See all crop guides",
    feedbackEyebrow: "Sample farmer feedback",
    feedback: "The steps are easy to follow. I can check the weather first and then decide what work to do in the field.",
    feedbackName: "Sample feedback",
    feedbackRole: "Example from a farmer user",
    faqEyebrow: "Common questions",
    faqTitle: "Answers before you begin.",
    faqs: [
      { q: "Do I need to be an expert to use this?", a: "No. Choose a service and follow the simple questions on the screen. The AI assistant can also explain farming words." },
      { q: "Can I use Tamil or Hindi?", a: "Yes. Use the language buttons at the top of the page to switch between English, Tamil and Hindi." },
      { q: "Are the results exact?", a: "Results are helpful estimates based on the details you enter. Always check your field and use your farming experience before making an important decision." },
      { q: "Can I buy and sell crops online?", a: "Yes. Sign in to open the marketplace, then choose whether you want to buy crops or sell your harvest." },
    ],
    finalTitle: "Your next farm decision can start here.",
    finalBody: "Begin with one simple question about your crop, weather or harvest.",
    finalButton: "Start with yield prediction",
  },
  ta: {
    eyebrow: "இந்திய விவசாயிகளுக்கான எளிய கருவிகள்",
    title: "ஒவ்வொரு படியாகவும் சிறந்த விவசாய முடிவுகளை எடுக்கலாம்.",
    intro: "பயிரை புரிந்துகொள்ளுங்கள், வானிலையை பாருங்கள், அறுவடையை கணியுங்கள், பயிர்களை ஆன்லைனில் வாங்கவும் விற்கவும் — ஒரே எளிய இடத்தில்.",
    getStarted: "தொடங்குங்கள்",
    explore: "சேவைகளை பாருங்கள்",
    sell: "பயிர்களை விற்கவும்",
    talk: "உதவி வேண்டுமா? AI உதவியாளரிடம் பேசுங்கள்",
    trust: "தினசரி விவசாய முடிவுகளுக்காக",
    trustSub: "ஆங்கிலம், தமிழ் அல்லது இந்தியில் பயன்படுத்துங்கள். இன்று தேவையான கருவியுடன் தொடங்குங்கள்.",
    servicesEyebrow: "நீங்கள் செய்யக்கூடியவை",
    servicesTitle: "குழப்பமில்லாத பயனுள்ள கருவிகள்.",
    servicesSub: "கீழே ஒரு சேவையை தேர்வு செய்யுங்கள். அடுத்த படி தெளிவாக இருக்கும்.",
    services: [
      { title: "AI விவசாய உதவியாளர்", body: "பயிர், மண், பூச்சி மற்றும் விவசாயம் பற்றி உங்கள் மொழியில் கேளுங்கள்." },
      { title: "பயிர் நோய் கண்டறிதல்", body: "இலைகள் அல்லது செடிகள் ஆரோக்கியமாக இல்லாதபோது வழிகாட்டுதலை பெறுங்கள்." },
      { title: "வானிலை முன்னறிவிப்பு", body: "இன்றைய வானிலை, 7 நாள் முன்னறிவிப்பு மற்றும் வயல் ஆலோசனையை பாருங்கள்." },
      { title: "சந்தை விலைகள்", body: "வாங்க அல்லது விற்க முடிவு செய்வதற்கு முன் பயிர் பட்டியல் மற்றும் விலைகளை பாருங்கள்." },
      { title: "விளைச்சல் கணிப்பு", body: "சில வயல் விவரங்களை உள்ளிட்டு அறுவடை அளவை கணியுங்கள்." },
      { title: "விவசாயி சந்தை", body: "புதிய பயிர்களை ஆன்லைனில் வாங்குங்கள் அல்லது உங்கள் அறுவடையை விற்பனைக்கு அனுப்புங்கள்." },
    ],
    howEyebrow: "எப்படி இயங்குகிறது",
    howTitle: "சிறியதாக தொடங்கி பயனுள்ள பதிலை பெறுங்கள்.",
    steps: [
      { title: "ஒரு கருவியை தேர்வு செய்யுங்கள்", body: "வானிலை, பயிர் உதவி, விளைச்சல் கணிப்பு அல்லது சந்தையை தேர்வு செய்யுங்கள்." },
      { title: "உங்கள் விவரங்களை உள்ளிடுங்கள்", body: "பயிர், இடம் அல்லது மண் தகவலை சில எளிய இடங்களில் சொல்லுங்கள்." },
      { title: "அடுத்த படியை எடுங்கள்", body: "வயல் வேலைகளை திட்டமிடவும், பயிரை பாதுகாக்கவும் அல்லது நம்பிக்கையுடன் விற்கவும் முடிவைப் பயன்படுத்துங்கள்." },
    ],
    benefitsEyebrow: "விவசாயிகள் பயன்படுத்தும் காரணம்",
    benefitsTitle: "உண்மையான வயல் வேலைக்கு தெளிவான பதில்கள்.",
    benefits: [
      { title: "புரிந்துகொள்ள எளிது", body: "AI புதிதாக இருந்தாலும் எளிய சொற்களும் உதவிகரமான வழிகாட்டுதலும் கிடைக்கும்." },
      { title: "உங்கள் மொழியில்", body: "தேவையானபோது ஆங்கிலம், தமிழ், இந்தி என மாற்றிக்கொள்ளுங்கள்." },
      { title: "இந்தியாவுக்காக", body: "இந்திய பயிர் பெயர்கள், ரூபாய், மாவட்டங்கள் மற்றும் உள்ளூர் உதாரணங்கள்." },
      { title: "ஒரே இடத்தில்", body: "பயிர் உதவி, வானிலை, விளைச்சல், வாங்குதல் மற்றும் விற்பனை அனைத்தும் இங்கே." },
    ],
    cropsEyebrow: "பயிர் வழிகாட்டி",
    cropsTitle: "உங்கள் பயிரை நன்றாக அறிந்துகொள்ளுங்கள்.",
    cropsSub: "ஒரு பயிரைத் தொட்டு அதன் வளர்ப்பு தேவைகள் மற்றும் பயன்பாடுகளை பாருங்கள்.",
    cropButton: "அனைத்து பயிர்களையும் பாருங்கள்",
    feedbackEyebrow: "மாதிரி விவசாயி கருத்து",
    feedback: "படிகள் பின்பற்ற எளிதாக உள்ளன. முதலில் வானிலையை பார்த்து வயலில் என்ன வேலை செய்வது என்று முடிவு செய்ய முடிகிறது.",
    feedbackName: "மாதிரி கருத்து",
    feedbackRole: "விவசாயி பயனரின் உதாரணம்",
    faqEyebrow: "பொதுவான கேள்விகள்",
    faqTitle: "தொடங்குவதற்கு முன் பதில்கள்.",
    faqs: [
      { q: "இதைப் பயன்படுத்த நிபுணராக இருக்க வேண்டுமா?", a: "வேண்டாம். ஒரு சேவையை தேர்வு செய்து திரையில் வரும் எளிய கேள்விகளுக்கு பதிலளிக்கவும்." },
      { q: "தமிழ் அல்லது இந்தியில் பயன்படுத்த முடியுமா?", a: "ஆம். மேலே உள்ள மொழி பொத்தானை பயன்படுத்தி மாற்றிக்கொள்ளலாம்." },
      { q: "முடிவுகள் துல்லியமானவையா?", a: "நீங்கள் உள்ளிடும் விவரங்களை அடிப்படையாகக் கொண்ட பயனுள்ள கணிப்புகள். முக்கிய முடிவுக்கு முன் வயலையும் உங்கள் அனுபவத்தையும் சரிபார்க்கவும்." },
      { q: "பயிர்களை ஆன்லைனில் வாங்கி விற்க முடியுமா?", a: "ஆம். உள்நுழைந்து சந்தையைத் திறந்து வாங்குபவர் அல்லது விற்பவர் என்பதை தேர்வு செய்யுங்கள்." },
    ],
    finalTitle: "உங்கள் அடுத்த விவசாய முடிவு இங்கே தொடங்கலாம்.",
    finalBody: "பயிர், வானிலை அல்லது அறுவடை பற்றி ஒரு எளிய கேள்வியுடன் தொடங்குங்கள்.",
    finalButton: "விளைச்சல் கணிப்புடன் தொடங்குங்கள்",
  },
  hi: {
    eyebrow: "भारतीय किसानों के लिए आसान उपकरण",
    title: "हर कदम पर खेती के बेहतर फैसले लें।",
    intro: "अपनी फसल समझें, मौसम देखें, उपज का अनुमान लगाएँ और फसल ऑनलाइन खरीदें या बेचें — एक आसान जगह पर।",
    getStarted: "शुरू करें",
    explore: "सेवाएँ देखें",
    sell: "फसल बेचें",
    talk: "मदद चाहिए? AI सहायक से बात करें",
    trust: "रोज़ के खेती के फैसलों के लिए",
    trustSub: "अंग्रेज़ी, तमिल या हिंदी में इस्तेमाल करें। आज की ज़रूरत वाले उपकरण से शुरू करें।",
    servicesEyebrow: "आप क्या कर सकते हैं",
    servicesTitle: "बिना उलझन के उपयोगी उपकरण।",
    servicesSub: "नीचे कोई सेवा चुनें। अगला कदम साफ़ दिखाई देगा।",
    services: [
      { title: "AI खेती सहायक", body: "फसल, मिट्टी, कीट और खेती के बारे में अपनी भाषा में सवाल पूछें।" },
      { title: "फसल रोग पहचान", body: "जब पत्ते या पौधे स्वस्थ न दिखें, तब मार्गदर्शन पाएँ।" },
      { title: "मौसम पूर्वानुमान", body: "आज का मौसम, 7 दिन का अनुमान और खेत की सलाह देखें।" },
      { title: "बाज़ार भाव", body: "खरीदने या बेचने से पहले फसल की सूची और भाव देखें।" },
      { title: "उपज का अनुमान", body: "कुछ आसान खेत की जानकारी डालकर फसल का अनुमान लगाएँ।" },
      { title: "किसान बाज़ार", body: "ताज़ी फसल ऑनलाइन खरीदें या अपनी उपज बिक्री के लिए भेजें।" },
    ],
    howEyebrow: "यह कैसे काम करता है",
    howTitle: "छोटे कदम से शुरू करें, उपयोगी जवाब पाएँ।",
    steps: [
      { title: "एक उपकरण चुनें", body: "मौसम, फसल मदद, उपज अनुमान या बाज़ार चुनें।" },
      { title: "अपनी जानकारी डालें", body: "अपनी फसल, जगह या मिट्टी की जानकारी कुछ आसान जगहों पर दें।" },
      { title: "अगला कदम उठाएँ", body: "नतीजे से खेत का काम तय करें, फसल बचाएँ या भरोसे से बेचें।" },
    ],
    benefitsEyebrow: "किसान इसे क्यों इस्तेमाल करते हैं",
    benefitsTitle: "असली खेत के काम के लिए साफ़ जवाब।",
    benefits: [
      { title: "समझने में आसान", body: "AI नया हो तब भी आसान भाषा और उपयोगी सलाह मिलती है।" },
      { title: "आपकी भाषा में", body: "ज़रूरत के अनुसार अंग्रेज़ी, तमिल और हिंदी बदलें।" },
      { title: "भारत के लिए", body: "भारतीय फसल नाम, रुपये, ज़िले और स्थानीय उदाहरण।" },
      { title: "एक ही जगह", body: "फसल, मौसम, उपज और खरीद-बिक्री सब एक जगह।" },
    ],
    cropsEyebrow: "फसल गाइड",
    cropsTitle: "अपनी फसल को बेहतर जानें।",
    cropsSub: "किसी फसल पर टैप करके उसकी ज़रूरतें और उपयोग देखें।",
    cropButton: "सभी फसल गाइड देखें",
    feedbackEyebrow: "नमूना किसान प्रतिक्रिया",
    feedback: "कदम समझने में आसान हैं। पहले मौसम देखकर खेत में कौन सा काम करना है, यह तय कर सकता हूँ।",
    feedbackName: "नमूना प्रतिक्रिया",
    feedbackRole: "किसान उपयोगकर्ता का उदाहरण",
    faqEyebrow: "आम सवाल",
    faqTitle: "शुरू करने से पहले जवाब।",
    faqs: [
      { q: "क्या इसे इस्तेमाल करने के लिए विशेषज्ञ होना ज़रूरी है?", a: "नहीं। कोई सेवा चुनें और स्क्रीन पर दिए आसान सवालों के जवाब दें।" },
      { q: "क्या मैं तमिल या हिंदी में इस्तेमाल कर सकता हूँ?", a: "हाँ। पेज के ऊपर भाषा बटन से भाषा बदल सकते हैं।" },
      { q: "क्या नतीजे बिल्कुल सही होते हैं?", a: "नतीजे आपकी जानकारी पर आधारित उपयोगी अनुमान हैं। बड़े फैसले से पहले खेत और अपना अनुभव ज़रूर देखें।" },
      { q: "क्या फसल ऑनलाइन खरीद और बेच सकते हैं?", a: "हाँ। साइन इन करके बाज़ार खोलें और खरीदार या विक्रेता का विकल्प चुनें।" },
    ],
    finalTitle: "आपका अगला खेती का फैसला यहीं से शुरू हो सकता है।",
    finalBody: "फसल, मौसम या उपज के बारे में एक आसान सवाल से शुरुआत करें।",
    finalButton: "उपज अनुमान से शुरू करें",
  },
};

function Home() {
  const { lang } = useSite();
  const copy = homeCopy[lang];

  return (
    <div className="bg-card">
      <Hero copy={copy} />
      <Reveal><TrustStrip copy={copy} /></Reveal>
      <Reveal><Services copy={copy} /></Reveal>
      <Reveal><HowItWorks copy={copy} /></Reveal>
      <Reveal><Benefits copy={copy} /></Reveal>
      <Reveal><CropPreview copy={copy} /></Reveal>
      <Reveal><Feedback copy={copy} /></Reveal>
      <Reveal><Faqs copy={copy} /></Reveal>
      <Reveal><FinalCta copy={copy} /></Reveal>
    </div>
  );
}

function Hero({ copy }: { copy: HomeCopy }) {
  return (
    <section className="border-b border-grass-800/10 bg-card py-10 md:py-16 lg:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-grass-100 px-3 py-1.5 text-xs font-semibold text-grass-800">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
            {copy.eyebrow}
          </div>
          <h1 className="max-w-[12ch] text-4xl font-semibold leading-[1.05] tracking-tight text-grass-900 md:text-6xl lg:text-7xl">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-[58ch] text-base leading-7 text-grass-800 md:text-lg">{copy.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/predict" className="ripple-btn inline-flex items-center justify-center rounded-full bg-grass-800 px-5 py-3 text-sm font-semibold text-grass-50 hover:bg-grass-900">
              {copy.getStarted} <span aria-hidden>→</span>
            </Link>
            <a href="#services" className="ripple-btn inline-flex items-center justify-center rounded-full border border-grass-800/20 bg-card px-5 py-3 text-sm font-semibold text-grass-900 hover:bg-grass-100">
              {copy.explore}
            </a>
            <Link to="/auth/seller-login" className="inline-flex items-center justify-center rounded-full px-2 py-3 text-sm font-semibold text-grass-800 underline decoration-grass-400 underline-offset-4 hover:text-grass-900">
              {copy.sell}
            </Link>
          </div>
          <Link to="/assistant" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-grass-700 hover:text-grass-900">
            <MicIcon className="size-4" /> {copy.talk} <span aria-hidden>↗</span>
          </Link>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[1.75rem] bg-grass-100 shadow-lift ring-1 ring-grass-800/10">
            <img src={heroGrass} alt="Green crop field in soft morning light" width={1920} height={1024} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-card/80 bg-card/95 p-4 shadow-lift backdrop-blur md:left-8 md:right-8">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-grass-100 text-grass-800"><LeafIcon /></span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-grass-900">{copy.trust}</p>
                <p className="mt-1 text-xs leading-5 text-grass-700">{copy.trustSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-grass-900 py-8 text-grass-50">
      <div className="container-page grid gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10">
        <div className="flex items-center gap-3"><LeafIcon className="size-7 shrink-0 text-sun-500" /><span className="font-semibold">{copy.trust}</span></div>
        <p className="max-w-2xl text-sm leading-6 text-grass-100">{copy.trustSub}</p>
      </div>
    </section>
  );
}

function Services({ copy }: { copy: HomeCopy }) {
  const icons: ReactNode[] = [<MicIcon />, <SoilIcon />, <CloudIcon />, <MarketIcon />, <SatelliteIcon />, <MarketIcon />];
  const links = ["/assistant", "/assistant", "/weather", "/marketplace", "/predict", "/marketplace"] as const;
  return (
    <section id="services" className="scroll-mt-20 bg-card py-16 md:py-24">
      <div className="container-page">
        <SectionIntro eyebrow={copy.servicesEyebrow} title={copy.servicesTitle} body={copy.servicesSub} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.services.map((service, index) => (
            <Link key={service.title} to={links[index]} className="group rounded-2xl border border-grass-800/10 bg-card p-5 shadow-[0_10px_30px_-24px_var(--grass-900)] transition hover:-translate-y-1 hover:border-grass-600/40 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-xl bg-grass-100 text-grass-800 transition group-hover:bg-grass-800 group-hover:text-grass-50">{icons[index]}</span>
              <h3 className="mt-5 text-lg font-semibold text-grass-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-grass-700">{service.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-grass-800">Open service <span aria-hidden>→</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-grass-50 py-16 md:py-24">
      <div className="container-page">
        <SectionIntro eyebrow={copy.howEyebrow} title={copy.howTitle} />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="relative border-t-2 border-grass-600 pt-5 md:pt-6">
              <span className="font-mono text-sm font-semibold text-grass-600">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-grass-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-grass-700">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Benefits({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-card py-16 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <SectionIntro eyebrow={copy.benefitsEyebrow} title={copy.benefitsTitle} />
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {copy.benefits.map((benefit, index) => (
            <div key={benefit.title} className="flex gap-4">
              <span className="font-serif text-3xl text-grass-400">0{index + 1}</span>
              <div><h3 className="font-semibold text-grass-900">{benefit.title}</h3><p className="mt-1 text-sm leading-6 text-grass-700">{benefit.body}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CropPreview({ copy }: { copy: HomeCopy }) {
  const { lang } = useSite();
  return (
    <section className="bg-grass-100/70 py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro eyebrow={copy.cropsEyebrow} title={copy.cropsTitle} body={copy.cropsSub} />
          <Link to="/crops" className="shrink-0 text-sm font-semibold text-grass-800 underline decoration-grass-400 underline-offset-4">{copy.cropButton} →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cropData.slice(0, 4).map((crop) => (
            <Link to="/crops" key={crop.key} className="group overflow-hidden rounded-2xl bg-card shadow-lift ring-1 ring-grass-800/10">
              <img src={crop.img} alt={crop[lang].name} width={640} height={800} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="flex items-center justify-between gap-2 p-3"><span className="truncate text-sm font-semibold text-grass-900">{crop[lang].name}</span><span aria-hidden className="text-grass-600">↗</span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Feedback({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-card py-16 md:py-24">
      <div className="container-page">
        <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
          <img src={farmerPortrait} alt="Sample farmer feedback" width={512} height={512} loading="lazy" className="size-24 rounded-full object-cover ring-4 ring-grass-100" />
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-grass-600">{copy.feedbackEyebrow}</span>
            <blockquote className="mt-4 text-2xl font-medium leading-snug text-grass-900 md:text-3xl">“{copy.feedback}”</blockquote>
            <p className="mt-4 text-sm font-semibold text-grass-900">{copy.feedbackName}</p>
            <p className="mt-1 text-sm text-grass-700">{copy.feedbackRole}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faqs({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-grass-50 py-16 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionIntro eyebrow={copy.faqEyebrow} title={copy.faqTitle} />
        <div className="divide-y divide-grass-800/15 border-y border-grass-800/15">
          {copy.faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold text-grass-900 [&::-webkit-details-marker]:hidden">
                {faq.q}<span className="text-xl font-normal text-grass-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pt-3 text-sm leading-6 text-grass-700">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ copy }: { copy: HomeCopy }) {
  return (
    <section className="bg-card px-0 py-10 md:py-16">
      <div className="container-page">
        <div className="overflow-hidden rounded-[1.75rem] bg-grass-900 px-6 py-12 text-center text-grass-50 md:px-12 md:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">{copy.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-grass-100 md:text-base">{copy.finalBody}</p>
          <Link to="/predict" className="ripple-btn mt-7 inline-flex rounded-full bg-sun-500 px-5 py-3 text-sm font-semibold text-grass-900">{copy.finalButton} <span aria-hidden className="ml-2">→</span></Link>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-xl">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-grass-600">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-grass-900 md:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-sm leading-6 text-grass-700 md:text-base">{body}</p> : null}
    </div>
  );
}