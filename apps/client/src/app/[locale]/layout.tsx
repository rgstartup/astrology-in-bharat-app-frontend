import "@/styles/layer.css";
import "@mantine/core/styles.layer.css";
import "@repo/design/mantine/charts.css";
import "@repo/design/mantine/notifications.css";
import "@repo/design/styles";
import "@/styles/globals.css";

import { Notifications } from "@repo/design/mantine";
import { MantineThemeProvider } from "@/providers/MantineThemeProvider";

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";

import { routing } from "@/i18n/routing";
import { AuthInitializer } from "@/components/layout/AuthInitializer";
import { RealtimeProvider } from "@/realtime/socket.provider";

import NotificationProvider from "@/providers/NotificationProvider";
import { ConsultationPrepHost } from "@/features/consultation-prep";
import { ConsultationPrepProvider } from "@/features/consultation-prep/stores/consultationPrepStore";
import { ConsultationRequestStateProvider } from "@/features/consultation-prep/stores/consultation-request-state.store";
import ConsultationTrackerHost from "@/features/consultation-tracker/consultation-tracker-host.component";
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
      data-mantine-color-scheme="light"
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
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <MantineThemeProvider>
          <Notifications position="bottom-right" />
          <NextIntlClientProvider>
            <RealtimeProvider>
              <NotificationProvider>
                <ConsultationPrepProvider>
                  <ConsultationRequestStateProvider>
                    {children}
                    <ConsultationPrepHost />
                    <ConsultationTrackerHost />
                  </ConsultationRequestStateProvider>
                </ConsultationPrepProvider>
              </NotificationProvider>
            </RealtimeProvider>
            <AuthInitializer initialUser={initialUser} />
          </NextIntlClientProvider>
        </MantineThemeProvider>
      </body>
    </html>
  );
}
