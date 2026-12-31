import Link from "next/link";
import { Box, Button } from "@mantine/core";
import classes from "../shared/settings-section.module.css";

/**
 * Server-rendered Security & Privacy settings view.
 */
export function SecurityPrivacySection() {
  return (
    <Box className={classes.panelCard}>
      <Box className={classes.prefRow}>
        <Box className={classes.prefText}>
          <p className={classes.prefTitle}>Password</p>
          <p className={classes.prefDesc}>
            Update your account password using a verified reset link.
          </p>
        </Box>
        <Button
          component={Link}
          href="/forgot-password"
          variant="default"
          size="xs"
          radius="md"
        >
          Reset password
        </Button>
      </Box>

      <Box className={classes.prefRow}>
        <Box className={classes.prefText}>
          <p className={classes.prefTitle}>Active sessions</p>
          <p className={classes.prefDesc}>
            You are currently signed in on this browser session.
          </p>
        </Box>
      </Box>
    </Box>
  );
}
