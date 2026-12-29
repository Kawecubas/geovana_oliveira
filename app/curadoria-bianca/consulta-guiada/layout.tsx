import { bianca } from "@/lib/bianca";
export const dynamic = "force-dynamic";
export default async function GuidedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await bianca(true);
  return children;
}
