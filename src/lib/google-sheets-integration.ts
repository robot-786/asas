import { google } from 'googleapis'
import type { OrderFormData } from '@/types'

interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface ExtendedOrderData extends OrderFormData {
  orderId: string
  timestamp: string
  deliveryMethod: string
  items: OrderItem[]
  totalAmount: number
}

// Initialize Google Sheets API
const getAuthClient = async () => {
  const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_KEY 
    ? JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY)
    : undefined

  if (!credentials) {
    throw new Error('Google Service Account credentials not configured')
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  return auth.getClient()
}

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || ''
const SHEET_NAME = 'Sheet1'

/**
 * Append order to Google Sheets
 */
export async function appendOrderToSheet(orderData: ExtendedOrderData) {
  try {
    console.log('📊 Starting Google Sheets integration...')
    console.log('Spreadsheet ID:', SPREADSHEET_ID)
    
    if (!SPREADSHEET_ID) {
      console.warn('⚠️ Google Sheets Spreadsheet ID not configured - skipping')
      return { success: true }
    }

    console.log('🔐 Authenticating with Google...')
    const authClient = await getAuthClient()
    const sheets = google.sheets({ version: 'v4', auth: authClient as any })
    console.log('✅ Authentication successful')

    const { orderId, timestamp, fullName, phone, email, address, city, deliveryMethod, notes, items, totalAmount } = orderData

    // Format items as string
    const itemsString = items.map((item: OrderItem) => `${item.name} x${item.quantity} (PKR ${item.price})`).join(', ')

    const row = [
      orderId,
      timestamp,
      fullName,
      phone,
      email,
      address,
      city,
      deliveryMethod,
      notes || '',
      itemsString,
      totalAmount,
      'Pending', // Order Status
    ]

    console.log('📝 Writing to sheet:', SHEET_NAME)
    console.log('Row data:', row)
    
    const result = await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:L`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [row],
      },
    })

    console.log(`✅ Order ${orderId} saved to Google Sheets`)
    console.log('Update result:', result.data)
    return { success: true }
  } catch (error: any) {
    console.error('❌ Error appending to Google Sheets:', error)
    console.error('Error message:', error?.message)
    console.error('Error code:', error?.code)
    console.error('Error details:', error?.errors)
    // Don't throw - allow order to proceed even if sheets fails
    return { success: false, error }
  }
}

/**
 * Send Discord notification for new order
 */
export async function sendDiscordNotification(orderData: ExtendedOrderData) {
  try {
    console.log('💬 Starting Discord notification...')
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL
    console.log('Webhook URL configured:', webhookUrl ? 'Yes' : 'No')
    
    if (!webhookUrl) {
      console.warn('⚠️ Discord webhook URL not configured - skipping notification')
      return
    }

    const { orderId, fullName, phone, email, items, totalAmount, deliveryMethod } = orderData

    const itemsList = items.map((item: OrderItem) => `• ${item.name} x${item.quantity} - PKR ${item.price * item.quantity}`).join('\n')

    const embed = {
      title: '🛍️ New Order Received!',
      color: 0x1f3d2e, // Forest green
      fields: [
        { name: '📋 Order ID', value: orderId, inline: true },
        { name: '👤 Customer', value: fullName, inline: true },
        { name: '📞 Phone', value: phone, inline: true },
        { name: '📧 Email', value: email, inline: true },
        { name: '🚚 Delivery', value: deliveryMethod, inline: true },
        { name: '💰 Total', value: `PKR ${totalAmount}`, inline: true },
        { name: '📦 Items', value: itemsList, inline: false },
      ],
      timestamp: new Date().toISOString(),
      footer: { text: 'Asas Store' },
    }

    console.log('📤 Sending Discord webhook...')
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] }),
    })

    if (!response.ok) {
      console.error('Discord webhook failed:', response.status, response.statusText)
      const errorText = await response.text()
      console.error('Response:', errorText)
    } else {
      console.log(`✅ Discord notification sent for order ${orderId}`)
    }
  } catch (error: any) {
    console.error('❌ Error sending Discord notification:', error)
    console.error('Error message:', error?.message)
  }
}

/**
 * Send email notification for new order
 */
export async function sendEmailNotification(orderData: ExtendedOrderData) {
  try {
    const adminEmail = process.env.ADMIN_EMAIL
    
    if (!adminEmail) {
      console.warn('Admin email not configured - skipping email notification')
      return
    }

    const authClient = await getAuthClient()
    const gmail = google.gmail({ version: 'v1', auth: authClient as any })

    const { orderId, fullName, phone, email, address, city, items, totalAmount } = orderData

    const itemsList = items.map((item: OrderItem) => `${item.name} x${item.quantity} - PKR ${item.price * item.quantity}`).join('\n')

    const emailContent = `
New Order Received: ${orderId}

Customer Details:
- Name: ${fullName}
- Phone: ${phone}
- Email: ${email}
- Address: ${address}, ${city}

Order Items:
${itemsList}

Total Amount: PKR ${totalAmount}

Please process this order as soon as possible.
    `.trim()

    const message = [
      `To: ${adminEmail}`,
      'Subject: New Order - Asas Store',
      'Content-Type: text/plain; charset=utf-8',
      '',
      emailContent,
    ].join('\n')

    const encodedMessage = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')

    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage,
      },
    })

    console.log(`✅ Email notification sent for order ${orderId}`)
  } catch (error) {
    console.error('❌ Error sending email notification:', error)
  }
}
