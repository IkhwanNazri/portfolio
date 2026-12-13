import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pilih karakter | Ikhwan Nazri",
};

export default function OnboardingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
