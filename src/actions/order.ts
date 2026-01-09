'use server'

import { z } from 'zod'
import { generateOrderId } from '@/lib/utils'
import { CartItem } from '@/types'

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

    // Prepare order data for Google Sheets
    const orderRow = {
      orderId,
      dateTime: new Date().toISOString(),
      customerName: validatedCustomer.fullName,
      phone: validatedCustomer.phone,
      email: validatedCustomer.email,
      address: validatedCustomer.address,
      city: validatedCustomer.city,
      cartItems: JSON.stringify(data.items),
      totalPrice: data.totalPrice,
      status: 'Pending',
      notes: validatedCustomer.notes || '',
    }

    // TODO: Add Google Sheets integration here
    // For now, we'll log the order and simulate success
    console.log('New Order Received:', orderRow)

    // In production, you would:
    // 1. Append row to Google Sheet using google-spreadsheet package
    // 2. The Google Apps Script attached to the sheet will:
    //    - Send Discord notification to admin
    //    - Send email confirmation to customer

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    return {
      success: true,
      orderId,
    }
  } catch (error) {
    console.error('Order submission error:', error)
    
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

// Helper function to format cart items for the sheet
export function formatCartItems(items: CartItem[]): OrderItem[] {
  return items.map(item => ({
    name: item.product.name,
    quantity: item.quantity,
    price: item.product.price,
  }))
}
