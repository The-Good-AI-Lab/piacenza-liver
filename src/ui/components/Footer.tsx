import { Box, Group, Text } from "@mantine/core"
import { useTranslation } from "react-i18next"
import { AppConfig } from "../../config/AppConfig"
import { FeedbackSection } from "./FeedbackSection"
import { QrButton } from "./QrButton"
import "./Footer.css"

export function Footer() {
  const { t } = useTranslation("common")
  const { creator } = AppConfig

  return (
    <footer className="site-footer">
      <Box className="footer-content">
        <Text className="footer-credit">
          {t("footer.compiledBy")}{" "}
          <span className="footer-name">{creator.name}</span>
        </Text>
        <Group justify="center">
          <QrButton
            label="LinkedIn"
            value={creator.linkedin}
            owner={creator.name}
          />
          <QrButton
            label="GitHub"
            value={creator.github}
            owner={creator.name}
          />
        </Group>
        <FeedbackSection variant="footer" />
      </Box>
    </footer>
  )
}
