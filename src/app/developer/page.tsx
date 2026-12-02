import { DeveloperConsole } from "@/components/developer/developer-console";

export const metadata = {
  robots: { index: false, follow: false, noarchive: true },
  title: "Developer Console",
  description: "Mock MyPayTag developer account controls.",
};

export default function DeveloperPage() {
  return <DeveloperConsole />;
}
