import * as input from './getInputs'

export function getPrSignComment() {
  return input.getCustomPrSignComment() || "I have read the CLA Document and I hereby sign the CLA"
}

// Contributors commonly append a trailing period or extra whitespace to the sign
// phrase. Normalize both sides of the comparison so a comment such as
// "...and agree to its terms." still counts as a valid signature instead of
// being silently ignored.
export function normalizeSignComment(text: string): string {
  return text.trim().toLowerCase().replace(/[.\s]+$/g, "")
}
