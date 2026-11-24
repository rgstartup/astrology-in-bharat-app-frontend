import "@mantine/core/styles.layer.css";
import "@repo/design/styles";
import "@/styles/globals.css";
import "@repo/design/fontawesome.css";
import "@repo/design/swiper/css";
import "@repo/design/swiper/css/navigation";

import { MantineProvider } from "@mantine/core";
import { clientMantineTheme } from "@/lib/mantine-theme";

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";

import { routing } from "@/i18n/routing";
import { AuthInitializer } from "@/components/layout/AuthInitializer";
import { RealtimeProvider } from "@/realtime/socket.provider";

import NotificationProvider from "@/providers/NotificationProvider";
import { SmoothScroll } from "@repo/design/components";
import { Toaster } from "@repo/design/shadcn";
import { ConsultationPrepHost } from "@/features/consultation-prep";
import { ConsultationPrepProvider } from "@/features/consultation-prep/stores/consultationPrepStore";
import { ConsultationRequestStateProvider } from "@/features/consultation-prep/stores/consultation-request-state.store";
import ConsultationTrackerHost from "@/features/consultation-tracker/consultation-tracker-host.component";
import QueryProvider from "@/providers/QueryProvider";
import { getMeAction } from "@/actions/auth";

export const metadata: Metadata = {
  title: "Astrology in Bharat",
  description: "Find the best experts in Bharat",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  /**
   * get user data, and seed the auth store
   */
  const userResult = await getMeAction();
  const initialUser = userResult.ok ? userResult.data : null;

  return (
    <html
      lang={locale}
      data-theme="bharat"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Noto+Sans+Devanagari:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-black font-sans">
        <MantineProvider theme={clientMantineTheme}>
          <NextIntlClientProvider>
            <RealtimeProvider>
                <NotificationProvider>
                  <QueryProvider>
                    <ConsultationPrepProvider>
                      <ConsultationRequestStateProvider>
                        <SmoothScroll>{children}</SmoothScroll>
                        <ConsultationPrepHost />
                        <ConsultationTrackerHost />
                      </ConsultationRequestStateProvider>
                    </ConsultationPrepProvider>
                  </QueryProvider>
                </NotificationProvider>
            </RealtimeProvider>
            <AuthInitializer initialUser={initialUser} />
          </NextIntlClientProvider>
        </MantineProvider>
        <Toaster />
      </body>
    </html>
  );
}
