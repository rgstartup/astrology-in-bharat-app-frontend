import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";

import { ToastContainer } from "react-toastify";

import { AuthProvider, ReactQueryProvider } from "@/providers";
import { RealtimeProvider } from "@/realtime/socket-provider";
import { NotificationProvider } from "@/features/notifications";
import { cn } from "@/lib/cn";
import { expertMantineTheme } from "@/lib/mantine-theme";

import "@mantine/core/styles.layer.css";
import "@repo/design/styles";
import "react-toastify/dist/ReactToastify.css";
import "@/styles/index.css";

import { MantineProvider, mantineHtmlProps } from "@mantine/core";
import { ColorSchemeScriptClient } from "@/components/ColorSchemeScript";

const dmSansFont = DM_Sans({
  variable: "--font-ui",
  weight: ["400", "500", "600", "700"],
});

const frauncesFont = Fraunces({
  variable: "--font-display",
  weight: ["400", "600"],
});

const jetBrainsMonoFont = JetBrains_Mono({
  variable: "--font-mono",
  weight: ["400", "500"],
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      {...mantineHtmlProps}
      className={cn("font-sans", dmSansFont.variable, frauncesFont.variable, jetBrainsMonoFont.variable)}
      suppressHydrationWarning
    >
      <head>
        <ColorSchemeScriptClient />
      </head>
      <body className="font-sans">
        <MantineProvider theme={expertMantineTheme}>
          <NextIntlClientProvider>
            <ReactQueryProvider>
              <AuthProvider>
                <RealtimeProvider>
                  <NotificationProvider>{children}</NotificationProvider>
                  <ToastContainer position="top-right" />
                  <ToastContainer
                    containerId="notification"
                    position="bottom-right"
                  />
                </RealtimeProvider>
              </AuthProvider>
            </ReactQueryProvider>
          </NextIntlClientProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
