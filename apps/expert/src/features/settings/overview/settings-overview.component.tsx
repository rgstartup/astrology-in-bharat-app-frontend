import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Progress,
  RingProgress,
  Text,
} from "@mantine/core";
import {
  Award,
  Bell,
  Briefcase,
  ChevronRight,
  HelpCircle,
  Image as ImageIcon,
  Settings,
  Shield,
  User,
  Wallet,
} from "@repo/design/lucide";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import type { OnboardingStatus } from "@/features/onboarding/types";
import {
  buildSettingsOverviewSummary,
  type SettingsStatusMeta,
  type SettingsStatusVariant,
} from "./settings-overview.utils";
import classes from "./settings-overview.module.css";

interface SettingsNavItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: typeof User;
  status?: SettingsStatusMeta;
}

const STATUS_BADGE_COLOR: Record<SettingsStatusVariant, string> = {
  complete: "emerald",
  incomplete: "orange",
  required: "orange",
  optional: "stone",
  pending_verification: "amber",
};

export interface SettingsOverviewProps {
  initialStatus: OnboardingStatus | null;
  initialAccount: ExpertAccount | null;
}

function SettingsNavCard({ item }: { item: SettingsNavItem }) {
  const Icon = item.icon;

  return (
    <Link href={item.href} className={classes.navCard}>
      <Box className={classes.navCardTop}>
        <Box className={classes.cardIconTile} aria-hidden>
          <Icon size={18} strokeWidth={1.85} />
        </Box>
        <Box className={classes.cardText}>
          <Text className={classes.cardTitle}>{item.title}</Text>
          <Text className={classes.cardDescription}>{item.description}</Text>
        </Box>
        <ChevronRight
          size={18}
          strokeWidth={1.85}
          className={classes.cardArrow}
          aria-hidden
        />
      </Box>

      {item.status && (
        <Box className={classes.cardFooter}>
          <Badge
            size="sm"
            radius="xl"
            variant="light"
            color={STATUS_BADGE_COLOR[item.status.variant]}
          >
            {item.status.label}
          </Badge>
        </Box>
      )}
    </Link>
  );
}

/**
 * Expert Settings Overview hub (Server Component). Displays real onboarding
 * completion progress and routes each configuration domain to its own page.
 */
export function SettingsOverview({
  initialStatus,
  initialAccount,
}: SettingsOverviewProps) {
  const summary = buildSettingsOverviewSummary(initialStatus, initialAccount);
  const allRequiredDone = summary.remainingRequiredCount === 0;

  const professionalItems: SettingsNavItem[] = [
    {
      id: "about-me",
      title: "About Me",
      description:
        "Personal details, professional introduction, languages and experience.",
      href: "/dashboard/settings/about-me",
      icon: User,
      status: summary.statuses.aboutExpert,
    },
    {
      id: "expertise-pricing",
      title: "Expertise & Pricing",
      description:
        "Specializations, consultation services and pricing configuration.",
      href: "/dashboard/settings/expertise-pricing",
      icon: Briefcase,
      status: summary.statuses.expertisePricing,
    },
    {
      id: "portfolio-media",
      title: "Portfolio & Media",
      description:
        "Manage profile photographs, videos and professional portfolio.",
      href: "/dashboard/settings/portfolio-media",
      icon: ImageIcon,
      status: summary.statuses.portfolioMedia,
    },
    {
      id: "payout-bank",
      title: "Payout & Bank Info",
      description: "Manage bank account information and payout configuration.",
      href: "/dashboard/settings/payout-bank",
      icon: Wallet,
      status: summary.statuses.payoutBank,
    },
    {
      id: "certificates",
      title: "Certificates",
      description:
        "Manage professional credentials, certificates and supporting documents.",
      href: "/dashboard/settings/certificates",
      icon: Award,
      status: summary.statuses.certificates,
    },
  ];

  const preferenceItems: SettingsNavItem[] = [
    {
      id: "notifications",
      title: "Notifications",
      description: "Manage email, SMS and push notification preferences.",
      href: "/dashboard/settings/notifications",
      icon: Bell,
    },
    {
      id: "security",
      title: "Security & Privacy",
      description: "Manage password, active sessions and account security.",
      href: "/dashboard/settings/security",
      icon: Shield,
    },
  ];

  const remainingText = allRequiredDone
    ? "All required steps completed"
    : `${summary.remainingRequiredCount} required ${
        summary.remainingRequiredCount === 1 ? "step" : "steps"
      } remaining`;

  return (
    <Box className={classes.page}>
      <Box className={classes.header}>
        <Box className={classes.headerIcon} aria-hidden>
          <Settings size={20} strokeWidth={1.85} />
        </Box>
        <Box className={classes.headerText}>
          <h1 className={classes.pageTitle}>Settings Overview</h1>
          <p className={classes.pageSubtitle}>
            Manage your professional profile, consultation services and account
            preferences.
          </p>
        </Box>
      </Box>

      <Box
        className={classes.completionCard}
        role="region"
        aria-label="Profile completion"
      >
        <Box className={classes.completionRingWrap}>
          <RingProgress
            size={80}
            thickness={7}
            roundCaps
            sections={[
              {
                value: summary.completionPercent,
                color: allRequiredDone ? "emerald" : "orange",
              },
            ]}
            label={
              <Text ta="center" className={classes.completionRingValue}>
                {summary.completionPercent}%
              </Text>
            }
          />
        </Box>

        <Box className={classes.completionBody}>
          <Box className={classes.completionTopRow}>
            <h2 className={classes.completionTitle}>Complete Your Profile</h2>
            <span className={classes.completionMeta}>
              {summary.completedRequiredCount} of {summary.totalRequiredCount}{" "}
              required steps completed
            </span>
          </Box>
          <p className={classes.completionDesc}>
            Completing the required steps will make you available for
            consultations.
          </p>
          <Box className={classes.completionBarRow}>
            <Progress
              value={summary.completionPercent}
              color={allRequiredDone ? "emerald" : "orange"}
              size="sm"
              radius="xl"
              className={classes.completionProgress}
              aria-label="Required profile steps completion"
            />
            <span className={classes.completionRemaining}>{remainingText}</span>
          </Box>
        </Box>
      </Box>

      <Box component="section" className={classes.section}>
        <h2 className={classes.sectionTitle}>Professional Profile</h2>
        <Box className={classes.grid}>
          {professionalItems.map((item) => (
            <SettingsNavCard key={item.id} item={item} />
          ))}
        </Box>
      </Box>

      <Box component="section" className={classes.section}>
        <h2 className={classes.sectionTitle}>Account Preferences</h2>
        <Box className={classes.grid}>
          {preferenceItems.map((item) => (
            <SettingsNavCard key={item.id} item={item} />
          ))}
        </Box>
      </Box>

      <Box className={classes.supportCard}>
        <Box className={classes.supportText}>
          <HelpCircle
            size={20}
            strokeWidth={1.85}
            className={classes.supportIcon}
            aria-hidden
          />
          <Box style={{ minWidth: 0 }}>
            <h3 className={classes.supportTitle}>Need Help?</h3>
            <p className={classes.supportDesc}>
              Visit our Help Center for guidance or contact support.
            </p>
          </Box>
        </Box>
        <Button
          component="a"
          href="mailto:support@astrologyinbharat.com"
          variant="default"
          size="xs"
          radius="md"
        >
          Open Help Center
        </Button>
      </Box>
    </Box>
  );
}
