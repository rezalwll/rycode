import type { ReactNode } from "react";
import { Breadcrumbs, PageBackLink } from "@/components/PageNavigation";
import { localizedHref, type Locale } from "@/lib/i18n";

function serviceIndex(locale: Locale) {
  return {
    name: locale === "fa" ? "همه خدمات" : "All services",
    path: localizedHref("/services", locale),
  };
}

export function ServiceHeroCopy({
  title,
  lead,
  description,
  children,
  id,
  locale = "fa",
  showBackLink = true,
}: {
  title: ReactNode;
  lead?: ReactNode;
  description: ReactNode;
  children: ReactNode;
  id?: string;
  locale?: Locale;
  showBackLink?: boolean;
}) {
  return (
    <div data-service-heading>
      {showBackLink && <PageBackLink {...serviceIndex(locale)} />}
      <h1 id={id} data-service-title>{title}</h1>
      <div data-service-description>
        {lead && <p data-service-lead>{lead}</p>}
        <p>{description}</p>
      </div>
      <div data-service-actions>{children}</div>
    </div>
  );
}

export function ServiceBreadcrumbs({
  locale = "fa",
  parent,
  title,
}: {
  locale?: Locale;
  parent: { name: string; path: string };
  title: string;
}) {
  return (
    <Breadcrumbs
      className="service-breadcrumbs"
      locale={locale}
      current={title}
      items={[
        serviceIndex(locale),
        { ...parent, path: localizedHref(parent.path, locale) },
      ]}
    />
  );
}
