# Asas - Natural Hair Care E-commerce Store

A modern, high-performance e-commerce website built with Next.js 14 for the Asas natural hair care brand.

## ✨ Features

- **Beautiful Design**: Cream, forest green, and beige color palette with Playfair Display & Inter fonts
- **Smooth Animations**: Framer Motion powered animations throughout
- **Responsive**: Fully mobile-optimized with a mobile-first approach
- **Cash on Delivery**: Simple COD checkout flow
- **Order Management**: Orders sent to Google Sheets with Discord/Email notifications
- **SEO Optimized**: Meta tags, Open Graph, and semantic HTML

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── about/             # About page
│   ├── checkout/          # Checkout page
│   ├── contact/           # Contact page
│   ├── faq/               # FAQ page
│   ├── privacy/           # Privacy policy
│   ├── products/[slug]/   # Product detail page
│   ├── returns/           # Returns policy
│   ├── shipping/          # Shipping info
│   ├── shop/              # Shop page
│   ├── terms/             # Terms of service
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── cart/              # Cart components
│   ├── checkout/          # Checkout form
│   ├── home/              # Home page sections
│   ├── layout/            # Navbar, Footer
│   ├── products/          # Product cards & detail
│   └── ui/                # Reusable UI components
├── data/                  # Mock product data
├── lib/                   # Utility functions
├── store/                 # Zustand state
├── types/                 # TypeScript types
└── actions/               # Server actions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the environment file:

```bash
cp .env.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 📊 Google Sheets Setup (Order Management)

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the **Google Sheets API**

### Step 2: Create a Service Account

1. Go to **IAM & Admin** > **Service Accounts**
2. Click **Create Service Account**
3. Give it a name and create
4. Create a new key (JSON format)
5. Download the JSON file

### Step 3: Create Your Orders Sheet

1. Create a new Google Sheet
2. Add these headers in Row 1:
   - Order ID | Date/Time | Customer Name | Phone | Email | Address | City | Cart Items | Total Price | Status | Notes
3. Share the sheet with your service account email (from the JSON file)

### Step 4: Add Environment Variables

```env
GOOGLE_SHEETS_PRIVATE_KEY="your-private-key"
GOOGLE_SHEETS_CLIENT_EMAIL="your-service-account-email"
GOOGLE_SHEETS_SPREADSHEET_ID="your-sheet-id"
```

### Step 5: Set Up Notifications (Google Apps Script)

1. Open your Google Sheet
2. Go to **Extensions** > **Apps Script**
3. Paste this code:

```javascript
// Discord notification on new order
function onNewOrder(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();
  const data = sheet.getRange(lastRow, 1, 1, 11).getValues()[0];
  
  const orderId = data[0];
  const customerName = data[2];
  const phone = data[3];
  const email = data[4];
  const address = data[5];
  const city = data[6];
  const total = data[8];
  
  // Discord Webhook
  const discordWebhook = "YOUR_DISCORD_WEBHOOK_URL";
  
  const discordPayload = {
    embeds: [{
      title: "🛒 New Order Received!",
      color: 3066993,
      fields: [
        { name: "Order ID", value: orderId, inline: true },
        { name: "Customer", value: customerName, inline: true },
        { name: "Phone", value: phone, inline: true },
        { name: "Total", value: "$" + total, inline: true },
        { name: "Address", value: address + ", " + city }
      ],
      timestamp: new Date().toISOString()
    }]
  };
  
  UrlFetchApp.fetch(discordWebhook, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(discordPayload)
  });
  
  // Customer Email
  MailApp.sendEmail({
    to: email,
    subject: "Order Confirmed - Asas",
    htmlBody: `
      <h2>Thank you for your order, ${customerName}!</h2>
      <p>Your order <strong>${orderId}</strong> has been confirmed.</p>
      <p>We will call you shortly to confirm delivery to:</p>
      <p>${address}, ${city}</p>
      <p><strong>Total: $${total}</strong></p>
      <p>Thank you for choosing Asas!</p>
    `
  });
}

// Set up trigger
function createTrigger() {
  ScriptApp.newTrigger('onNewOrder')
    .forSpreadsheet(SpreadsheetApp.getActive())
    .onChange()
    .create();
}
```

4. Run `createTrigger()` once to set up the automation

## 🚀 Deployment (Netlify)

1. Push your code to GitHub
2. Connect your repo to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Add your environment variables in Netlify dashboard
5. Deploy!

## 📝 Adding Products

Currently, products are stored in `src/data/products.ts`. To add a new product:

1. Add a new object to the `products` array
2. Include all required fields (see existing product for reference)
3. Add product images to `public/images/`

For production, integrate with Sanity CMS for easier management.

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  cream: {...},   // Background colors
  forest: {...},  // Primary green tones
  beige: {...},   // Accent colors
}
```

### Fonts

Fonts are configured in `src/app/layout.tsx` using `next/font/google`.

## 📄 License

MIT License - Feel free to use for your own projects!

## 🤝 Support

For questions or issues, contact: hello@asas.com
