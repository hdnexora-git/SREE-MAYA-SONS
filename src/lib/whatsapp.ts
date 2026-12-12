import { business } from '../data/business'

// The one place to change the number. Digits only, starting with country code 91.
const number = '919344617003'

export const generalMessage = `Hello ${business.name}! 👋

I visited your website and I'm interested in exploring your products.

Could you please share your product catalogue and ordering details?

Thank you!`

export const bulkMessage = `Hello ${business.name}!

I visited your website and I'd like to ask about a wholesale or bulk order.

Please share your product and ordering details.

Thank you!`

export function productMessage(product: string, category?: string): string {
  return `Hello ${business.name}!

I'm interested in the following product:

Product: ${product}
${category ? `\nCategory: ${category}\n` : ''}
Please share the available variants, pricing and ordering details.

Thank you!`
}

/** Opens WhatsApp with the message typed in. The customer presses Send. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
