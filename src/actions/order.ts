'use server'

import { z } from 'zod'
import { generateOrderId } from '@/lib/utils'
import { CartItem } from '@/types'
import { appendOrderToSheet, sendDiscordNotification, sendEmailNotification } from '@/lib/google-sheets-integration'

// Validation Schema
const orderSchema = z.object({
  fullName: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(10).max(200),
  city: z.string().min(2).max(50),
  notes: z.string().max(500).optional(),
})

interface OrderItem {
  name: string
  quantity: number
  price: number
}

interface SubmitOrderData {
  customer: z.infer<typeof orderSchema>
  items: OrderItem[]
  totalPrice: number
}

interface SubmitOrderResult {
  success: boolean
  orderId?: string
  error?: string
}

export async function submitOrder(data: SubmitOrderData): Promise<SubmitOrderResult> {
  try {
    // Validate customer data
    const validatedCustomer = orderSchema.parse(data.customer)

    // Generate order ID
    const orderId = generateOrderId()
    const timestamp = new Date().toISOString()

    // Prepare order data
    const orderData = {
      orderId,
      timestamp,
      fullName: validatedCustomer.fullName,
      phone: validatedCustomer.phone,
      email: validatedCustomer.email,
      address: validatedCustomer.address,
      city: validatedCustomer.city,
      deliveryMethod: 'Standard', // You can make this dynamic
      notes: validatedCustomer.notes || '',
      items: data.items,
      totalAmount: data.totalPrice,
    }

    console.log('📝 Processing order:', orderId)
    console.log('Order data:', JSON.stringify(orderData, null, 2))

    // Save to Google Sheets (non-blocking)
    appendOrderToSheet(orderData)
      .then(() => console.log('✅ Google Sheets integration completed'))
      .catch(err => {
        console.error('❌ Failed to save to Google Sheets:', err)
        console.error('Error details:', err.message)
      })

    // Send Discord notification (non-blocking)
    sendDiscordNotification(orderData)
      .then(() => console.log('✅ Discord notification completed'))
      .catch((err: any) => {
        console.error('❌ Failed to send Discord notification:', err)
        console.error('Error details:', err.message)
      })

    // Send email notification (non-blocking)
    sendEmailNotification(orderData)
      .then(() => console.log('✅ Email notification completed'))
      .catch(err => {
        console.error('❌ Failed to send email notification:', err)
        console.error('Error details:', err.message)
      })

    console.log('✅ Order submitted successfully:', orderId)

    return {
      success: true,
      orderId,
    }
  } catch (error) {
    console.error('❌ Order submission error:', error)
    
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'Invalid form data. Please check your inputs.',
      }
    }

    return {
      success: false,
      error: 'Failed to submit order. Please try again.',
    }
  }
}
