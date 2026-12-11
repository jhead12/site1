import * as React from "react"
import type { ComponentConfig } from "@measured/puck"
import { Container } from "../ui"
import { linksField, type LinkItem } from "./shared"
import * as styles from "./blocks.css"

export type FeatureRowProps = {
  kicker?: string
  heading: string
  text?: string
  imageUrl?: string
  imageAlt?: string
  emoji?: string
  imageSide: "left" | "right"
  links: LinkItem[]
}

export const FeatureRow: ComponentConfig<FeatureRowProps> = {
  label: "Feature Row (text + image)",
  fields: {
    kicker: { type: "text", label: "Kicker" },
    heading: { type: "text", label: "Heading" },
    text: { type: "textarea", label: "Body text" },
    imageUrl: { type: "text", label: "Image URL (optional)" },
    imageAlt: { type: "text", label: "Image alt text" },
    emoji: { type: "text", label: "Emoji (used when no image)" },
    imageSide: {
      type: "radio",
      label: "Image side",
      options: [
        { label: "Right", value: "right" },
        { label: "Left", value: "left" },
      ],
    },
    links: linksField,
  },
  defaultProps: { heading: "Feature heading", imageSide: "right", links: [], emoji: "🎛️" },
  render: ({ kicker, heading, text, imageUrl, imageAlt, emoji, imageSide, links }) => (
    <section className={styles.rowSection}>
      <Container>
        <div className={imageSide === "left" ? `${styles.rowGrid} ${styles.rowGridReverse}` : styles.rowGrid}>
          <div>
            {kicker && <div className={styles.rowKicker}>{kicker}</div>}
            <h2 className={styles.rowTitle}>{heading}</h2>
            {text && <p className={styles.rowText}>{text}</p>}
            {links.length > 0 && (
              <div className={styles.heroActions}>
                {links.map((l, i) => (
                  <a key={`${l.href}-${i}`} href={l.href} className={i === 0 ? styles.btnPrimary : styles.btnGhost}>
                    {l.text}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className={styles.rowMedia}>
            {imageUrl ? (
              <img src={imageUrl} alt={imageAlt || ""} className={styles.rowMediaImg} loading="lazy" />
            ) : (
              <div className={styles.rowMediaPlaceholder} aria-hidden="true">
                {emoji}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  ),
}
