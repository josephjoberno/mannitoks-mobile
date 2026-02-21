import { images } from "@/constants";

export const faqKeywords = [
  { id: "1", name: "General" },
  { id: "2", name: "Account" },
  { id: "3", name: "Transfers" },
  { id: "4", name: "Security" },
];

export const faqs = [
  // GENERAL
  {
    question: "What is Mannitoks?",
    answer:
      "Mannitoks is a secure money transfer app that allows you to send and receive funds instantly, both locally and internationally. You can also pay bills, top up your phone, and manage your wallet with ease.",
    type: "General",
  },
  {
    question: "How does Mannitoks work?",
    answer:
      "Create an account, link your bank or mobile wallet, and start sending money in just a few taps. You can track every transaction and receive instant notifications for all transfers.",
    type: "General",
  },
  {
    question: "Is Mannitoks available worldwide?",
    answer:
      "Yes, Mannitoks supports transfers to multiple countries and currencies. Availability and fees may vary depending on your region and local regulations.",
    type: "General",
  },
  {
    question: "Are there any fees for using Mannitoks?",
    answer:
      "Local transfers between Mannitoks users are free. Small service or exchange fees may apply for international or cross-border transfers, displayed before you confirm the transaction.",
    type: "General",
  },
  {
    question: "How long do transfers take?",
    answer:
      "Transfers between Mannitoks users are instant. Bank or international transfers may take 1–3 business days, depending on the recipient’s bank and location.",
    type: "General",
  },
  {
    question: "Can I use Mannitoks for bill payments?",
    answer:
      "Yes. Mannitoks allows you to pay for utilities, internet, and mobile top-ups directly from your wallet with just a few taps.",
    type: "General",
  },

  // ACCOUNT
  {
    question: "How do I create a Mannitoks account?",
    answer:
      "Download the app, sign up with your phone number or email, and verify your identity using a valid ID. Once verified, you can start sending and receiving money.",
    type: "Account",
  },
  {
    question: "I forgot my password—how do I reset it?",
    answer:
      "Tap “Forgot Password” on the login screen, enter your registered email or phone number, and follow the instructions sent to you.",
    type: "Account",
  },
  {
    question: "How do I update my profile information?",
    answer:
      "Go to Profile → Account Settings to update your name, email, phone number, or linked bank accounts. Don’t forget to save your changes.",
    type: "Account",
  },

  // TRANSFERS
  {
    question: "How do I send money with Mannitoks?",
    answer:
      "Open the app, tap on the Transfer button, select a recipient from your contacts or enter their details, add the amount, and confirm. You’ll get an instant confirmation once it’s sent.",
    type: "Transfers",
  },
  {
    question: "How do I receive money?",
    answer:
      "When someone sends you money, you’ll receive a notification instantly. The funds will appear in your Mannitoks wallet or linked bank account.",
    type: "Transfers",
  },
  {
    question: "Can I cancel a transfer after sending it?",
    answer:
      "Transfers to another Mannitoks user are instant and can’t be canceled once completed. For pending bank transfers, contact our support team immediately.",
    type: "Transfers",
  },

  // SECURITY
  {
    question: "How does Mannitoks keep my money safe?",
    answer:
      "Mannitoks uses advanced encryption, two-factor authentication, and fraud monitoring to ensure your personal and financial data stay protected at all times.",
    type: "Security",
  },
  {
    question: "What should I do if I notice suspicious activity?",
    answer:
      "Go to Security Settings to freeze your account temporarily, then contact Mannitoks Support. Our team will help you secure your account and investigate any unauthorized actions.",
    type: "Security",
  },
  {
    question: "How can I increase my transfer limits?",
    answer:
      "Complete full identity verification (KYC) in your Profile section. Verified users get higher transaction limits and access to premium features.",
    type: "Security",
  },
];

export const allContacts = [
    {
        id: "1",
        name: "Abigail Vaniasiwa",
        email: "abigail_vaniasiwa@gmail.com",
        image: images.user1
    },
    {
        id: "2",
        name: "Adaline Gutenberg",
        email: "adaline_gutenberg@gmail.com",
        image: images.user2
    },
    {
        id: "3",
        name: "Alan Williamson",
        email: "alan_williamson@gmail.com",
        image: images.user3
    },
    {
        id: "4",
        name: "Albert Alenxander",
        email: "albert_alenxander@gmail.com",
        image: images.user4
    },
    {
        id: "5",
        name: "Alyssa Russel",
        email: "alyssa_russel@gmail.com",
        image: images.user5
    },
    {
        id: "6",
        name: "Anthony Robertson",
        email: "anthony_robertson@gmail.com",
        image: images.user6
    },
    {
        id: "7",
        name: "Arianna Cooper",
        email: "arianna_cooper@gmail.com",
        image: images.user7
    },
    {
        id: "8",
        name: "Arthur Watson",
        email: "arthur_watson@gmail.com",
        image: images.user8
    },
    {
        id: "9",
        name: "Aubrey Watson",
        email: "aubrey_watson@gmail.com",
        image: images.user9
    },
    {
        id: "10",
        name: "Jeannette Liliana",
        email: "jeannette_liliana@gmail.com",
        image: images.user10
    },
    {
        id: "11",
        name: "Jennifer Watson",
        email: "jennifer_watson@gmail.com",
        image: images.user11
    }
];

export const selectedContacts = [
    {
        id: "1",
        name: "Abigail Vaniasiwa",
        email: "abigail_vaniasiwa@gmail.com",
        image: images.user1,
        amount: 100
    },
    {
        id: "2",
        name: "Adaline Gutenberg",
        email: "adaline_gutenberg@gmail.com",
        image: images.user2,
        amount: 100
    },
    {
        id: "3",
        name: "Alan Williamson",
        email: "alan_williamson@gmail.com",
        image: images.user3,
        amount: 100
    },
    {
        id: "4",
        name: "Albert Alenxander",
        email: "albert_alenxander@gmail.com",
        image: images.user4,
        amount: 100
    },
    {
        id: "5",
        name: "Alyssa Russel",
        email: "alyssa_russel@gmail.com",
        image: images.user5,
        amount: 100
    },
    {
        id: "6",
        name: "Anthony Robertson",
        email: "anthony_robertson@gmail.com",
        image: images.user6,
        amount: 100
    },
    {
        id: "7",
        name: "Arianna Cooper",
        email: "arianna_cooper@gmail.com",
        image: images.user7,
        amount: 100
    },
    {
        id: "8",
        name: "Arthur Watson",
        email: "arthur_watson@gmail.com",
        image: images.user8,
        amount: 100
    }
]

export const allFavouriteContacts = [
    {
        id: "1",
        name: "Anthony Robertson",
        email: "anthony_robertson@gmail.com",
        image: images.user6
    },
    {
        id: "2",
        name: "Arianna Cooper",
        email: "arianna_cooper@gmail.com",
        image: images.user7
    },
    {
        id: "3",
        name: "Arthur Watson",
        email: "arthur_watson@gmail.com",
        image: images.user8
    },
    {
        id: "4",
        name: "Aubrey Watson",
        email: "aubrey_watson@gmail.com",
        image: images.user9
    },
    {
        id: "5",
        name: "Jeannette Liliana",
        email: "jeannette_liliana@gmail.com",
        image: images.user10
    },
    {
        id: "6",
        name: "Jennifer Watson",
        email: "jennifer_watson@gmail.com",
        image: images.user11
    },
    {
        id: "7",
        name: "Abigail Vaniasiwa",
        email: "abigail_vaniasiwa@gmail.com",
        image: images.user1
    },
    {
        id: "8",
        name: "Adaline Gutenberg",
        email: "adaline_gutenberg@gmail.com",
        image: images.user2
    },
    {
        id: "9",
        name: "Alan Williamson",
        email: "alan_williamson@gmail.com",
        image: images.user3
    },
    {
        id: "10",
        name: "Albert Alenxander",
        email: "albert_alenxander@gmail.com",
        image: images.user4
    },
    {
        id: "11",
        name: "Alyssa Russel",
        email: "alyssa_russel@gmail.com",
        image: images.user5
    }
];