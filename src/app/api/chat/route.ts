// API route for AI Customer Support Chat
import { NextRequest, NextResponse } from "next/server"

// Sample business documents for RAG
const SAMPLE_BUSINESS_DOCS = [
  {
    title: "Shipping & Delivery Policy",
    content: `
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
  },
  {
    title: "Returns & Refunds Policy",
    content: `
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
  },
  {
    title: "Account & Orders FAQ",
    content: `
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
  },
  {
    title: "Product Information & Sizing",
    content: `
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
  },
  {
    title: "Loyalty Program & Rewards",
    content: `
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
- Free returns (no time limit)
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
  },
  {
    title: "Contact Support",
    content: `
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
  },
]

// Simple keyword-based search for demo (replace with vector search in production)
function searchKnowledgeBase(query: string, k = 3) {
  const queryLower = query.toLowerCase()
  const words = queryLower.split(/\s+/).filter(w => w.length > 2)
  
  const scored = SAMPLE_BUSINESS_DOCS.map(doc => {
    let score = 0
    const contentLower = doc.content.toLowerCase()
    for (const word of words) {
      if (contentLower.includes(word)) score++
      if (doc.title.toLowerCase().includes(word)) score += 2
    }
    return { doc, score }
  }).filter(x => x.score > 0)
  
  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, k).map(x => x.doc)
}

// Generate response using retrieved context
function generateResponse(query: string, docs: typeof SAMPLE_BUSINESS_DOCS): string {
  const queryLower = query.toLowerCase()
  
  if (docs.length === 0) {
    return "I don't have specific information about that in my knowledge base. Could you try rephrasing your question, or would you like me to connect you with a human agent?"
  }

  const topDoc = docs[0]
  const title = topDoc.title

  if (queryLower.includes("ship") || queryLower.includes("deliver") || queryLower.includes("track")) {
    return `Based on our **${title}**:
- **Standard Shipping**: Free on orders over $50, 5-7 business days (1-2 days processing)
- **Express Shipping**: $15 flat rate, 2-3 business days, order by 2 PM EST for same-day ship
- **International**: 50+ countries, 10-20 business days, customs fees may apply
- **Tracking**: Emailed within 24 hours, check "My Orders" page
- **Issues**: Contact within 48 hours if marked delivered but not received, 24 hours for damage with photo`
  }

  if (queryLower.includes("return") || queryLower.includes("refund") || queryLower.includes("exchange")) {
    return `Based on our **${title}**:
- **30-day money-back guarantee** for unused items in original packaging with tags
- **Process**: Log in → My Orders → Return Item → Get label via email → Drop off
- **Refunds**: 5-7 business days to original payment, or instant store credit (+10% bonus)
- **Non-returnable**: Final sale, personalized, digital products, intimate apparel
- **Exchanges**: Free for size/color within 30 days, no extra shipping`
  }

  if (queryLower.includes("order") || queryLower.includes("account") || queryLower.includes("payment") || queryLower.includes("cancel")) {
    return `Based on our **${title}**:
- **Account**: Sign up with email verification, guest checkout available
- **Orders**: View history in "My Orders", download invoices, one-click reorder
- **Payments**: Cards (Visa/MC/Amex/Discover), Apple/Google Pay, PayPal, Klarna/Afterpay, gift cards
- **Changes**: Cancel within 1 hour (unshipped), modify within 30 min, address changes only pre-shipment
- **Issues**: Missing items (48 hrs), wrong item (free return + priority replacement), damaged (photo + free replacement)`
  }

  if (queryLower.includes("size") || queryLower.includes("product") || queryLower.includes("material") || queryLower.includes("care")) {
    return `Based on our **${title}**:
- **Size guides**: Detailed measurements on product pages + "Find My Size" tool
- **Care**: Machine wash cold, tumble dry low (most items), dry clean marked clearly
- **Materials**: Full composition listed, organic/recycled options available
- **Stock**: Real-time inventory ("Only X left"), "Notify Me" for out of stock, pre-orders for upcoming
- **Authenticity**: 100% authentic from authorized distributors, serial numbers on luxury items`
  }

  if (queryLower.includes("loyalty") || queryLower.includes("reward") || queryLower.includes("point") || queryLower.includes("referral")) {
    return `Based on our **${title}**:
- **Bronze** (Free): 1 pt/$1, birthday 2x pts, early sale access
- **Silver** ($500/yr): 1.5 pts/$1, free express shipping, exclusive products
- **Gold** ($2000/yr): 2 pts/$1, unlimited free returns, personal stylist, VIP events
- **Redemption**: 100 pts = $1 credit (min 500 pts), expires after 12 months inactive
- **Referrals**: Give $20, get $20 (friend's first order $50+), unlimited, stacks with promos`
  }

  if (queryLower.includes("contact") || queryLower.includes("support") || queryLower.includes("help") || queryLower.includes("phone") || queryLower.includes("email")) {
    return `Based on our **${title}**:
- **Live Chat**: 7 AM - 11 PM EST, 7 days/week
- **Email**: support@company.com (24/7, 4-hour response time)
- **Phone**: 1-800-XXX-XXXX (Mon-Fri 9 AM - 6 PM EST)
- **Self-Service**: Help center, order tracking, returns portal
- **Social**: Twitter @CompanySupport, Facebook, Instagram DM
- **Escalation**: Request supervisor anytime, formal complaints to complaints@company.com`
  }

  // Generic response using the top document
  return `Based on our **${title}**, I found relevant information for your question. For complete details, please check the full policy or let me know if you have a more specific question I can help with!`
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    // Search knowledge base
    const relevantDocs = searchKnowledgeBase(message)
    
    // Generate response
    const response = generateResponse(message, relevantDocs)
    
    // Simulate streaming response for better UX
    return NextResponse.json({
      response,
      sources: relevantDocs.map(d => d.title),
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}