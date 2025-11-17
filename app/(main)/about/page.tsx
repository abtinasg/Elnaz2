import { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "درباره هنرمند | About the Artist",
  description:
    "بیوگرافی و سوابق هنری دکتر النازاشرفی - عضو انجمن نقاشان ایران",
};

export default function AboutPage() {
  return <AboutContent />;
}
