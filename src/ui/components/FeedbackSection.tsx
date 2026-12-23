import { Stack, Text } from "@mantine/core"
import { useMemo } from "react"
import { useTranslation } from "react-i18next"
import { AppConfig } from "../../config/AppConfig"
import { QrButton } from "./QrButton"

interface FeedbackSectionProps {
  variant?: "modal" | "footer"
}

export function FeedbackSection({ variant = "footer" }: FeedbackSectionProps) {
  const { t } = useTranslation("common")

  const mailtoUrl = useMemo(() => {
    const subject = t("footer.mailtoSubject")
    const body = t("footer.mailtoBody")
    return `mailto:${AppConfig.feedbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [t])

  return (
    <Stack
      gap="xs"
      align="center"
      className={variant === "footer" ? "footer-feedback" : undefined}
    >
      <Text size="sm" ta="center">
        {t("footer.incorrectInfo")}
      </Text>
      <QrButton value={mailtoUrl} label={t("footer.writeMe")} />
      <QrButton value={AppConfig.repositoryUrl} label="GitHub" />
    </Stack>
  )
}
