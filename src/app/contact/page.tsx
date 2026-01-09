'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Phone, MapPin, MessageCircle, Send, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { FadeInUp, FadeInLeft, FadeInRight } from '@/components/ui/Animations'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onChange',
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Contact form submitted:', data)
    setIsSubmitting(false)
    setIsSubmitted(true)
    reset()
  }

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="container-custom mb-12">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-4xl md:text-display font-medium text-forest-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-forest-600 text-lg">
            Have a question or feedback? We'd love to hear from you. Our team is here to help.
          </p>
        </FadeInUp>
      </section>

      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <FadeInLeft>
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-xl font-medium text-forest-900 mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <a
                      href="mailto:hello@asas.com"
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-100 transition-colors"
                    >
                      <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-medium text-forest-900">Email</p>
                        <p className="text-forest-600 text-body-sm">asasnaturals0@gmail.com</p>
                      </div>
                    </a>

                    <a
                      href="tel:+971501234567"
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-100 transition-colors"
                    >
                      <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-medium text-forest-900">Phone</p>
                        <p className="text-forest-600 text-body-sm">+92 336 8331337</p>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/3368331337"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-cream-100 transition-colors"
                    >
                      <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-medium text-forest-900">WhatsApp</p>
                        <p className="text-forest-600 text-body-sm">Chat with us</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4 p-4">
                      <div className="w-10 h-10 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-medium text-forest-900">Location</p>
                        <p className="text-forest-600 text-body-sm">Islamabad, Pakistan</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="bg-cream-100 rounded-xl p-6">
                  <h3 className="font-medium text-forest-900 mb-2">Business Hours</h3>
                  <p className="text-forest-600 text-body-sm">
                    Sunday - Thursday: 9:00 AM - 6:00 PM<br />
                    Friday - Saturday: Closed
                  </p>
                </div> */}
              </div>
            </FadeInLeft>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <FadeInRight>
              <div className="card p-6 md:p-8">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-forest-900 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-forest-600 mb-6">
                      Thank you for reaching out. We'll get back to you soon.
                    </p>
                    <Button
                      variant="secondary"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-xl font-medium text-forest-900 mb-6">
                      Send us a Message
                    </h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          label="Your Name"
                          placeholder="Asim Munir"
                          error={errors.name?.message}
                          success={touchedFields.name && !errors.name}
                          {...register('name')}
                        />
                        <Input
                          label="Email Address"
                          type="email"
                          placeholder="AsimMunir@Pakistan.com"
                          error={errors.email?.message}
                          success={touchedFields.email && !errors.email}
                          {...register('email')}
                        />
                      </div>
                      <Input
                        label="Subject"
                        placeholder="How can we help?"
                        error={errors.subject?.message}
                        success={touchedFields.subject && !errors.subject}
                        {...register('subject')}
                      />
                      <Textarea
                        label="Message"
                        placeholder="Tell us more about your inquiry..."
                        error={errors.message?.message}
                        success={touchedFields.message && !errors.message}
                        className="min-h-[150px]"
                        {...register('message')}
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        rightIcon={<Send className="w-4 h-4" />}
                      >
                        Send Message
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </FadeInRight>
          </div>
        </div>
      </div>
    </div>
  )
}
