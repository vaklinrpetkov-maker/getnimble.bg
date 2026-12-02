import type { Metadata } from "next";
import ServicePage, { serviceMetadata, type ServicePageData } from "../../../components/ServicePage";
import { ROUTES, UI } from "../../../i18n";

const page: ServicePageData = {
  lang: "en",
  key: "ai",
  eyebrow: "AI for business",
  title: "AI for business that does real work",
  lead:
    "Nimble brings artificial intelligence into companies in Bulgaria. We automate routine tasks such as invoices, enquiries and reports, connect the software you already use, and train your team to work with AI.",
  serviceName: "AI implementation for business",
  sections: [
    {
      heading: "What AI does in a business",
      intro: "AI takes over the tasks that repeat every day and cost people time. These are the places where we use it most often.",
      items: [
        { title: "Invoices and documents", text: "The system reads the invoice, checks it and sends it for approval." },
        { title: "Customer enquiries", text: "An AI assistant answers around the clock and logs the enquiry." },
        { title: "Phone calls", text: "Every call leaves a summary with the next steps." },
        { title: "Contracts", text: "The contract is prepared from a template as soon as the deal is won." },
        { title: "Reports", text: "Data from all your software is gathered into one report." },
        { title: "Documents and knowledge", text: "You find the contract or answer you need in seconds." },
      ],
    },
    {
      heading: "How we bring AI into a business",
      intro: "We start with one process and continue in stages, without stopping your work.",
      steps: [
        { title: "Analysis", text: "We find where time is lost." },
        { title: "Plan and price", text: "You get a clear plan with a price for each stage." },
        { title: "Rollout", text: "We launch in stages, without stopping your work." },
        { title: "Training and growth", text: "We train the team and add new automations." },
      ],
    },
    {
      heading: "AI solutions for business",
      intro: "We choose what fits your company.",
      items: [
        { title: "Business process automation", text: "Approvals, documents and notifications with no manual work." },
        { title: "AI assistants and website chatbot", text: "They answer customers and staff around the clock." },
        { title: "CRM and ERP systems", text: "Orders, stock, customers and sales in one system." },
        { title: "System integration", text: "Your software exchanges data by itself." },
        { title: UI.en.pageLabel.geo, text: "So ChatGPT, Gemini and Perplexity recommend your company when customers ask.", href: ROUTES.en.geo },
        { title: UI.en.pageLabel.training, text: "Your team learns to work with AI on real tasks.", href: ROUTES.en.training },
      ],
    },
  ],
  faq: [
    {
      q: "What is AI for business?",
      a: "Systems that do routine work in place of people. They read documents, answer questions, move data between programs and prepare reports.",
    },
    {
      q: "Where should a company start with AI?",
      a: "With one process that repeats every day and takes a lot of time. We analyse it, automate it, and only then move on to the next one.",
    },
    {
      q: "Do we have to replace the software we use?",
      a: "No. Your team keeps the tools it knows. We connect them and add AI where it saves time.",
    },
    {
      q: "How much does it cost to implement AI?",
      a: "It depends on the process and on the software you use. After the analysis you get a plan with a price for each stage.",
    },
    {
      q: "Is it safe for company data?",
      a: "We decide together which data may be used and where. The team gets clear rules for working with AI.",
    },
    {
      q: "Where does Nimble work?",
      a: "Nimble (Нимбъл ЕООД) is based in Sofia and works with companies across Bulgaria.",
    },
  ],
  related: {
    page: "training",
    text: "Hands-on training for teams, with examples from your own work.",
  },
  cta: {
    title: "Which process takes most of your time?",
    text: "Tell us. We will show you what it looks like automated.",
  },
};

export const metadata: Metadata = serviceMetadata(
  page,
  "AI for business: implementing AI in companies | Nimble",
  "We implement AI in business: automation of invoices, enquiries and reports, AI assistants and team training. For companies in Bulgaria."
);

export default function Page() {
  return <ServicePage page={page} />;
}
