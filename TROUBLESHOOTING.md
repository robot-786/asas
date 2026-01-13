# Google Sheets & Discord Integration Troubleshooting

## ✅ What I Added

Enhanced logging to help debug issues with:
- Google Sheets integration
- Discord notifications
- Email notifications

## 🔍 Checklist

### 1. Google Sheets Setup

Your spreadsheet ID: `12cWtPX0y2c93ryC5GQZWMDxnSZS-sIH3jcpqH9jcRlE`

**Required Steps:**

1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/12cWtPX0y2c93ryC5GQZWMDxnSZS-sIH3jcpqH9jcRlE

2. **Create a sheet named exactly "Orders"** (case-sensitive)

3. **Add header row** in row 1 with these exact columns:
   ```
   Order ID | Timestamp | Full Name | Phone | Email | Address | City | Delivery Method | Notes | Items | Total | Status
   ```

4. **Share the sheet** with your service account:
   - Click "Share" button
   - Add: `asas-orders-bot@asas-store-1.iam.gserviceaccount.com`
   - Give "Editor" permission

### 2. Discord Setup

Your webhook URL is configured: ✅
- URL: `https://discord.com/api/webhooks/1460308453838028852/...`

**Verify:**
- The webhook is still active in Discord
- The channel still exists
- The webhook hasn't been deleted

### 3. Test the Integration

1. **Restart your dev server:**
   ```bash
   npm run dev
   ```

2. **Place a test order:**
   - Go to http://localhost:3001/shop
   - Add a product to cart
   - Go to checkout
   - Fill in the form
   - Submit order

3. **Check the terminal/console** for detailed logs:
   - `📝 Processing order: ORDER-XXXXX`
   - `📊 Starting Google Sheets integration...`
   - `🔐 Authenticating with Google...`
   - `✅ Authentication successful`
   - `📝 Writing to sheet: Orders`
   - `✅ Order XXX saved to Google Sheets`
   - `💬 Starting Discord notification...`
   - `✅ Discord notification sent`

4. **Common Error Messages:**

   **"Unable to parse range: Orders!A:L"**
   - Solution: Create the "Orders" sheet in your spreadsheet

   **"The caller does not have permission"**
   - Solution: Share the sheet with the service account email

   **"Discord webhook failed: 404"**
   - Solution: Webhook was deleted, create a new one

   **"ENOTFOUND accounts.google.com"**
   - Solution: Internet connection issue, check network

## 🧪 Quick Test Script

Run this to test Google Sheets auth:

```bash
# In PowerShell terminal
npm run dev
```

Then check the server console for any errors when you submit an order.

## 📋 Environment Variables Checklist

All these should be in `.env.local`:

- ✅ `GOOGLE_SERVICE_ACCOUNT_KEY` - Configured
- ✅ `GOOGLE_SHEETS_SPREADSHEET_ID` - Configured
- ✅ `DISCORD_WEBHOOK_URL` - Configured
- ⚠️ `ADMIN_EMAIL` - Set to example value (update if needed)

## 🔧 Manual Fix Steps

If still not working:

1. **Check Google Cloud Console:**
   - Go to: https://console.cloud.google.com/iam-admin/serviceaccounts?project=asas-store-1
   - Verify service account exists
   - Check it has "Editor" role on project

2. **Regenerate Service Account Key:**
   - If key is invalid, generate new one
   - Update `.env.local` with new key JSON

3. **Create New Discord Webhook:**
   - Go to Discord server > Settings > Integrations > Webhooks
   - Create new webhook
   - Copy URL
   - Update `DISCORD_WEBHOOK_URL` in `.env.local`

## 📞 Next Steps

After fixing the above:
1. Restart dev server
2. Place test order
3. Check terminal logs
4. Check Google Sheets
5. Check Discord channel
