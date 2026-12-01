"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { clientAPI } from "@/actions";
import { AdvancedMatchResults } from "@/lib/types";
import { useAuthStore } from "@/store/authStore";
import { Box, Container } from "@mantine/core";
import { MatchingForm, MatchingFormValues } from "./matching-form.component";
import { MatchingResults } from "./matching-results.component";
import classes from "./kundali-matching.module.css";

interface KundliReportEnvelope {
  data?: AdvancedMatchResults;
}

export function KundaliMatchingRoot() {
  const { isAuthenticated } = useAuthStore();
  const t = useTranslations("Matching");

  const [loading, setLoading] = useState(false);
  const [matchingResult, setMatchingResult] =
    useState<AdvancedMatchResults | null>(null);
  const [matchedNames, setMatchedNames] = useState({ boy: "", girl: "" });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const handleMatch = async (values: MatchingFormValues) => {
    setSubmitError(null);
    setLoading(true);

    try {
      const payload = {
        boy_dob: `${values.boy.date}T${values.boy.time}:00+05:30`,
        boy_lat: values.boy.lat,
        boy_lon: values.boy.lon,
        boy_tz: "5.5",
        boy_name: values.boy.name,
        boy_place: values.boy.locationName,
        girl_dob: `${values.girl.date}T${values.girl.time}:00+05:30`,
        girl_lat: values.girl.lat,
        girl_lon: values.girl.lon,
        girl_tz: "5.5",
        girl_name: values.girl.name,
        girl_place: values.girl.locationName,
      };

      const result = await clientAPI.post<
        KundliReportEnvelope | AdvancedMatchResults
      >("/astrology/kundli-reports", payload);

      if (!result.ok) {
        const errMsg = result.error?.message || t("form.errorFailed");
        setSubmitError(
          typeof errMsg === "string" ? errMsg : JSON.stringify(errMsg),
        );
        return;
      }

      const rawData = result.data;
      const finalData =
        rawData && typeof rawData === "object" && "data" in rawData && rawData.data
          ? rawData.data
          : (rawData as AdvancedMatchResults | undefined);

      if (finalData) {
        setMatchingResult(finalData);
        setMatchedNames({
          boy: values.boy.name.trim(),
          girl: values.girl.name.trim(),
        });
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 300);
      } else {
        setSubmitError(t("form.errorIncomplete"));
      }
    } catch {
      setSubmitError(t("form.errorFailed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className={classes.pageRoot}>
      <Box component="main" className={classes.workspaceBand}>
        <Container size={1360} px={{ base: "md", md: "xl" }}>
          <MatchingForm
            loading={loading}
            submitError={submitError}
            onSubmit={handleMatch}
          />

          {matchingResult && (
            <MatchingResults
              resultsRef={resultsRef}
              matchingResult={matchingResult}
              boyName={matchedNames.boy}
              girlName={matchedNames.girl}
              isAuthenticated={isAuthenticated}
            />
          )}
        </Container>
      </Box>
    </Box>
  );
}
