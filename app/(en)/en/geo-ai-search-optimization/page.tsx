import type { Metadata } from "next";
import ServicePage, { serviceMetadata, type ServicePageData } from "../../../components/ServicePage";

const page: ServicePageData = {
  lang: "en",
  key: "geo",
  eyebrow: "AI search optimization (GEO)",
  title: "AI search optimization (GEO)",
  lead:
    "Nimble helps companies in Bulgaria appear in the answers of ChatGPT, Gemini and Perplexity. We prepare your website and company information so that AI assistants can find, understand and cite it.",
  serviceName: "AI search optimization (GEO)",
  sections: [
    {
      heading: "What GEO is",
      intro:
        "GEO (Generative Engine Optimization) is optimization for AI search. The goal is that when a customer asks an AI assistant about a service like yours, your company is among those it recommends.",
      items: [
        { title: "It is not about geography", text: "GEO here has nothing to do with location. It stands for Generative Engine Optimization." },
        { title: "It complements SEO", text: "SEO ranks you in Google. GEO gets you into the answers of AI assistants." },
        { title: "It has other names", text: "You may also see it as ChatGPT optimization, LLM optimization, AEO or AIO." },
      ],
    },
    {
      heading: "What the service includes",
      items: [
        { title: "Access for AI crawlers", text: "We check whether ChatGPT, Gemini and Perplexity can read your website." },
        { title: "Content with clear answers", text: "Your pages answer directly the questions customers ask." },
        { title: "Structured data", text: "We describe the company and its services in a format machines understand." },
        { title: "The same facts everywhere", text: "Name, address and services match on the website, Google, LinkedIn and directories." },
        { title: "Presence on other sites", text: "AI recommends companies that others write about. We show you where to be present." },
        { title: "Tracking", text: "We check regularly what the assistants answer about your company." },
      ],
    },
    {
      heading: "How we work",
      steps: [
        { title: "Check", text: "We ask the AI assistants about your service and see who they recommend." },
        { title: "Plan", text: "You get a list of changes, ordered by importance." },
        { title: "Changes", text: "We make them on the website and beyond it." },
        { title: "Tracking", text: "We follow how the answers change." },
      ],
    },
  ],
  faq: [
    {
      q: "What is GEO?",
      a: "GEO (Generative Engine Optimization) is optimization for AI search engines such as ChatGPT, Gemini and Perplexity. The goal is for your company to appear in the answers they give customers.",
    },
    {
      q: "How is GEO different from SEO?",
      a: "SEO aims for a higher position in Google's results. GEO aims for your company to be mentioned and recommended in the AI assistant's answer. The two work together.",
    },
    {
      q: "Which AI assistants do you optimize for?",
      a: "ChatGPT, Gemini, Perplexity, Claude and the AI answers in Google.",
    },
    {
      q: "Do you guarantee that ChatGPT will recommend my company?",
      a: "No. Nobody can guarantee it, because AI answers change. We raise the chances by making the company easy to find, understand and cite.",
    },
    {
      q: "Do I still need SEO if I do GEO?",
      a: "Yes. AI assistants search the web before they answer. A website that ranks well in search engines appears in their answers more often.",
    },
    {
      q: "How long does GEO take?",
      a: "It depends on the website and on how much is written about the company online. Contact us to agree the details.",
    },
    {
      q: "How much does AI search optimization cost?",
      a: "We set the price after checking the website. Contact us to agree the details.",
    },
    {
      q: "Where does Nimble work?",
      a: "Nimble (Нимбъл ЕООД) is based in Sofia and works with companies across Bulgaria.",
    },
  ],
  related: {
    page: "ai",
    text: "How we bring AI into companies: automations, assistants and systems.",
  },
  cta: {
    title: "Want AI assistants to recommend your company?",
    text: "Tell us about the company. We will check what ChatGPT and Gemini answer about it.",
  },
};

export const metadata: Metadata = serviceMetadata(
  page,
  "AI search optimization (GEO): ChatGPT, Gemini, Perplexity | Nimble",
  "GEO for companies in Bulgaria: we prepare your website and company data so that ChatGPT, Gemini and Perplexity find, understand and recommend it."
);

export default function Page() {
  return <ServicePage page={page} />;
}
