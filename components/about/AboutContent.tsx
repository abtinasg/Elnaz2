"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguageStore } from "@/lib/store/language";
import { Award, Palette, Users, GraduationCap, Trophy, Brush } from "lucide-react";

export default function AboutContent() {
  const { t } = useLanguageStore();

  const achievements = [
    {
      icon: GraduationCap,
      title: t("تحصیلات", "Education"),
      description: t(
        "دکترای هنر و طراحی",
        "PhD in Art and Design"
      ),
    },
    {
      icon: Users,
      title: t("عضویت", "Membership"),
      description: t(
        "عضو رسمی انجمن نقاشان ایران",
        "Official member of Iranian Painters Association"
      ),
    },
    {
      icon: Trophy,
      title: t("جوایز", "Awards"),
      description: t(
        "برنده جوایز متعدد در نمایشگاه‌های هنری",
        "Winner of numerous awards in art exhibitions"
      ),
    },
    {
      icon: Brush,
      title: t("تخصص", "Expertise"),
      description: t(
        "ترکیب نقاشی رئال و میکس‌مدیا",
        "Combination of realistic painting and mixed media"
      ),
    },
  ];

  const exhibitions = [
    {
      year: "2024",
      title: t("نمایشگاه انفرادی گالری فرمانفرما", "Solo Exhibition at Farmanfarma Gallery"),
      location: t("تهران، ایران", "Tehran, Iran"),
    },
    {
      year: "2023",
      title: t("نمایشگاه گروهی هنر معاصر", "Contemporary Art Group Exhibition"),
      location: t("دبی، امارات", "Dubai, UAE"),
    },
    {
      year: "2022",
      title: t("بینال هنر تهران", "Tehran Art Biennale"),
      location: t("تهران، ایران", "Tehran, Iran"),
    },
    {
      year: "2021",
      title: t("نمایشگاه بین‌المللی هنر اسلامی", "International Islamic Art Exhibition"),
      location: t("استانبول، ترکیه", "Istanbul, Turkey"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-playfair font-bold text-secondary mb-4"
          >
            {t("دکتر النازاشرفی", "Dr. Elnaz Ashrafi")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground"
          >
            {t(
              "هنرمند، نقاش و عضو انجمن نقاشان ایران",
              "Artist, Painter, and Member of Iranian Painters Association"
            )}
          </motion.p>
        </div>
      </div>

      {/* Biography Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src="/images/artist-photo.jpg"
                alt={t("دکتر النازاشرفی", "Dr. Elnaz Ashrafi")}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary rounded-lg -z-10" />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-playfair font-bold text-secondary">
              {t("بیوگرافی", "Biography")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "دکتر النازاشرفی هنرمندی است که با ترکیب تکنیک‌های نقاشی رئال و میکس‌مدیا، آثاری منحصر به فرد خلق می‌کند. او با بیش از 15 سال تجربه در هنرهای تجسمی، توانسته است سبک منحصر به فردی را در آثار خود پدید آورد که در آن، عناصر سنتی هنر ایرانی با تکنیک‌های مدرن در هم می‌آمیزند.",
                "Dr. Elnaz Ashrafi is an artist who creates unique works by combining realistic painting and mixed media techniques. With over 15 years of experience in visual arts, she has developed a unique style that blends traditional Iranian art elements with modern techniques."
              )}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "او با الهام از فرهنگ غنی ایرانی و هنر معاصر جهان، پلی میان گذشته و حال می‌سازد و در آثارش، داستان‌هایی از هویت، فرهنگ و احساسات انسانی را روایت می‌کند.",
                "Inspired by Iran's rich culture and contemporary world art, she bridges the past and present, narrating stories of identity, culture, and human emotions through her works."
              )}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-playfair font-bold text-secondary text-center mb-12"
          >
            {t("افتخارات و دستاوردها", "Achievements & Honors")}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border rounded-lg p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <achievement.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground text-sm">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Exhibitions */}
      <div className="container mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-playfair font-bold text-secondary text-center mb-12"
        >
          {t("نمایشگاه‌ها", "Exhibitions")}
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {exhibitions.map((exhibition, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border rounded-lg p-6 flex gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center font-bold">
                  {exhibition.year}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{exhibition.title}</h3>
                <p className="text-muted-foreground">{exhibition.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Artist Statement */}
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Palette className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-playfair font-bold mb-6">
              {t("بیانیه هنری", "Artist Statement")}
            </h2>
            <p className="text-lg leading-relaxed opacity-90">
              {t(
                "هنر برای من، زبانی است فراتر از کلمات. در هر اثر، سعی می‌کنم احساسات، تجربیات و فرهنگی که در آن رشد کرده‌ام را با جهان به اشتراک بگذارم. ترکیب تکنیک‌های سنتی با رویکردهای مدرن، به من اجازه می‌دهد داستان‌هایی بگویم که هم ریشه در گذشته دارند و هم رو به آینده.",
                "For me, art is a language beyond words. In each work, I try to share the emotions, experiences, and culture in which I grew up with the world. Combining traditional techniques with modern approaches allows me to tell stories rooted in the past while facing the future."
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
