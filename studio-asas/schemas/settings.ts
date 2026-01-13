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
        {name: 'standard', type: 'number', title: 'Standard (PKR)'},
        {name: 'express', type: 'number', title: 'Express (PKR)'},
        {name: 'freeThreshold', type: 'number', title: 'Free Above (PKR)'},
      ],
    },
  ],
}