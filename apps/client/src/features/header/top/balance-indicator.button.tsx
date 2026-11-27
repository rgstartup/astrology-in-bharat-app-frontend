"use client";

import React, { useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  Wallet,
  ArrowRight,
  PlusCircle,
  History,
  LogIn,
} from "@repo/design/lucide";
import { useAuth } from "@/store/authStore";
import { formatCompactNumber } from "@repo/ui";
import { PATHS } from "@repo/routes";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useScrollClose } from "@/hooks/use-scroll-close";
import { Button, Box } from "@mantine/core";
import styles from "./balance-indicator.module.css";

const BalanceIndicator = () => {
  const { balance: currentBalance, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [showWalletDropDown, setShowWalletDropDown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeDropdown = () => setShowWalletDropDown(false);

  const handleNavigate = (path: string) => {
    closeDropdown();
    router.push(path);
  };

  const displayBalance = isAuthenticated
    ? formatCompactNumber(currentBalance ?? 0)
    : "0";

  return (
    <div className={styles.wrapper} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setShowWalletDropDown((prev) => !prev)}
        aria-label="User Wallet Balance"
        aria-expanded={showWalletDropDown}
      >
        <Box component="div" className={styles.walletIcon}>
          <Wallet className="size-3" />
        </Box>
        <span className={styles.balanceText}>₹{displayBalance}</span>
      </button>

      {/* Wallet Popup (Compact) */}
      {showWalletDropDown && (
        <Box component="div" className={styles.popup}>
          {isAuthenticated ? (
            <>
              {/* Header Balance Banner */}
              <Box component="div" className={styles.banner}>
                <Box component="div" className={styles.bannerLeft}>
                  <span className={styles.bannerLabel}>Available Balance</span>
                  <span className={styles.bannerValue}>
                    ₹{currentBalance?.toLocaleString() ?? 0}
                  </span>
                </Box>
                <Box component="div" className={styles.bannerWallet}>
                  <Wallet className="size-3.5" />
                </Box>
              </Box>

              {/* Quick Actions */}
              <Box component="div" className={styles.actions}>
                <Button
                  component="button"
                  type="button"
                  variant="filled"
                  color="orange"
                  size="xs"
                  className={styles.rechargeBtn}
                  onClick={() => handleNavigate(`${PATHS.PROFILE}?tab=wallet`)}
                  leftSection={<PlusCircle className="size-3.5" />}
                >
                  Recharge Wallet
                </Button>

                <Button
                  component="button"
                  type="button"
                  variant="subtle"
                  size="xs"
                  className={styles.historyBtn}
                  onClick={() => handleNavigate(`${PATHS.PROFILE}?tab=wallet`)}
                  leftSection={<History className="size-3" />}
                  rightSection={<ArrowRight className="size-3" />}
                >
                  Transaction History
                </Button>
              </Box>
            </>
          ) : (
            <Box component="div" className={styles.unauth}>
              <Box component="div" className={styles.unauthIcon}>
                <Wallet className="size-4" />
              </Box>
              <p className={styles.unauthBalance}>Wallet Balance: ₹0</p>
              <p className={styles.unauthHint}>
                Sign in to recharge and manage your balance
              </p>
              <Button
                component="button"
                type="button"
                variant="filled"
                color="orange"
                size="xs"
                className={styles.signInBtn}
                onClick={() =>
                  handleNavigate(
                    withCallbackUrl(PATHS.LOGIN, `${PATHS.PROFILE}?tab=wallet`),
                  )
                }
                leftSection={<LogIn className="size-3" />}
              >
                Sign In to Recharge
              </Button>
            </Box>
          )}
        </Box>
      )}
    </div>
  );
};

export default BalanceIndicator;
