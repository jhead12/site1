import * as React from "react"
import type { ComponentConfig } from "@measured/puck"
import * as styles from "./blocks.css"

export type PromoBarProps = {
  text: string
  linkText?: string
  href?: string
}

export const PromoBar: ComponentConfig<PromoBarProps> = {
  label: "Promo Bar",
  fields: {
    text: { type: "text", label: "Message" },
    linkText: { type: "text", label: "Link label" },
    href: { type: "text", label: "Link URL" },
  },
  defaultProps: { text: "New: MPC Quickstart Kit", linkText: "Get it free", href: "#quickstart-kit" },
  render: ({ text, linkText, href }) => (
    <div className={styles.promoBar}>
      <span>{text}</span>
      {linkText && href && (
        <a href={href} className={styles.promoLink}>
          {linkText}
        </a>
      )}
    </div>
  ),
}
