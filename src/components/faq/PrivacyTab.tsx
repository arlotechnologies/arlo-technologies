import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

const faqData = [
  {
    "id": 1,
    "question": "Where can I read the website privacy policy?",
    "answer": "The Privacy Policy is the source for details about information handled through this site and the contact options for privacy questions.",
    "link": "/privacy-policy",
    "linkLabel": "Read the Privacy Policy"
  },
  {
    "id": 2,
    "question": "Where are privacy notices for a specific product?",
    "answer": "Open the product page and look for its privacy or legal information. Check the notice for the product you use rather than assuming all Arlo products work the same way.",
    "link": "/products",
    "linkLabel": "Find your product"
  },
  {
    "id": 3,
    "question": "What should I avoid sharing in a support request?",
    "answer": "Leave out passwords, one-time codes, secret keys, and private documents. If a screenshot helps explain the issue, remove personal or confidential information first.",
    "link": "/support",
    "linkLabel": "Get help safely"
  }
];

const PrivacyTab = () => {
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

export default PrivacyTab;
