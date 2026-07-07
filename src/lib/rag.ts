// Simple RAG implementation using OpenAI directly - no vector DB needed for demo
// This works with just the OpenAI API key

interface Document {
  pageContent: string
  metadata: Record<string, any>
}

const SAMPLE_BUSINESS_DOCS: Document[] = [
  {
    pageContent: `
## Shipping & Delivery Policy

### Standard Shipping
- Free standard shipping on orders over $50
- Standard shipping: 5-7 business days
- Processing time: 1-2 business days

### Express Shipping
- $15 flat rate for express shipping
- Express shipping: 2-3 business days
- Orders placed before 2 PM EST ship same day

### International Shipping
- Available to 50+ countries
- Rates calculated at checkout
- Delivery: 10-20 business days
- Customs fees may apply (customer responsibility)

### Order Tracking
- Tracking number emailed within 24 hours of shipment
- Track via "My Orders" page or tracking link in email
- Contact support if tracking not updated after 48 hours

### Delivery Issues
- Package marked delivered but not received: Contact us within 48 hours
- Damaged items: Photo required within 24 hours of delivery
- Wrong item sent: Free return shipping + replacement
`,
    metadata: { title: "Shipping & Delivery Policy" },
  },
  {
    pageContent: `
## Returns & Refunds Policy

### 30-Day Money-Back Guarantee
- Full refund within 30 days of delivery
- Items must be unused, in original packaging
- Original tags and labels attached

### Return Process
1. Log into your account and go to "My Orders"
2. Click "Return Item" next to the order
3. Select reason and submit request
4. Receive return label via email within 1 hour
5. Drop off at any authorized carrier location

### Refund Timeline
- Refund issued within 5-7 business days of receiving return
- Original payment method refunded
- Store credit available instantly (bonus 10%)

### Non-Returnable Items
- Final sale items (marked on product page)
- Personalized/customized products
- Digital products and gift cards
- Intimate apparel and swimwear (hygiene)

### Exchange Policy
- Free exchanges for size/color within 30 days
- Process as return + new order (no extra shipping)
- Use "Exchange" option in return portal
`,
    metadata: { title: "Returns & Refunds Policy" },
  },
  {
    pageContent: `
## Account & Orders FAQ

### Creating an Account
- Click "Sign Up" in top right corner
- Email verification required
- Guest checkout available but no order history

### Order Management
- View all orders in "My Orders" section
- Download invoices from order details
- Reorder with one click from past orders

### Payment Methods
- Credit/Debit: Visa, Mastercard, Amex, Discover
- Digital: Apple Pay, Google Pay, PayPal
- Buy Now Pay Later: Klarna, Afterpay
- Gift cards and store credit

### Order Changes
- Cancel: Within 1 hour of placing (unshipped orders only)
- Modify: Contact support within 30 minutes
- Address change: Only before shipment

### Order Issues
- Missing items: Check packing slip, contact within 48 hours
- Wrong item: Free return + correct item shipped priority
- Damaged: Photo + description, replacement shipped free
`,
    metadata: { title: "Account & Orders FAQ" },
  },
  {
    pageContent: `
## Product Information & Sizing

### Size Guides
- Detailed measurements on each product page
- "Find My Size" tool uses your measurements
- Fit: True to size / Runs small / Runs large noted

### Product Care
- Care instructions on product page and tag
- Machine wash cold, tumble dry low (most items)
- Dry clean only marked clearly

### Materials & Sustainability
- Fabric composition listed on every product
- Organic cotton, recycled polyester options
- Eco-friendly packaging on all orders

### Stock & Availability
- "Only X left" shows real-time inventory
- "Notify Me" for out-of-stock items
- Pre-order available for upcoming collections

### Product Authenticity
- All products 100% authentic from authorized distributors
- Serial numbers on luxury items
- Certificate of authenticity for items over $500
`,
    metadata: { title: "Product Information & Sizing" },
  },
  {
    pageContent: `
## Loyalty Program & Rewards

### Tier Benefits
**Bronze (Free)**
- 1 point per $1 spent
- Birthday 2x points
- Early access to sales

**Silver ($500/year spend)**
- 1.5 points per $1 spent
- Free express shipping
- Exclusive products

**Gold ($2000/year spend)**
- 2 points per $1 spent
- Free returns (no limit)
- Personal stylist
- VIP events

### Points Redemption
- 100 points = $1 store credit
- Minimum 500 points to redeem
- Points expire after 12 months inactive

### Referral Program
- Give $20, get $20 (friend's first order $50+)
- No limit on referrals
- Credits stack with other promotions
`,
    metadata: { title: "Loyalty Program & Rewards" },
  },
  {
    pageContent: `
## Contact Support

### Support Hours
- Live Chat: 7 AM - 11 PM EST (7 days)
- Email: support@company.com (24/7, 4-hour response)
- Phone: 1-800-XXX-XXXX (Mon-Fri 9 AM - 6 PM EST)

### Self-Service Options
- Help Center: help.company.com
- Order tracking: track.company.com
- Returns portal: returns.company.com

### Social Media
- Twitter: @CompanySupport (Mon-Fri 9-5)
- Facebook: facebook.com/CompanySupport
- Instagram: @Company (DM for support)

### Escalation
- Request supervisor any time
- Formal complaints: complaints@company.com
- BBB accredited business
`,
    metadata: { title: "Contact Support" },
  },
]

// Simple keyword-based search for demo (no embeddings needed)
export function searchKnowledgeBase(query: string, k = 3): Document[] {
  const queryLower = query.toLowerCase()
  const keywords = queryLower.split(/\s+/).filter(w => w.length > 2)
  
  const scored = SAMPLE_BUSINESS_DOCS.map(doc => {
    const contentLower = doc.pageContent.toLowerCase()
    let score = 0
    for (const kw of keywords) {
      // Count occurrences
      const matches = (contentLower.match(new RegExp(kw, 'g')) || []).length
      score += matches
    }
    return { doc, score }
  })
  
  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(s => s.doc)
}

export { SAMPLE_BUSINESS_DOCS }
export type { Document }