import RootShell, { rootMetadata } from "../components/RootShell";

export const metadata = rootMetadata("bg");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="bg">{children}</RootShell>;
}
