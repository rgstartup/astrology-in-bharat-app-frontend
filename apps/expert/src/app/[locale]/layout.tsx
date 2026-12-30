import "@/styles/layer.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import {
  dmSansFont,
  jetBrainsMonoFont,
  notoDevanagariFont,
  outfitFont,
  poppinsFont,
} from "@/lib/fonts";

import { ToastContainer } from "react-toastify";

import { getMeAction } from "@/actions/auth";
import {
  AuthProvider,
  MantineThemeProvider,
  ReactQueryProvider,
} from "@/providers";
import { RealtimeProvider } from "@/realtime/socket-provider";
import { NotificationProvider } from "@/features/notifications";
import { cn } from "@/lib/cn";

import "@mantine/core/styles.layer.css";
import "@repo/design/styles";
import "react-toastify/dist/ReactToastify.css";
import "@/styles/index.css";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const userResult = await getMeAction();
  const initialUser = userResult.ok ? userResult.data : null;

  return (
    <html
      lang={locale}
      className={cn(
        poppinsFont.variable,
        notoDevanagariFont.variable,
        dmSansFont.variable,
        outfitFont.variable,
        jetBrainsMonoFont.variable,
      )}
      data-mantine-color-scheme="light"
      suppressHydrationWarning
    >
      <head />
      <body>
        <MantineThemeProvider>
          <NextIntlClientProvider>
            <ReactQueryProvider>
              <AuthProvider initialUser={initialUser}>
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
        </MantineThemeProvider>
      </body>
    </html>
  );
}
