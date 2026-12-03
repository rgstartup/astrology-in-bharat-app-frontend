import "@/styles/layer.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import {
  dmSansFont,
  frauncesFont,
  interFont,
  jetBrainsMonoFont,
  outfitFont,
} from "@/lib/fonts";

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

import { MantineProvider } from "@mantine/core";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={cn(
        "font-sans",
        dmSansFont.variable,
        frauncesFont.variable,
        jetBrainsMonoFont.variable,
        interFont.variable,
        outfitFont.variable,
      )}
      suppressHydrationWarning
    >
      <head />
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
