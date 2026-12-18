export type ProductOverview = {
  name: string;
  slug: string;
  category: string;
  availability: string;
  headline: string;
  summary: string;
  audiences: string[][];
  workflow: string[][];
  access: string;
  action: string;
  website?: string;
};

export const productOverviews = {
  "arlo-auth": {
    "name": "Arlo Auth",
    "slug": "arlo-auth",
    "category": "Authentication and identity",
    "availability": "Contact for access",
    "headline": "Give users a clear path into your app",
    "summary": "Arlo Auth is Arlo Technologies’ authentication and identity project for web applications. Start by telling us which users need access and what your application must do after they sign in.",
    "audiences": [
      [
        "New web products",
        "Map who can create an account, which screens require sign-in, and how someone gets back in if they lose access."
      ],
      [
        "Existing apps",
        "List the login methods you already use, the accounts that would need to move, and any disruption your team needs to avoid."
      ]
    ],
    "workflow": [
      [
        "Map one account journey",
        "Follow a user from their first visit to a protected screen, then write down what should happen when a session expires."
      ],
      [
        "Identify the hard requirements",
        "Separate essential sign-in methods, recovery needs, and deployment constraints from options you can defer."
      ],
      [
        "Confirm the integration",
        "Ask Arlo which methods and environments are available before changing your application."
      ]
    ],
    "access": "This page is a product overview, not an integration guide. Contact Arlo to confirm provider access, supported sign-in methods, and onboarding before you plan a rollout.",
    "action": "Ask about Arlo Auth"
  },
  "samvad-messenger": {
    "name": "Samvad Messenger",
    "slug": "samvad-messenger",
    "category": "Personal messaging",
    "availability": "Web app",
    "headline": "Start with the people you message most",
    "summary": "Samvad Messenger is Arlo’s personal messaging app. Open it in a browser to see the current experience without downloading an installer.",
    "audiences": [
      [
        "Friends and family",
        "Start with the people you check in with regularly rather than moving every conversation at once."
      ],
      [
        "Small groups",
        "If you want to use it for a group, verify the current group and sharing options with a few people first."
      ]
    ],
    "workflow": [
      [
        "Open the web app",
        "Use the official web link and follow the access options shown on screen."
      ],
      [
        "Try a familiar conversation",
        "Start with someone you know and check that the experience works on the browsers you both use."
      ],
      [
        "Check what matters to you",
        "Verify the features you rely on in the current build, especially calls, file sharing, and account recovery."
      ]
    ],
    "access": "The browser app has a public link. This page does not list a native installer or make a claim about end-to-end encryption.",
    "action": "Open Samvad Messenger",
    "website": "https://samvad-messenger.web.app/"
  },
  "samraksha": {
    "name": "Samraksha",
    "slug": "samraksha",
    "category": "Personal document organization",
    "availability": "Contact for access",
    "headline": "Know where your important records are",
    "summary": "Samraksha is Arlo’s personal document vault project, aimed at making scattered records easier to organize and find when you need them.",
    "audiences": [
      [
        "Students",
        "Keep track of the certificates and transcripts you’re likely to need for applications."
      ],
      [
        "Working professionals",
        "Group employment records and credentials so you don’t have to hunt across email, downloads, and folders."
      ]
    ],
    "workflow": [
      [
        "Pick a small collection",
        "Start with one category, such as academic records, and decide which copies are current."
      ],
      [
        "Plan how you’ll find it again",
        "Use names you’ll recognize later and identify any dates you need to track separately."
      ],
      [
        "Check storage and recovery first",
        "Before moving sensitive records, ask which formats, storage and recovery options the current build supports. Keep your originals."
      ]
    ],
    "access": "No public installer is listed here. Contact Arlo for current access. Sanraksha Vault is a separate Arlo listing focused on an Android document workflow.",
    "action": "Ask about Samraksha"
  },
  "sandesh-ai": {
    "name": "Sandesh AI",
    "slug": "sandesh-ai",
    "category": "Business messaging and follow-up",
    "availability": "Public product site",
    "headline": "Give every customer conversation a next step",
    "summary": "Sandesh AI is for teams handling customer conversations across channels. Its product direction brings the inbox, AI-assisted replies, lead triage, and follow-up into one workflow.",
    "audiences": [
      [
        "Sales teams",
        "Work out who owns each new inquiry and when it needs a follow-up."
      ],
      [
        "Support and marketing teams",
        "Test whether your team can carry a conversation forward without asking customers to repeat their last message."
      ]
    ],
    "workflow": [
      [
        "Start with one channel",
        "Pick a channel your team already monitors and confirm it can be connected on your account."
      ],
      [
        "Set a review rule",
        "Decide which proposed replies can be handled routinely and which need someone to check price, policy, or commitments."
      ],
      [
        "Agree on the next action",
        "Try a small set of test conversations and check that each ends with an owner, a response, or a follow-up."
      ]
    ],
    "access": "The product site is public. Confirm workspace access and which channels or automation features are enabled before moving your team’s inbox or relying on a specific integration.",
    "action": "Visit Sandesh AI",
    "website": "https://www.sandeshai.online/"
  },
  "sampark-ai": {
    "name": "Sampark AI",
    "slug": "sampark-ai",
    "category": "WhatsApp business workflows",
    "availability": "Contact for access",
    "headline": "Handle routine WhatsApp questions without losing the handoff",
    "summary": "Sampark AI is Arlo’s WhatsApp-focused automation project for businesses that already handle customer inquiries in chat. A useful first scope is a repetitive question with a reliable answer and a clear way to hand it to a person.",
    "audiences": [
      [
        "Local service teams",
        "Start with a repeat question such as opening hours or what information is needed to request a booking."
      ],
      [
        "Retail and sales teams",
        "Map how you take a product inquiry, confirm the details, and follow up when someone needs a quote."
      ]
    ],
    "workflow": [
      [
        "Choose one recurring question",
        "Write down how customers actually ask and which approved answer your team uses."
      ],
      [
        "Define when a person takes over",
        "Keep complaints, special requests, and anything needing a judgment call with a team member."
      ],
      [
        "Confirm setup and permissions",
        "Ask about WhatsApp account requirements, supported workflows, and consent before sending automated outbound messages."
      ]
    ],
    "access": "No public self-serve setup is listed here. Contact Arlo to confirm current access and which parts of your proposed workflow can be supported.",
    "action": "Ask about Sampark AI"
  },
  "sanraksha": {
    "name": "Sanraksha Vault",
    "slug": "sanraksha",
    "category": "Android document vault project",
    "availability": "Contact for release details",
    "headline": "Keep the documents you need close at hand",
    "summary": "Sanraksha Vault is Arlo’s Android-focused document vault project for organizing copies of personal and family records. Its design focuses on keeping document workflows on your phone.",
    "audiences": [
      [
        "Households",
        "Work out which family records you need to find quickly and which copies should stay separate."
      ],
      [
        "Vehicle owners",
        "Group driving and vehicle paperwork so you know what to look for before a renewal or service visit."
      ]
    ],
    "workflow": [
      [
        "Choose what to organize",
        "Start with non-sensitive copies while you evaluate the current build. Keep original documents in their existing safe place."
      ],
      [
        "Check separation and backups",
        "Before adding private records, confirm how the build handles device loss, access recovery, and backups."
      ],
      [
        "Review any copy before sharing",
        "If the build offers redaction or PDF export, inspect the finished copy before sending it to anyone."
      ]
    ],
    "access": "Arlo does not list a public installer here. Ask for the current Android build, device requirements, and release details. This page does not certify encryption, government acceptance, or regulatory compliance.",
    "action": "Ask about Sanraksha Vault"
  }
} satisfies Record<string, ProductOverview>;
