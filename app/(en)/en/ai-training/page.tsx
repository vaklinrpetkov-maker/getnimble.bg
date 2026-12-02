import type { Metadata } from "next";
import ServicePage, { serviceMetadata, type ServicePageData } from "../../../components/ServicePage";

const page: ServicePageData = {
  lang: "en",
  key: "training",
  eyebrow: "AI training for teams",
  title: "AI training for teams and companies",
  lead:
    "Nimble trains teams in companies in Bulgaria to use artificial intelligence in their daily tasks. The training is hands-on, built on examples from your own work, and runs online or on site.",
  serviceName: "AI training for teams",
  sections: [
    {
      heading: "Training teams to work with AI",
      intro: "Four parts that we combine to suit the team.",
      items: [
        { title: "Team workshops", text: "Exercises on the department's real tasks." },
        { title: "Training by role", text: "Separate content for sales, finance and management." },
        { title: "In-house experts", text: "We prepare your own people to help the rest." },
        { title: "Rules and security", text: "It is clear which data is used where." },
      ],
    },
    {
      heading: "How the training runs",
      steps: [
        { title: "We pick the tasks", text: "We take real tasks from the team's work." },
        { title: "We practise together", text: "The team solves the tasks with AI in hands-on sessions." },
        { title: "We leave rules", text: "The team knows which data it may use and where." },
        { title: "We prepare experts", text: "Your own people keep helping the rest." },
      ],
    },
    {
      heading: "What the team can do afterwards",
      items: [
        { title: "Work faster", text: "The team uses AI in daily tasks from the next day." },
        { title: "Protect data", text: "Everyone knows what may be shared with AI and what may not." },
        { title: "Keep learning", text: "The in-house experts train new colleagues." },
      ],
    },
  ],
  faq: [
    {
      q: "What does the AI training include?",
      a: "Hands-on workshops on the team's real tasks, separate content by role, preparation of in-house experts and rules for working with data.",
    },
    {
      q: "Who is the training for?",
      a: "Teams in sales, finance and management. The content is different for each role.",
    },
    {
      q: "How is it different from a general AI course?",
      a: "We work with examples from your processes, not generic exercises. The team practises the tasks it does every day.",
    },
    {
      q: "How long does the training take?",
      a: "It depends on the team and its tasks. Contact us and we will agree the length together.",
    },
    {
      q: "Is the training online or on site?",
      a: "Both. You choose what suits the team.",
    },
    {
      q: "How much does AI training for a team cost?",
      a: "We set the price after a conversation about the team's needs. Contact us to agree the details.",
    },
    {
      q: "Where does Nimble run training?",
      a: "Nimble (Нимбъл ЕООД) is based in Sofia and works with companies across Bulgaria.",
    },
  ],
  related: {
    page: "ai",
    text: "How we bring AI into companies: automations, assistants and systems.",
  },
  cta: {
    title: "Want your team to work with AI?",
    text: "Tell us about the team. We will propose training built around its tasks.",
  },
};

export const metadata: Metadata = serviceMetadata(
  page,
  "AI training for teams and companies | Nimble",
  "Hands-on AI training for teams: workshops on real tasks, training by role and rules for working with data. For companies in Bulgaria."
);

export default function Page() {
  return <ServicePage page={page} />;
}
