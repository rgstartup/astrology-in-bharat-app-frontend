import { PATHS } from "@repo/routes";
import {
  Compass,
  Wallet,
  MessageSquare,
  FileText,
  User,
  Settings,
  Bell,
  type LucideIcon,
} from "@repo/design/lucide";

export interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

export const MY_ACCOUNT_NAV: NavItem[] = [
  {
    name: "My Account",
    href: PATHS.DASHBOARD.ROOT,
    icon: Compass,
  },
  {
    name: "Wallet & Credits",
    href: PATHS.DASHBOARD.WALLET,
    icon: Wallet,
  },
  {
    name: "Consultation History",
    href: PATHS.DASHBOARD.CONSULTATIONS,
    icon: MessageSquare,
  },
  {
    name: "Saved Reports",
    href: PATHS.DASHBOARD.REPORTS,
    icon: FileText,
  },
];

export const ACCOUNT_NAV_ITEMS: NavItem[] = [
  {
    name: "Vedic Profile",
    href: PATHS.DASHBOARD.PROFILE,
    icon: User,
  },
  {
    name: "Preferences & Settings",
    href: PATHS.DASHBOARD.SETTINGS,
    icon: Settings,
  },
  {
    name: "Notifications",
    href: PATHS.DASHBOARD.NOTIFICATIONS,
    icon: Bell,
  },
];
