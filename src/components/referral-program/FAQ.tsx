import RevealAnimation from '../animation/RevealAnimation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

interface FAQData {
  id: string;
  question: string;
  answer: string;
}

const referralFaqData: FAQData[] = [
  {
    "id": "1",
    "question": "How do I make an introduction?",
    "answer": "Ask Arlo how to record the introduction before sharing a link. Tell us which product or service the business is interested in."
  },
  {
    "id": "2",
    "question": "How do I get a referral link?",
    "answer": "Contact Arlo to check whether a link is available for the introduction and how to use it."
  },
  {
    "id": "3",
    "question": "What can I refer?",
    "answer": "Describe the need first, such as a website, application, or automation. Ask whether that product or service is eligible before offering a benefit."
  },
  {
    "id": "4",
    "question": "Does every introduction qualify for a reward?",
    "answer": "No. Check whether your introduction qualifies and how any reward would be applied before making a commitment to someone else."
  },
  {
    "id": "5",
    "question": "How can I check the status?",
    "answer": "Follow up with Arlo using the same thread or reference you used to record the introduction. Do not resend another person’s contact details without their permission."
  }
];

const Faq = () => {
  return (
    <section className="py-14 md:py-20 lg:py-28 bg-white dark:bg-secondary" aria-label="referral faq section">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="text-center space-y-3 mb-10">
            <span className="badge badge-yellow-v2">Questions &amp; Answers</span>
            <h2 className="text-heading-3 md:text-heading-2">Frequently Asked Questions</h2>
            <p className="text-secondary/70 dark:text-accent/70 max-w-[620px] mx-auto text-base md:text-lg">
              How to make an introduction, check eligibility, and follow up.
            </p>
          </div>
        </RevealAnimation>

        {/* faq accordion list */}
        <Accordion
          className="mx-auto mt-6 w-full max-w-[950px] space-y-4"
          defaultValue="1"
          enableScrollAnimation={true}
          animationDelay={0.1}>
          {referralFaqData.map((faq) => (
            <AccordionItem
              key={faq.id}
              className="border-stroke-1 dark:border-stroke-7 rounded-[20px] border"
              value={faq.id}>
              <AccordionTrigger
                iconClassName="size-7 data-[state=open]:bg-secondary dark:data-[state=open]:bg-accent data-[state=open]:text-white dark:data-[state=open]:text-secondary dark:text-secondary data-[state=closed]:bg-ns-green accordion-home-38 rounded-full flex items-center justify-center accordion-arrow transition-colors duration-300 ease-in-out"
                titleClassName="flex-1 text-left xl:text-heading-6 text-tagline-1 font-normal text-secondary dark:text-accent"
                className="flex w-full cursor-pointer items-center justify-between p-4 md:p-6 lg:p-8"
                value={faq.id}
                iconType="arrow">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent value={faq.id} className="px-8 text-secondary/80 dark:text-accent/80 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

Faq.displayName = 'Faq';
export default Faq;
