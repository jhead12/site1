import * as React from "react"
import { Button } from "./ui"

interface ThriveCartButtonProps {
  label: string
  productSlug: string
  productIdEnvVar?: string
  className?: string
}

// TEMPORARY: the ThriveCart popup embed is not working on the shop page, so
// buttons link straight to each product's hosted checkout page instead.
// URLs come from ThriveCart's /api/external/products. Keyed by ThriveCart
// product ID (the Contentful thrivecartProductId value).
const CHECKOUT_URLS: Record<string, string> = {
  "19": "https://winning.jeldonmusic.com/mpc-quickstart-kit/",
  "20": "https://winning.jeldonmusic.com/mpc-wonder-kit/",
}
const FALLBACK_URL = "https://winning.jeldonmusic.com/"

export default function ThriveCartButton({
  label,
  productSlug,
  productIdEnvVar,
  className,
}: ThriveCartButtonProps) {
  const productId = (productIdEnvVar ? process.env[productIdEnvVar] : undefined) || productSlug
  const href = CHECKOUT_URLS[String(productId)] || FALLBACK_URL

  return (
    <Button href={href} variant="primary" className={className}>
      {label}
    </Button>
  )
}
