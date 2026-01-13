export default {
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Price (PKR)',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(0),
    },
    {
      name: 'originalPrice',
      title: 'Original Price (PKR)',
      type: 'number',
      validation: (Rule: any) => Rule.min(0),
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
            {
              name: 'image',
              type: 'image',
              title: 'Ingredient Image',
              options: {hotspot: true},
            },
            {name: 'icon', type: 'string', title: 'Icon Name'},
          ],
        },
      ],
    },
    {
      name: 'howToUse',
      title: 'How to Use',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'step', type: 'number', title: 'Step Number'},
            {name: 'title', type: 'string', title: 'Step Title'},
            {name: 'description', type: 'text', title: 'Step Description'},
          ],
        },
      ],
    },
    {
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'reviews',
      title: 'Customer Reviews',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Customer Name'},
            {name: 'rating', type: 'number', title: 'Rating (1-5)', validation: (Rule: any) => Rule.min(1).max(5)},
            {name: 'comment', type: 'text', title: 'Review Comment'},
            {name: 'date', type: 'datetime', title: 'Review Date'},
            {
              name: 'image',
              type: 'image',
              title: 'Review Image (Optional)',
              options: {hotspot: true},
            },
          ],
        },
      ],
    },
  ],
}