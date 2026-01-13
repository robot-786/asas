# Sanity Studio Schemas

This folder would contain Sanity Studio schemas. Since we're using Sanity as a headless CMS, you'll need to:

## Setup Steps:

1. **Create a Sanity Project**:
   ```bash
   npm install -g @sanity/cli
   sanity init
   ```

2. **Create these schemas in your Sanity Studio**:

### Product Schema (product.ts)
```typescript
export default {
  name: 'product',
  title: 'Product',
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
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'stockQuantity',
      title: 'Stock Quantity',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    },
    {
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
            },
          ],
        },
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
            { name: 'name', type: 'string', title: 'Ingredient Name' },
            { name: 'description', type: 'text', title: 'Description' },
            { name: 'icon', type: 'string', title: 'Icon Name' },
          ],
        },
      ],
    },
    {
      name: 'howToUse',
      title: 'How to Use',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', type: 'string', title: 'Question' },
            { name: 'answer', type: 'text', title: 'Answer' },
          ],
        },
      ],
    },
    {
      name: 'reviews',
      title: 'Customer Reviews',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', type: 'string', title: 'Customer Name' },
            { name: 'rating', type: 'number', title: 'Rating (1-5)', validation: (Rule) => Rule.min(1).max(5) },
            { name: 'comment', type: 'text', title: 'Review Comment' },
            { name: 'date', type: 'datetime', title: 'Review Date' },
          ],
        },
      ],
    },
    {
      name: 'orderRank',
      title: 'Order Rank',
      type: 'number',
      hidden: false,
    },
  ],
}
```

### Settings Schema (settings.ts)
```typescript
export default {
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
    },
    {
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
    },
    {
      name: 'deliveryCharges',
      title: 'Delivery Charges',
      type: 'object',
      fields: [
        { name: 'standard', type: 'number', title: 'Standard Delivery (AED)' },
        { name: 'express', type: 'number', title: 'Express Delivery (AED)' },
        { name: 'freeDeliveryThreshold', type: 'number', title: 'Free Delivery Above (AED)' },
      ],
    },
    {
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'object',
      fields: [
        { name: 'email', type: 'string', title: 'Email' },
        { name: 'phone', type: 'string', title: 'Phone' },
        { name: 'address', type: 'text', title: 'Address' },
      ],
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url', title: 'Instagram' },
        { name: 'facebook', type: 'url', title: 'Facebook' },
        { name: 'twitter', type: 'url', title: 'Twitter' },
      ],
    },
  ],
}
```

## After Setting Up Sanity Studio:

1. Get your Project ID from sanity.io dashboard
2. Create a token with Editor permissions
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_api_token
   ```

4. Deploy Sanity Studio:
   ```bash
   sanity deploy
   ```

Then you can manage all products, pricing, and settings from your Sanity Studio dashboard!
