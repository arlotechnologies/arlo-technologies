type ProjectNarrative = {
  focus: string;
  audience: string;
  challenge: string;
  visibleWork: string;
  evidence: string;
  takeaway: string;
};

export const projectNarratives: Record<string, ProjectNarrative> = {
  "raveena-sarees": {
    focus: "From festive inspiration to a saree shortlist",
    audience: "Shoppers choosing a saree for a celebration or gift",
    challenge: "An online shopper cannot handle the fabric or see the drape in person. A festive storefront needs to help the shopper move from an appealing look to a product they can compare.",
    visibleWork: "The portfolio artwork presents cream, red and pink sarees in an occasion setting. The draped garments carry the visual story, while the brand name and motifs frame it around tradition.",
    evidence: "The artwork shows brand and collection presentation, not a catalogue, checkout or completed order. The storefront could not be independently reviewed.",
    takeaway: "Use full-look photography to set the occasion, then show the border and weave up close on the product page. Put material, included pieces and delivery details beside the price so the shopper can decide without guessing."
  },
  revengo: {
    focus: "Making supply and logistics services easy to tell apart",
    audience: "Procurement and operations teams comparing suppliers",
    challenge: "A buyer looking to source goods has a different brief from one looking to move them. A broad corporate introduction can obscure that distinction.",
    visibleWork: "The portfolio artwork leads with supply and logistics, then names wholesale supply, manufacturing supply, logistics solutions and business support. Warehouse and freight imagery provide context for the service labels.",
    evidence: "The artwork establishes the service positioning. It does not verify the current site journey, geographic coverage, fleet ownership, tracking or a working quote flow.",
    takeaway: "Let buyers choose what they need before asking for details. A supply enquiry can ask for the product and quantity; a freight enquiry can ask where the shipment starts, where it is going and when it needs to arrive."
  },
  "career-corner-india": {
    focus: "One site for students, professionals and employers",
    audience: "Students seeking guidance, professionals exploring training and employers seeking staffing",
    challenge: "The same homepage needs to serve people who arrived for very different reasons. A student preparing for an entrance exam should not have to sift through employer services to find mentorship.",
    visibleWork: "The public homepage separates educational mentorship, professional training and staffing. It describes exam coaching and study support under mentorship and names training topics such as software development and digital marketing. Its FAQ explains how to start a counselling enquiry.",
    evidence: "Verified on the public homepage: the service sections, enquiry prompts and FAQ. No booking was submitted, and enrolment, placement and admission outcomes were not assessed.",
    takeaway: "Give each audience a starting point named for its task. Reserve shared contact information for people who are still unsure whether they need mentorship, training or recruitment."
  },
  "aeli-adops": {
    focus: "Giving publishers a starting point for ad operations",
    audience: "Publishers comparing monetisation and ad operations support",
    challenge: "A publisher may need help setting up ad inventory, diagnosing an existing issue or deciding where to start. These are different conversations, even if they all concern ad revenue.",
    visibleWork: "The portfolio artwork introduces monetisation setup, revenue optimisation, ad operations support and a publisher audit. The audit is presented separately from ongoing support, giving the offer an entry point for publishers who have not diagnosed the issue.",
    evidence: "Only the portfolio artwork was available for independent review. Its dashboard is illustrative, not client data, verified results or evidence of a platform partnership.",
    takeaway: "Separate diagnosis from ongoing management. For an audit enquiry, ask what the publisher uses today and what they want investigated before offering a larger engagement."
  },
  "noble-scientific-solutions": {
    focus: "Explaining a technical supply range at a glance",
    audience: "Education, research and industrial buyers identifying an equipment supplier",
    challenge: "A teaching lab, a research team and an industrial buyer may all need equipment, but they do not start with the same specifications. The supplier introduction needs to convey breadth without making the catalogue sound interchangeable.",
    visibleWork: "The portfolio artwork names lab equipment, scientific instruments, robotic components and industrial supplies, alongside education, research and business audiences. Those two groupings let buyers identify themselves and recognise the kinds of items on offer.",
    evidence: "The portfolio artwork documents the presentation of the offer. There is no external project site linked here; stock, certifications, shipping destinations and ordering are not independently verified.",
    takeaway: "Pair product families with applications. For quote-led purchases, give buyers a way to supply a model number or specification, quantity and destination before discussing availability."
  }
};
