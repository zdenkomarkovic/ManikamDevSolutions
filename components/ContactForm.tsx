"use client";
import { useForm } from "react-hook-form";
import { motion, MotionConfig } from "framer-motion";
import { useRef } from "react";

// Declare gtag_report_conversion function type
declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}
import {
  Form,
  FormField,
  FormControl,
  FormItem,
  FormMessage,
  FormLabel,
} from "./ui/form";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "./ui/textarea";
import { sendMail } from "@/lib/send-mail";
import { toast } from "sonner";
import {
  FaInstagram,
  FaFacebook,
  FaPhone,
  FaViber,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { BrandBackdrop } from "@/components/dark/DarkKit";
import { thankYouHref, privacyHref } from "@/locales/localeLinks";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ContactForm() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const router = useRouter();

  const contactFormSchema = z.object({
    name: z.string().min(2, {
      message: intl.formatMessage({ id: "contact.validation.nameRequired" }),
    }),
    phone: z.string().min(2, {
      message: intl.formatMessage({ id: "contact.validation.phoneRequired" }),
    }),
    email: z.string().email({
      message: intl.formatMessage({ id: "contact.validation.emailInvalid" }),
    }),
    message: z.string().min(10, {
      message: intl.formatMessage({
        id: "contact.validation.messageMinLength",
      }),
    }),
    hp_confirm: z.string().optional(),
    privacyConsent: z.boolean().refine((val) => val === true, {
      message: intl.formatMessage({ id: "contact.validation.privacyRequired" }),
    }),
  });

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
      hp_confirm: "",
      privacyConsent: false,
    },
  });

  const isLoading = form.formState.isSubmitting;
  const formLoadedAt = useRef(Date.now());

  const onSubmit = async (values: z.infer<typeof contactFormSchema>) => {
    const mailText = `Ime: ${values.name}\n Telefon: ${values.phone}\n Email: ${values.email}\n Poruka: ${values.message}`;
    const response = await sendMail({
      email: values.email,
      subject: "New Contact Us Form",
      text: mailText,
      honeypot: values.hp_confirm,
      formStartTime: formLoadedAt.current,
    });

    if (response?.messageId) {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
        "event",
        "generate_lead",
        { method: "contact_form", language: locale }
      );
      router.push(thankYouHref(locale));
    } else {
      toast.error(intl.formatMessage({ id: "contact.toast.error" }));
    }
    form.reset();
  };

  const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
  const EASE = [0.23, 1, 0.32, 1] as const;
  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-base text-white placeholder:text-gray-500 transition-colors duration-150 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus-visible:ring-orange-500/40";
  const label = "text-sm font-semibold text-gray-200";
  const tel = "+381641967267";

  const channels = [
    { href: `tel:${tel}`, icon: FaPhone, text: "+381 64 196 7267", name: "Poziv", color: "from-orange-600 to-orange-400", track: `tel:${tel}` },
    { href: `viber://chat?number=%2B381641967267`, icon: FaViber, text: "Viber", name: "Viber", color: "from-violet-600 to-purple-400", track: "viber://chat?number=%2B381641967267" },
    { href: "https://wa.me/381641967267", icon: FaWhatsapp, text: "WhatsApp", name: "WhatsApp", color: "from-green-600 to-emerald-400", track: "https://wa.me/381641967267" },
    { href: "mailto:manikamwebsolutions@gmail.com", icon: FaEnvelope, text: "manikamwebsolutions@gmail.com", name: "Email", color: "from-orange-600 to-orange-400" },
  ];

  const up = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: EASE },
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip text-gray-300">
        <BrandBackdrop />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute -right-40 top-[500px] h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
        </div>

        <div className="container relative mx-auto px-3 pb-20 pt-28 md:px-16 md:pb-28 md:pt-36">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            {/* Leva strana: naslov i kanali */}
            <div>
              <motion.h1 {...up(0)} className="text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl">
                {intl.formatMessage({ id: "contact.hero.title" })}
              </motion.h1>
              <motion.p {...up(0.08)} className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg">
                {intl.formatMessage({ id: "contact.hero.subtitle" })}
              </motion.p>

              <motion.ul {...up(0.16)} className="mt-8 space-y-3">
                {channels.map((c) => {
                  const Icon = c.icon;
                  const external = c.href.startsWith("http");
                  return (
                    <li key={c.name}>
                      <a
                        href={c.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        onClick={() => {
                          if (c.track) window.gtag_report_conversion?.(c.track);
                        }}
                        className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition duration-200 ease-out active:scale-[0.98] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:border-orange-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400`}
                      >
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-xl text-white shadow-lg shadow-orange-600/20`}>
                          <Icon aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold text-gray-400">{c.name}</span>
                          <span className="block truncate text-base font-bold text-white md:text-lg">{c.text}</span>
                        </span>
                        <FaArrowRight className={`h-3.5 w-3.5 shrink-0 text-orange-400 transition-transform duration-200 ease-out ${HOVER}:group-hover:translate-x-1`} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </motion.ul>

              <motion.div {...up(0.24)} className="mt-8 flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-gray-200">
                  <FaMapMarkerAlt className="text-orange-400" aria-hidden="true" />
                  {intl.formatMessage({ id: "contact.offices.serbia" })}
                </span>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/manikam.web.solutions/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-orange-400 transition duration-200 ease-out active:scale-[0.95] ${HOVER}:hover:border-orange-500/50 ${HOVER}:hover:text-orange-300`}
                  >
                    <FaInstagram aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61574784286298"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-orange-400 transition duration-200 ease-out active:scale-[0.95] ${HOVER}:hover:border-orange-500/50 ${HOVER}:hover:text-orange-300`}
                  >
                    <FaFacebook aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Desna strana: forma */}
            <motion.div
              {...up(0.12)}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur md:p-8"
            >
              <h2 className="mb-6 text-2xl font-bold text-white">
                {intl.formatMessage({ id: "contact.form.title" })}
              </h2>
              <Form {...form}>
                <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                  <FormField
                    control={form.control}
                    name="hp_confirm"
                    render={({ field: f }) => (
                      <FormItem className="sr-only">
                        <FormControl>
                          <Input {...f} tabIndex={-1} autoComplete="new-password" aria-hidden="true" data-lpignore="true" data-1p-ignore="true" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  {([
                    ["name", "nameLabel", "namePlaceholder", "name", "text"],
                    ["phone", "phoneLabel", "phonePlaceholder", "tel", "tel"],
                    ["email", "emailLabel", "emailPlaceholder", "email", "email"],
                  ] as const).map(([n, l, ph, ac, type]) => (
                    <FormField
                      key={n}
                      control={form.control}
                      name={n}
                      render={({ field: f }) => (
                        <FormItem>
                          <FormLabel className={label}>{intl.formatMessage({ id: `contact.form.${l}` })}</FormLabel>
                          <FormControl>
                            <Input
                              {...f}
                              type={type}
                              autoComplete={ac}
                              placeholder={intl.formatMessage({ id: `contact.form.${ph}` })}
                              className={field}
                            />
                          </FormControl>
                          <FormMessage className="text-sm font-medium text-red-400" />
                        </FormItem>
                      )}
                    />
                  ))}
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field: f }) => (
                      <FormItem>
                        <FormLabel className={label}>{intl.formatMessage({ id: "contact.form.messageLabel" })}</FormLabel>
                        <FormControl>
                          <Textarea
                            {...f}
                            rows={6}
                            placeholder={intl.formatMessage({ id: "contact.form.messagePlaceholder" })}
                            className={field}
                          />
                        </FormControl>
                        <FormMessage className="text-sm font-medium text-red-400" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="privacyConsent"
                    render={({ field: f }) => (
                      <FormItem className="flex flex-row items-start gap-3 space-y-0">
                        <FormControl>
                          <Checkbox checked={f.value} onCheckedChange={f.onChange} className="mt-1 h-5 w-5 rounded border-white/30 bg-transparent" />
                        </FormControl>
                        <div>
                          <FormLabel className="text-sm font-normal leading-snug text-gray-300">
                            {intl.formatMessage({ id: "contact.form.privacyPrefix" })}
                            <Link
                              href={privacyHref(locale)}
                              target="_blank"
                              onClick={(e) => e.stopPropagation()}
                              className="text-orange-400 underline underline-offset-2 hover:text-orange-300"
                            >
                              {intl.formatMessage({ id: "contact.form.privacyLinkText" })}
                            </Link>
                            {intl.formatMessage({ id: "contact.form.privacySuffix" })}
                          </FormLabel>
                          <FormMessage className="text-sm font-medium text-red-400" />
                        </div>
                      </FormItem>
                    )}
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-600/25 transition duration-150 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 ${HOVER}:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300`}
                  >
                    {isLoading
                      ? intl.formatMessage({ id: "contact.form.submitting" })
                      : intl.formatMessage({ id: "contact.form.submitButton" })}
                    {!isLoading && <FaArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
