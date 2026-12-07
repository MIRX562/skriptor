"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LandingHeader } from "./landing-header";
import {
  CheckCircle2,
  ChevronRight,
  FileAudio,
  Headphones,
  Languages,
  Layers,
  MessageSquareText,
  Mic,
  Play,
  Sparkles,
  Timer,
  Users,
  Wand2,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { WorkInProgressBanner } from "@/components/work-in-progress";
import { LiteTranscriptionForm } from "./lite-transcription-form";
import SoftAurora from "@/components/SoftAurora";
import GradientText from "@/components/GradientText";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "@/components/language-switcher";
import Logo from "@/components/logo";

export function LandingPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <LandingHeader locale={locale} dict={dict} />
      {/* <WorkInProgressBanner /> */}

      {/* Hero Section */}
      <section className="relative overflow-hidden py-6 md:py-12 min-h-[700px] flex items-center bg-white dark:bg-slate-950 transition-colors duration-500">
        <div className="absolute inset-0 z-0">
          <SoftAurora
            lightColor1="#5eead4" // teal-300
            lightColor2="#0d9488" // teal-600
            darkColor1="#2dd4bf"  // teal-400
            darkColor2="#115e59"  // teal-800
            brightness={1.2}
            speed={0.5}
            enableMouseInteraction={false}
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              custom={0}
              className="flex flex-col gap-4"
            >
              <Badge className="w-fit bg-teal-50 text-teal-700 hover:bg-teal-100 dark:bg-teal-900/20 dark:text-teal-400 dark:hover:bg-teal-900/30 transition-colors">
                <Sparkles className="mr-1 h-3 w-3" />
                {dict.landing.hero.badge}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                {dict.landing.hero.titlePart1}{" "}
                <GradientText
                  className="inline-flex"
                  colors={["#0d9488", "#2dd4bf", "#5eead4"]}
                  animationSpeed={5}
                >
                  {dict.landing.hero.titleHighlight}
                </GradientText>
              </h1>
              {dict.landing.hero.description}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700 text-white dark:bg-teal-600 dark:hover:bg-teal-700"
                >
                  <Link href="/sign-up">
                    {dict.landing.hero.getStarted}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative mx-auto lg:mr-0 w-full max-w-[600px] z-10 mt-8 lg:mt-0"
            >
              <LiteTranscriptionForm
                dict={dict.landing.liteForm}
                common={dict.common}
                fullDict={dict}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12 md:mb-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={0}
            >
              <Badge className="mb-4 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:bg-teal-900/20 dark:text-teal-400 dark:hover:bg-teal-900/30">
                {dict.landing.features.badge}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
                {dict.landing.features.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-[800px] mx-auto">
                {dict.landing.features.description}
              </p>
            </motion.div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: (
                  <Mic className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.accuracy.title,
                description: dict.landing.features.items.accuracy.description,
              },
              {
                icon: (
                  <Timer className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.realtime.title,
                description: dict.landing.features.items.realtime.description,
              },
              {
                icon: (
                  <Languages className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.languages.title,
                description: dict.landing.features.items.languages.description,
              },
              {
                icon: (
                  <Users className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.speakers.title,
                description: dict.landing.features.items.speakers.description,
              },
              {
                icon: (
                  <MessageSquareText className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.summaries.title,
                description: dict.landing.features.items.summaries.description,
              },
              {
                icon: (
                  <Wand2 className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.features.items.vocabulary.title,
                description: dict.landing.features.items.vocabulary.description,
              },
            ].map((feature: { icon: ReactNode; title: string; description: string }, i: number) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                custom={i}
              >
                <Card className="h-full border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 flex flex-col gap-4">
                    <div className="p-3 rounded-lg bg-teal-50 dark:bg-teal-900/20 w-fit">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12 md:mb-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={0}
            >
              <Badge className="mb-4 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:bg-teal-900/20 dark:text-teal-400 dark:hover:bg-teal-900/30">
                {dict.landing.howItWorks.badge}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
                {dict.landing.howItWorks.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-[800px] mx-auto">
                {dict.landing.howItWorks.description}
              </p>
            </motion.div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: (
                  <FileAudio className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.howItWorks.steps.upload.title,
                description: dict.landing.howItWorks.steps.upload.description,
              },
              {
                step: "02",
                icon: (
                  <Layers className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.howItWorks.steps.process.title,
                description: dict.landing.howItWorks.steps.process.description,
              },
              {
                step: "03",
                icon: (
                  <Headphones className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                ),
                title: dict.landing.howItWorks.steps.review.title,
                description: dict.landing.howItWorks.steps.review.description,
              },
            ].map((step: { step: string; icon: ReactNode; title: string; description: string }, i: number) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                custom={i}
                className="relative"
              >
                <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white dark:bg-slate-950 shadow-sm border border-slate-200 dark:border-slate-800">
                  <div className="absolute -top-5 flex items-center justify-center h-10 w-10 rounded-full bg-teal-600 text-white font-bold">
                    {step.step}
                  </div>
                  <div className="mt-6 mb-4">{step.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-700">
                    <ChevronRight className="h-8 w-8" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12 md:mb-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={0}
            >
              <Badge className="mb-4 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:bg-teal-900/20 dark:text-teal-400 dark:hover:bg-teal-900/30">
                {dict.landing.faq.badge}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
                {dict.landing.faq.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-[800px] mx-auto">
                {dict.landing.faq.description}
              </p>
            </motion.div>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {dict.landing.faq.items.map((faq: { question: string; answer: string }, i: number) => (
                <motion.div
                  key={faq.question}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  custom={i}
                >
                  <AccordionItem
                    value={`item-${i}`}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <AccordionTrigger className="text-left font-medium text-slate-900 dark:text-white py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 dark:text-slate-400 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-teal-500 to-teal-700 dark:from-teal-800 dark:to-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={0}
              className="max-w-[800px]"
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
                {dict.landing.cta.title}
              </h2>
              <p className="text-lg text-teal-100 mb-8">
                {dict.landing.cta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-teal-700 hover:bg-teal-50"
                >
                  <Link href="/sign-up">
                    {dict.landing.cta.getStarted}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-teal-600/20"
                >
                  <Link href="/contact">{dict.landing.cta.contactSales}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 bg-slate-900 text-slate-300">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Logo />
                <span className="font-medium text-lg text-white">Skriptor</span>
              </div>
              <p className="text-slate-400 mb-4">
                {dict.landing.footer.description}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">{dict.landing.footer.product}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#features" className="hover:text-white transition-colors">
                    {dict.landing.header.features}
                  </Link>
                </li>
                <li>
                  <Link href="/architecture" className="hover:text-white transition-colors">
                    {dict.landing.footer.links.architecture}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">{dict.landing.footer.company}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    {dict.landing.footer.links.contact}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">{dict.landing.footer.legal}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/tos" className="hover:text-white transition-colors">
                    {dict.landing.footer.links.terms}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    {dict.landing.footer.links.privacy}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-400">
              {dict.landing.footer.rights}
            </p>
            <div className="mt-4 md:mt-0">
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
