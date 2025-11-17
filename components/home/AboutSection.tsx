"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/lib/store/language";
import { Award, Palette, Users } from "lucide-react";

export default function AboutSection() {
  const { t } = useLanguageStore();

  const features = [
    {
      icon: Palette,
      title: t("ترکیب رئال و میکس‌مدیا", "Realistic & Mixed Media"),
      description: t(
        "آثار هنری با ترکیبی منحصر به فرد از نقاشی رئال و تکنیک‌های میکس‌مدیا",
        "Unique artworks combining realistic painting with mixed media techniques"
      ),
    },
    {
      icon: Award,
      title: t("عضو انجمن نقاشان", "Painters Association Member"),
      description: t(
        "عضو رسمی انجمن نقاشان ایران با سابقه درخشان",
        "Official member of Iranian Painters Association with outstanding records"
      ),
    },
    {
      icon: Users,
      title: t("تجربه بین‌المللی", "International Experience"),
      description: t(
        "حضور در نمایشگاه‌های داخلی و خارجی و شناخته شده در سطح جهانی",
        "Presence in domestic and international exhibitions, globally recognized"
      ),
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="/images/artist-photo.jpg"
                alt={t("دکتر النازاشرفی", "Dr. Elnaz Ashrafi")}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-secondary mb-6">
              {t("درباره هنرمند", "About the Artist")}
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {t(
                "دکتر النازاشرفی هنرمندی است که با ترکیب تکنیک‌های نقاشی رئال و میکس‌مدیا، آثاری منحصر به فرد خلق می‌کند. او با الهام از فرهنگ ایرانی و هنر مدرن، پلی میان سنت و نوآوری می‌سازد.",
                "Dr. Elnaz Ashrafi is an artist who creates unique works by combining realistic painting and mixed media techniques. Inspired by Iranian culture and modern art, she bridges tradition and innovation."
              )}
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/about">
              <Button size="lg">
                {t("بیشتر بخوانید", "Read More")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
