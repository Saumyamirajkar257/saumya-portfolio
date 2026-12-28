import Owner from "@/components/Owner";
export const metadata = { title: "Owner workspace", robots: { index: false, follow: false } };
export default function Private({ children }: { children: React.ReactNode }) {
  return <Owner>{children}</Owner>;
}
