import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FAQItem = { q: string; a: string };

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <Accordion type="single" collapsible className="w-full divide-y divide-border/60">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`item-${i}`} className="border-0 py-2">
          <AccordionTrigger className="text-left font-display font-semibold text-foreground text-lg hover:no-underline py-5">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-5">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}