import * as React from "react"
import type { ComponentConfig } from "@measured/puck"
import { Container } from "../ui"
import { linksField } from "./shared"
import * as styles from "./blocks.css"

export type HeroProps = {
  kicker?: string
  heading: string
  subhead?: string
  text?: string
  imageUrl?: string
  imageAlt?: string
  links: { text: string; href: string }[]
}

export const Hero: ComponentConfig<HeroProps> = {
  label: "Hero",
  fields: {
    kicker: { type: "text", label: "Badge (small label above heading)" },
    heading: { type: "text", label: "Heading" },
    subhead: { type: "text", label: "Subheading" },
    text: { type: "textarea", label: "Body text" },
    imageUrl: { type: "text", label: "Image URL" },
    imageAlt: { type: "text", label: "Image alt text" },
    links: linksField,
  },
  defaultProps: {
    kicker: "Jeldon Music",
    heading: "Make beats that actually finish",
    subhead: "Production coaching, sample packs, and mix tools",
    text: "A hands-on approach to production, built around the way producers actually work.",
    links: [{ text: "Get started", href: "/coaching" }],
  },
  render: ({ kicker, heading, subhead, text, imageUrl, imageAlt, links }) => (
    <section className={styles.heroWrap}>
      <Container>
        <div className={styles.heroGrid}>
          <div>
            {kicker && <span className={styles.heroBadge}>{kicker}</span>}
            <h1 className={styles.heroTitle}>{heading}</h1>
            {subhead && <p className={styles.heroSub}>{subhead}</p>}
            {text && <p className={styles.heroText}>{text}</p>}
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
          {imageUrl && (
            <div className={styles.heroFrame}>
              <img src={imageUrl} alt={imageAlt || ""} className={styles.heroFrameImg} />
            </div>
          )}
        </div>
      </Container>
    </section>
  ),
}
