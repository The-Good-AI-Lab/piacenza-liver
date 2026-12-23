import { Modal, Stack, Text } from "@mantine/core"
import { IconQrcode } from "@tabler/icons-react"
import { QRCodeSVG } from "qrcode.react"
import { type ReactNode, useState } from "react"
import { useTranslation } from "react-i18next"
import "./QrButton.css"

interface QrButtonProps {
  value: string
  label: string
  className?: string
  owner?: string
  children?: ReactNode
}

export function QrButton({
  value,
  label,
  className = "",
  owner,
  children,
}: QrButtonProps) {
  const [opened, setOpened] = useState(false)
  const { t } = useTranslation("common")
  const title = owner ? `${owner} · ${label}` : label
  return (
    <>
      <button
        type="button"
        className={`qr-trigger ${className}`}
        aria-haspopup="dialog"
        aria-label={t("qr.show", { title })}
        onClick={(event) => {
          event.stopPropagation()
          setOpened(true)
        }}
      >
        {children ?? (
          <>
            <IconQrcode size={21} aria-hidden="true" />
            {label}
          </>
        )}
      </button>
      {opened && (
        <Modal
          opened
          centered
          size="sm"
          zIndex={100010}
          onClose={() => setOpened(false)}
          title={title}
          closeButtonProps={{ "aria-label": t("qr.close"), size: "lg" }}
          classNames={{
            content: "qr-card",
            header: "qr-header",
            title: "qr-title",
            close: "qr-close",
          }}
        >
          <Stack align="center" gap="md">
            <QRCodeSVG
              value={value}
              level="M"
              marginSize={4}
              size={320}
              className="qr-symbol"
              title={title}
            />
            <Text ta="center">{t("qr.scan")}</Text>
          </Stack>
        </Modal>
      )}
    </>
  )
}
