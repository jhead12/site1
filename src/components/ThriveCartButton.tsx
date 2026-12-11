import * as React from "react"
import { Button } from "./ui"

interface ThriveCartButtonProps {
  label: string
  productSlug: string
  productIdEnvVar?: string
  className?: string
}

/**
 * Opens ThriveCart's v2 popup (modal) checkout so the buyer stays on this
 * domain. The markup mirrors ThriveCart's own "embeddable button" snippet:
 * a wrapper carrying the data-thrivecart-* attributes and the
 * tc-v2-embeddable-trigger class, which the v2 embed script (loaded in
 * head.js) binds a click handler to. Account name comes from
 * GATSBY_THRIVECART_ACCOUNT, defaulting to "nomoneyblanks". productSlug is
 * ThriveCart's numeric product ID (productIdEnvVar can override it).
 */
export default function ThriveCartButton({
  label,
  productSlug,
  productIdEnvVar,
  className,
}: ThriveCartButtonProps) {
  const account = process.env.GATSBY_THRIVECART_ACCOUNT || "nomoneyblanks"
  const productId = (productIdEnvVar ? process.env[productIdEnvVar] : undefined) || productSlug

  return (
    <div
      className="builder-v2-widget tc-v2-widget-embeddable_button tc-v2-embeddable-trigger"
      data-widget-name="embeddable_button"
      data-widget-id="thrivecart-embed_trigger"
      data-widget-layout="embeddable_button"
      data-thrivecart-account={account}
      data-thrivecart-tpl="v2"
      data-thrivecart-product={productId}
      data-thrivecart-modal="on"
    >
      <Button
        href="#"
        onClick={(e: React.MouseEvent) => e.preventDefault()}
        variant="primary"
        className={`tc-v2-embeddable-trigger-el ${className || ""}`.trim()}
      >
        {label}
      </Button>
    </div>
  )
}
