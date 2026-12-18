import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

const faqData = [
  {
    "id": 1,
    "question": "Where can I read what Arlo is sharing?",
    "answer": "The Arlo Journal is a place to read articles and company updates. For a feature or fix in a specific release, ask Support about the product and version.",
    "link": "/blog",
    "linkLabel": "Read the Arlo Journal"
  },
  {
    "id": 2,
    "question": "How do I report an issue after an update?",
    "answer": "Send Support the product name, version, device or browser, and the steps that reproduce the problem. Include what changed after the update, if you know it.",
    "link": "/support",
    "linkLabel": "Contact Support"
  },
  {
    "id": 3,
    "question": "What if a change is not listed?",
    "answer": "Ask Support about the specific product and version. A change missing from the changelog does not tell you whether it is available in your account.",
    "link": "/support",
    "linkLabel": "Ask about a release"
  }
];

const ChangelogTab = () => {
  return (
    <Accordion
      className="mx-auto w-full max-w-[850px] space-y-4"
      defaultValue="1"
      enableScrollAnimation={true}
      animationDelay={0.1}>
      {faqData.map((item) => (
        <AccordionItem
          className="dark:bg-background-7 rounded-[20px] bg-white px-6 sm:px-8"
          key={item.id}
          value={item.id.toString()}>
          <AccordionTrigger
            titleClassName="flex-1 text-left sm:text-heading-6 text-tagline-1 font-normal text-secondary dark:text-accent"
            className="flex w-full cursor-pointer items-center justify-between pt-5 pb-5 sm:pt-8 sm:pb-8"
            value={item.id.toString()}
            iconType="arrow">
            {item.question}
          </AccordionTrigger>
          <AccordionContent value={item.id.toString()}>
            {item.answer}
            <Link href={item.link} className="mt-3 block w-fit font-medium underline underline-offset-4">
              {item.linkLabel}
            </Link>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default ChangelogTab;
