import { getTranslations } from "next-intl/server";
import { ArchitecturalButton } from "@/components/ui/Button";

export default async function NotFoundPage() {
  const t = await getTranslations("legal");

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[var(--bg-primary)] px-6 pt-28">
      <div className="text-center max-w-lg space-y-6">
        <span className="font-tech text-6xl sm:text-8xl text-[#B99A55] block">
          {t("notFoundCode")}
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
          {t("notFoundTitle")}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {t("notFoundText")}
        </p>
        <div className="pt-2">
          <ArchitecturalButton href="/" variant="primary">
            {t("backHome")}
          </ArchitecturalButton>
        </div>
      </div>
    </div>
  );
}
