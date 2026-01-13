# Sanity CMS & Google Sheets Integration Guide

This guide walks you through setting up Sanity CMS for product management and Google Sheets for order tracking.

## Part 1: Sanity CMS Setup (Product Management)

### Step 1: Create Sanity Project

1. **Install Sanity CLI globally**:
   ```bash
   npm install -g @sanity/cli
   ```

2. **Create a new Sanity project**:
   ```bash
   cd D:\COODE\WEB
   mkdir asaas-sanity
   cd asaas-sanity
   sanity init
   ```

3. **During setup**:
   - Create new project: Yes
   - Project name: `Asaas Store`
   - Dataset name: `production`
   - Output path: Press Enter (current directory)
   - Template: Select "Clean project"

### Step 2: Create Product Schema

Create `schemas/product.ts`:

```typescript
export default {
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Price (AED)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    },
    {
      name: 'originalPrice',
      title: 'Original Price (AED)',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    },
    {
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'stockQuantity',
      title: 'Stock Quantity',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 5,
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'string',
    },
    {
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
            }
          ]
        }
      ],
    },
    {
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Name'},
            {name: 'description', type: 'text', title: 'Description'},
            {name: 'icon', type: 'string', title: 'Icon Name'},
          ],
        },
      ],
    },
  ],
}
```

Create `schemas/settings.ts`:

```typescript
export default {
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'deliveryCharges',
      title: 'Delivery Charges',
      type: 'object',
      fields: [
        {name: 'standard', type: 'number', title: 'Standard (AED)'},
        {name: 'express', type: 'number', title: 'Express (AED)'},
        {name: 'freeThreshold', type: 'number', title: 'Free Above (AED)'},
      ],
    },
  ],
}
```

Create `schemas/index.ts`:

```typescript
import product from './product'
import settings from './settings'

export const schemaTypes = [product, settings]
```

### Step 3: Update sanity.config.ts

```typescript
import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Asaas Store',
  projectId: 'YOUR_PROJECT_ID', // Get from sanity.io
  dataset: 'production',
  plugins: [deskTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
})
```

### Step 4: Deploy Sanity Studio

```bash
sanity deploy
```

Choose a studio URL (e.g., `asaas-store.sanity.studio`)

### Step 5: Get Credentials

1. Go to https://www.sanity.io/manage
2. Select your project
3. Go to "API" tab
4. **Project ID**: Copy this
5. **Create Token**: 
   - Click "Add API Token"
   - Name: "Next.js Frontend"
   - Permissions: "Editor"
   - Copy the token

### Step 6: Add to .env.local

Create `D:\COODE\WEB\ASAAS\.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your-project-id-here"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_TOKEN="your-api-token-here"
```

---

## Part 2: Google Sheets Setup (Order Management)

### Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create new spreadsheet named "Asaas Orders"
3. Add headers in row 1:
   - A1: Order ID
   - B1: Date/Time
   - C1: Customer Name
   - D1: Phone
   - E1: Email
   - F1: Address
   - G1: City
   - H1: Delivery Method
   - I1: Notes
   - J1: Items
   - K1: Total Amount
   - L1: Status

4. Copy the Spreadsheet ID from URL:
   `https://docs.google.com/spreadsheets/d/[THIS_IS_THE_ID]/edit`
12cWtPX0y2c93ryC5GQZWMDxnSZS-sIH3jcpqH9jcRlE
### Step 2: Create Google Cloud Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project: "Asaas Store"
3. Enable APIs:
   - Go to "APIs & Services" > "Library"
   - Search and enable "Google Sheets API"
   - Search and enable "Gmail API" (if you want email notifications)

4. Create Service Account:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Name: "asaas-orders-bot"
   - Click "Create and Continue"
   - Role: "Editor"
   - Click "Done"

5. Create Key:
   - Click on the service account you just created
   - Go to "Keys" tab
   - Click "Add Key" > "Create new key"
   - Type: JSON
   - Click "Create" - this downloads a JSON file

### Step 3: Share Sheet with Service Account

1. Open the JSON file you downloaded
2. Find the `client_email` field (looks like `asaas-orders-bot@...`)
3. Copy this email
4. Go back to your Google Sheet
5. Click "Share" button
6. Paste the service account email
7. Give it "Editor" permissions
8. Uncheck "Notify people"
9. Click "Share"

### Step 4: Add Credentials to Environment

Open the downloaded JSON file and add to `.env.local`:

```env
GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account","project_id":"asaas-store-xxxxx","private_key_id":"xxxxx","private_key":"-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n","client_email":"asaas-orders-bot@asaas-store-xxxxx.iam.gserviceaccount.com","client_id":"xxxxx","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"xxxxx"}'

GOOGLE_SHEETS_SPREADSHEET_ID="your-spreadsheet-id-here"
```

**Important**: Copy the entire JSON content as ONE LINE!

---

## Part 3: Discord Notifications (Optional)

1. Open your Discord server
2. Go to Server Settings > Integrations > Webhooks
3. Click "New Webhook"
4. Name it "Asaas Orders"
5. Choose a channel (e.g., #orders)
6. Copy Webhook URL
7. Add to `.env.local`:

```env
DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/YOUR_WEBHOOK_URL"
```

---

## Part 4: Test Everything

### Test Sanity:

1. Go to your Sanity Studio URL
2. Add your first product with all details
3. Upload product images
4. Publish the product

### Test Google Sheets:

1. Place a test order on your site
2. Check if a new row appears in your Google Sheet
3. Check Discord for notification (if configured)

---

## Managing Your Store

### Update Prices:
1. Go to your Sanity Studio
2. Click on the product
3. Change the price
4. Click "Publish"
5. Changes appear on site immediately

### Update Stock:
1. In Sanity Studio
2. Toggle "In Stock" on/off
3. Or update "Stock Quantity"
4. Publish changes

### View Orders:
- Open your Google Sheet
- All orders appear in real-time
- Update status column to track fulfillment

---

## Deployment to Netlify

Add environment variables in Netlify:

1. Go to Netlify Dashboard > Site Settings > Environment Variables
2. Add all variables from your `.env.local`
3. Redeploy the site

**Done! Your store is fully integrated!** 🎉
