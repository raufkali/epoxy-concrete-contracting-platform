"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageSquare, Phone, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalButton } from "@/components/ui/Button";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/validations/schemas";
import type { Locale, ServiceItem, SiteSettings } from "@/lib/data/types";

interface ContactSectionProps {
  settings: SiteSettings;
  services: ServiceItem[];
  variant?: "home" | "page";
}

export function ContactSection({
  settings,
  services,
  variant = "home",
}: ContactSectionProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("contact");
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      locale,
    },
  });

  const whatsappNumber =
    settings.whatsapp.replace(/[^0-9]/g, "") || "966538826426";
  const whatsappHref = `https://wa.me/${whatsappNumber}`;
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string>(whatsappHref);

  const onSubmit = async (data: ContactInquiryInput) => {
    setSubmitState("submitting");
    const lines = [
      locale === "ar" ? "طلب مشروع جديد:" : "New Project Inquiry:",
      `${t("form.fullName")}: ${data.fullName}`,
      `${t("form.email")}: ${data.email}`,
      `${t("form.phone")}: ${data.phone}`,
      `${t("form.service")}: ${data.service}`,
      `${t("form.location")}: ${data.location}`,
      `${t("form.estimatedSize")}: ${data.estimatedSize}`,
      `${t("form.description")}: ${data.description}`,
    ];
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    setLastWhatsappUrl(waUrl);

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
    } catch {
      // Proceed to WhatsApp redirect even if Firestore is offline
    }

    setSubmitState("success");
    reset({ locale });
    window.location.href = waUrl;
  };

  return (
    <section
      id="contact"
      className="relative bg-[#141414] text-[#F8F6F1] py-section-lg overflow-hidden"
    >
      {/* Architectural gold accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B99A55]/50 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left: Heading & Studio Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-4 mb-5">
                {variant === "home" && (
                  <span className="font-tech text-xs tracking-[0.22em] text-[#B99A55]">
                    {t("sectionNumber")}
                  </span>
                )}
                <span className="h-px w-8 bg-[#B99A55]/60" />
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#B99A55]">
                  {t("label")}
                </span>
              </div>
              <h2 className="font-editorial display-section text-[#F8F6F1]">
                {t("heading")}
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#C9C5BC]">
                {t("subheading")}
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10 text-sm">
              <div className="flex items-start gap-4">
                <Phone className="h-4 w-4 text-[#B99A55] mt-1 shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8E8B84] mb-1">
                    {t("phone")}
                  </span>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="font-tech hover:text-[#B99A55] transition-colors"
                    dir="ltr"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-4 w-4 text-[#B99A55] mt-1 shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8E8B84] mb-1">
                    {t("email")}
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-[#B99A55] transition-colors"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-4 w-4 text-[#B99A55] mt-1 shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8E8B84] mb-1">
                    {t("office")}
                  </span>
                  <p className="text-[#F8F6F1]/85">{settings.address[locale]}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-[#B99A55]/50 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#D8C49A] hover:bg-[#B99A55] hover:text-[#141414] transition-all duration-300"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{t("whatsapp")}</span>
              </a>
            </div>
          </div>

          {/* Right: Minimal Architectural Inquiry Form */}
          <div className="lg:col-span-7 bg-[#1C1C1C] border border-white/10 p-7 sm:p-10 lg:p-12">
            {submitState === "success" ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-[#B99A55] mx-auto" />
                <h3 className="font-editorial text-3xl text-[#F8F6F1]">
                  {t("form.successTitle")}
                </h3>
                <p className="text-sm text-[#C9C5BC] max-w-md mx-auto leading-relaxed">
                  {t("form.successMessage")}
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#B99A55] text-[#141414] px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{t("whatsapp")}</span>
                  </a>
                  <ArchitecturalButton
                    onClick={() => setSubmitState("idle")}
                    variant="outline"
                    className="text-[#F8F6F1]"
                  >
                    {locale === "ar" ? "إرسال طلب آخر" : "Send Another Inquiry"}
                  </ArchitecturalButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.fullName")} *
                    </label>
                    <input
                      {...register("fullName")}
                      placeholder={t("form.fullNamePlaceholder")}
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.email")} *
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder={t("form.emailPlaceholder")}
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.phone")} *
                    </label>
                    <input
                      {...register("phone")}
                      dir="ltr"
                      placeholder={t("form.phonePlaceholder")}
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.service")} *
                    </label>
                    <select
                      {...register("service")}
                      defaultValue=""
                      className="w-full bg-[#1C1C1C] border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] focus:outline-none transition-colors"
                    >
                      <option value="" disabled>
                        {t("form.servicePlaceholder")}
                      </option>
                      {services.map((svc) => (
                        <option key={svc.id} value={svc.slug}>
                          {svc.title[locale]}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.service.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.location")} *
                    </label>
                    <input
                      {...register("location")}
                      placeholder={t("form.locationPlaceholder")}
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors"
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.location.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                      {t("form.estimatedSize")} *
                    </label>
                    <input
                      {...register("estimatedSize")}
                      placeholder={t("form.estimatedSizePlaceholder")}
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors"
                    />
                    {errors.estimatedSize && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.estimatedSize.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] mb-2">
                    {t("form.description")} *
                  </label>
                  <textarea
                    rows={4}
                    {...register("description")}
                    placeholder={t("form.descriptionPlaceholder")}
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#B99A55] py-2.5 text-sm text-[#F8F6F1] placeholder:text-[#777570] focus:outline-none transition-colors resize-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                {submitState === "error" && (
                  <p className="text-xs text-rose-400">{t("form.errorMessage")}</p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState === "submitting"}
                    className="inline-flex items-center justify-center gap-3 bg-[#B99A55] text-[#141414] hover:bg-[#96763D] hover:text-[#F8F6F1] px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 disabled:opacity-60"
                  >
                    {submitState === "submitting" && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>
                      {submitState === "submitting"
                        ? t("form.submitting")
                        : t("form.submit")}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
