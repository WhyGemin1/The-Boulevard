// Pure review function. No network, mutation or merchant-specific configuration.
export function reviewInventory(product) {
  if (!product || product.status !== "ACTIVE") return { decision: "HOLD", reason: "not-active" };
  if (product.variantsComplete !== true || product.protected !== false) return { decision: "HOLD", reason: "incomplete-or-protected" };
  if (!Number.isSafeInteger(product.totalInventory) || product.totalInventory > 0) return { decision: "HOLD", reason: "stock-or-unknown" };
  if (!Array.isArray(product.variants) || product.variants.length === 0) return { decision: "HOLD", reason: "missing-variants" };
  if (!product.variants.every(v => v && v.tracked === true && Number.isSafeInteger(v.quantity) && v.quantity <= 0 && v.policy === "DENY" && v.available === false)) return { decision: "HOLD", reason: "variant-exception" };
  return { decision: "REVIEW_DRAFT", reason: "all-variants-unavailable" };
}
