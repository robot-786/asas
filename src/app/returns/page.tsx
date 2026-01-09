import { notFound } from 'next/navigation'

// Returns page is currently disabled - redirect to 404
export default function ReturnsPage() {
  notFound()
}

/*
 * RETURNS PAGE - COMMENTED OUT FOR NOW
 * Uncomment when ready to enable returns functionality
 */

// import { RotateCcw, CheckCircle, XCircle, AlertTriangle, Mail } from 'lucide-react'
// import { FadeInUp } from '@/components/ui/Animations'
// import { Button } from '@/components/ui/Button'
// import Link from 'next/link'
// import type { Metadata } from 'next'

// export const metadata: Metadata = {
//   title: 'Returns & Refunds | Asas',
//   description: 'Learn about our return policy and how to request a refund.',
// }

// export default function ReturnsPage() {
//   return (
//     <div className="pt-24 pb-16">
//       {/* Header */}
//       <section className="container-custom mb-12">
//         <FadeInUp className="text-center max-w-2xl mx-auto">
//           <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
//             Returns & Refunds
//           </h1>
//           <p className="text-forest-600 text-lg">
//             Your satisfaction is our priority. Here's everything you need to know about returns.
//           </p>
//         </FadeInUp>
//       </section>

//       {/* Content */}
//       <section className="container-narrow">
//         <div className="space-y-8">
//           {/* Policy Overview */}
//           <FadeInUp>
//             <div className="card p-6 md:p-8">
//               <div className="flex items-start gap-4 mb-6">
//                 <div className="w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center flex-shrink-0">
//                   <RotateCcw className="w-6 h-6 text-forest-600" />
//                 </div>
//                 <div>
//                   <h2 className="font-serif text-xl font-medium text-forest-900 mb-1">
//                     7-Day Return Policy
//                   </h2>
//                   <p className="text-forest-600">
//                     We offer a 7-day return window from the date of delivery.
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <h3 className="font-medium text-forest-900">Eligible for Return</h3>
//                 <ul className="space-y-2">
//                   {[
//                     'Product is unopened and in original packaging',
//                     'Product is damaged or defective upon arrival',
//                     'Wrong product was delivered',
//                   ].map((item, index) => (
//                     <li key={index} className="flex items-start gap-3 text-forest-700">
//                       <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="mt-6 space-y-4">
//                 <h3 className="font-medium text-forest-900">Not Eligible for Return</h3>
//                 <ul className="space-y-2">
//                   {[
//                     'Product has been opened or used',
//                     'Return request made after 7 days',
//                     'Product was damaged due to misuse',
//                   ].map((item, index) => (
//                     <li key={index} className="flex items-start gap-3 text-forest-700">
//                       <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </FadeInUp>

//           {/* How to Return */}
//           <FadeInUp delay={0.1}>
//             <div className="card p-6 md:p-8">
//               <h2 className="font-serif text-xl font-medium text-forest-900 mb-6">
//                 How to Request a Return
//               </h2>
//               <div className="space-y-4">
//                 {[
//                   {
//                     step: 1,
//                     title: 'Contact Us',
//                     description: 'Email us at hello@asas.com with your order number and reason for return.',
//                   },
//                   {
//                     step: 2,
//                     title: 'Get Approval',
//                     description: 'Our team will review your request and respond within 24 hours.',
//                   },
//                   {
//                     step: 3,
//                     title: 'Ship the Product',
//                     description: 'Once approved, ship the product back to our address (we\'ll provide details).',
//                   },
//                   {
//                     step: 4,
//                     title: 'Receive Refund',
//                     description: 'After inspection, your refund will be processed within 5-7 business days.',
//                   },
//                 ].map((item) => (
//                   <div key={item.step} className="flex items-start gap-4">
//                     <div className="w-8 h-8 bg-forest-900 rounded-full flex items-center justify-center flex-shrink-0">
//                       <span className="font-medium text-cream-50 text-body-sm">{item.step}</span>
//                     </div>
//                     <div>
//                       <h3 className="font-medium text-forest-900">{item.title}</h3>
//                       <p className="text-forest-600 text-body-sm">{item.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </FadeInUp>

//           {/* Important Note */}
//           <FadeInUp delay={0.2}>
//             <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
//               <div className="flex items-start gap-3">
//                 <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
//                 <div>
//                   <h3 className="font-medium text-amber-800 mb-1">Important Note</h3>
//                   <p className="text-amber-700 text-body-sm">
//                     For Cash on Delivery orders, refunds will be processed via bank transfer. 
//                     Please provide your bank details when requesting a return.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </FadeInUp>

//           {/* Contact CTA */}
//           <FadeInUp delay={0.3}>
//             <div className="card p-6 md:p-8 text-center bg-cream-50">
//               <h2 className="font-serif text-xl font-medium text-forest-900 mb-2">
//                 Need Help with a Return?
//               </h2>
//               <p className="text-forest-600 mb-6">
//                 Our support team is here to assist you.
//               </p>
//               <Link href="/contact">
//                 <Button variant="primary" leftIcon={<Mail className="w-4 h-4" />}>
//                   Contact Support
//                 </Button>
//               </Link>
//             </div>
//           </FadeInUp>
//         </div>
//       </section>
//     </div>
//   )
// }
