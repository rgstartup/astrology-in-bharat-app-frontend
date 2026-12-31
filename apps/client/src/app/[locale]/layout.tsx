import "@/styles/layer.css";
import "@mantine/core/styles.layer.css";
import "@repo/design/mantine/charts.css";
import "@repo/design/mantine/notifications.css";
import "@repo/design/styles";
import "@/styles/scrollbar.css";
import "@/styles/globals.css";

import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import { Notifications } from "@repo/design/mantine";
import { cx } from "@repo/design/cn";
import { MantineThemeProvider } from "@/providers/MantineThemeProvider";
import {
  dmSansFont,
  jetBrainsMonoFont,
  notoDevanagariFont,
  outfitFont,
  poppinsFont,
} from "@/lib/fonts";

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
import Script from "next/script";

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
      className={cx(
        poppinsFont.variable,
        notoDevanagariFont.variable,
        dmSansFont.variable,
        outfitFont.variable,
        jetBrainsMonoFont.variable,
      )}
      {...mantineHtmlProps}
      data-scroll-behavior="smooth"
    >
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
        <Script
          src="https://kit.fontawesome.com/b5a575a6fb.js"
          crossOrigin="anonymous"
          defer
        ></Script>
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
