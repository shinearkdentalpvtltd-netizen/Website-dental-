import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, type ServiceDetail } from "@/components/ServiceDetailPage";
import { serviceHead } from "@/lib/service-jsonld";

const DATA: ServiceDetail = {
  eyebrow: "Designed around your face",
  title: "Smile Makeover",
  accent: "in RT Nagar, from subtle to striking.",
  localName: "a smile makeover",
  intro:
    "Stained, chipped, gapped, uneven or crooked teeth can make you hide your smile. A smile makeover combines cosmetic treatments — whitening, composite bonding, veneers, crowns, gum contouring and aligners — into one plan designed around your face. At Shine Ark Dental in RT Nagar we show you a preview of the planned result before any tooth is touched.",
  priceFrom: "₹3,000",
  visits: "1-4 visits",
  benefits: [
    { title: "See it before you commit", description: "We plan the new smile from photographs and a trial mock-up, so you can see the shape and length before treatment." },
    { title: "Least invasive first", description: "Whitening and bonding often achieve a lot without drilling. Veneers or crowns are suggested only when they are the better option." },
    { title: "Natural, not 'fake'", description: "Tooth shape, shade and proportion are matched to your face, lips and skin tone." },
    { title: "Clear, written pricing", description: "Every option comes with a written cost, so you can choose what fits your budget." },
  ],
  process: [
    { step: "1", title: "Smile consultation", description: "We discuss what bothers you, examine your teeth and gums and take photos." },
    { step: "2", title: "Design & preview", description: "We plan the new smile and show you a preview or trial mock-up in the mouth." },
    { step: "3", title: "Preparation", description: "Any decay or gum problems are treated, and whitening is done first if planned, so shades can be matched." },
    { step: "4", title: "Final treatment", description: "Bonding, veneers or crowns are placed and polished, and your bite is checked." },
  ],
  includes: [
    "Smile consultation and photographs",
    "Treatment design and preview",
    "Written options with costs",
    "Shade matching",
    "Review visit after treatment",
  ],
  faqs: [
    { q: "How much does a smile makeover cost in RT Nagar?", a: "It depends on the treatments chosen. At Shine Ark Dental, composite bonding starts from ₹3,000 per tooth, in-clinic whitening is ₹12,000, and porcelain veneers start from ₹14,000 per tooth. You receive a written estimate after the consultation." },
    { q: "What is the difference between bonding and veneers?", a: "Bonding is composite resin added directly to the tooth in one visit, usually without drilling. Porcelain veneers are thin shells made in a lab; they resist staining better and last longer, but need some tooth preparation." },
    { q: "How long does a smile makeover take?", a: "Whitening and bonding can be done in one or two visits. Veneers usually take two to three visits over one to two weeks. Plans involving aligners take months." },
    { q: "Is a smile makeover permanent?", a: "Veneers and crowns are long-lasting but not lifelong — they may need replacing after many years. Whitening fades gradually and can be topped up." },
    { q: "Can crooked teeth be fixed without braces?", a: "Mildly uneven teeth can often be disguised with bonding or veneers. For more crowding, aligners or braces give a healthier result. We'll explain the trade-offs honestly." },
  ],
};

export const Route = createFileRoute("/smile-makeover")({
  head: () =>
    serviceHead({
      path: "/smile-makeover",
      title: "Smile Makeover in RT Nagar, Bangalore | Smile Design, Bonding & Veneers – Shine Ark Dental",
      description: "Smile makeover and smile design in RT Nagar, Bengaluru — whitening, composite bonding, veneers and aligners planned around your face. Preview before treatment. Bonding from ₹3,000.",
      schemaName: "Smile Makeover",
      faqs: DATA.faqs,
      priceFrom: "3000",
    }),
  component: () => <ServiceDetailPage data={DATA} />,
});
