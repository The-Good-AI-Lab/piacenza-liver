import { Box, Divider, Text } from "@mantine/core"
import { useTranslation } from "react-i18next"
import { AppConfig } from "../../config/AppConfig"
import { QrButton } from "./QrButton"
import { WebsiteCitation } from "./WebsiteCitation"

interface ContactDetailsProps {
  mailtoUrl: string
}

export function ContactDetails({ mailtoUrl }: ContactDetailsProps) {
  const { t } = useTranslation("common")

  return (
    <Box className="app-modal-card app-modal-stack">
      <Box className="app-modal-panel contacts-summary-panel">
        <Box className="contacts-intro-copy">
          <Text className="app-modal-kicker contacts-section-title">
            {t("contactsModal.creditsTitle")}
          </Text>
          <Text className="app-modal-copy contacts-summary-copy">
            {t("contactsModal.summary")}
          </Text>
        </Box>

        <Box className="app-modal-actions contacts-action-group">
          <QrButton
            value={mailtoUrl}
            className="app-modal-action app-modal-action-primary"
            label={t("contactsModal.emailCta")}
          />
          <QrButton
            value={AppConfig.repositoryUrl}
            className="app-modal-action"
            label="GitHub"
          />
        </Box>
      </Box>

      <Box className="app-modal-grid-2 contacts-people-grid">
        <Box className="app-modal-panel contacts-person-card">
          <Text className="app-modal-kicker contact-person-role">
            {t("contactsModal.maintainerRole")}
          </Text>
          <Text className="app-modal-item-title contact-person-name">
            {AppConfig.creator.name}
          </Text>
          <Box className="app-modal-actions contact-chip-row">
            <QrButton
              value={AppConfig.creator.linkedin}
              className="app-modal-pill"
              label="LinkedIn"
              owner={AppConfig.creator.name}
            />
            <QrButton
              value={AppConfig.creator.github}
              className="app-modal-pill"
              label="GitHub"
              owner={AppConfig.creator.name}
            />
          </Box>
        </Box>

        <Box className="app-modal-panel contacts-person-card">
          <Text className="app-modal-kicker contact-person-role">
            {t("contactsModal.artistRole")}
          </Text>
          <Text className="app-modal-item-title contact-person-name">
            {AppConfig.tampieri.name}
          </Text>
          <Box className="app-modal-actions contact-chip-row contact-chip-row-inline">
            <QrButton
              value={AppConfig.tampieri.linkedin}
              className="app-modal-pill"
              label="LinkedIn"
              owner={AppConfig.tampieri.name}
            />
            <QrButton
              value={AppConfig.tampieri.artstation}
              className="app-modal-pill"
              label="ArtStation"
              owner={AppConfig.tampieri.name}
            />
            <QrButton
              value={AppConfig.tampieri.instagram}
              className="app-modal-pill"
              label="Instagram"
              owner={AppConfig.tampieri.name}
            />
          </Box>
        </Box>
      </Box>

      <Divider className="contacts-site-citation-divider" />

      <WebsiteCitation variant="compact" />
    </Box>
  )
}
