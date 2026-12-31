import { HospitalProvider } from "@/components/hospital-provider";

export default function HospitalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HospitalProvider>{children}</HospitalProvider>;
}
