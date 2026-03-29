'use client'

import React from "react"

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Mail, MapPin, Instagram } from 'lucide-react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <div>
            <p className="text-xs tracking-[0.3em] text-gold uppercase mb-4">Get in Touch</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide text-foreground mb-8">
              Let&apos;s Connect
            </h2>
            <p className="text-foreground/60 leading-relaxed mb-12 max-w-md">
              Whether you&apos;re interested in acquiring a piece, commissioning custom work, 
              or simply wish to discuss art, I&apos;d love to hear from you.
            </p>

            <div className="space-y-6">
              <a 
                href="mailto:hello@remisohiart.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/5 transition-all duration-300">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/50 uppercase">Email</p>
                  <p className="text-foreground group-hover:text-gold transition-colors">hello@remisohiart.com</p>
                </div>
              </a>

              <a 
                href="https://instagram.com/remisohiart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/5 transition-all duration-300">
                  <Instagram className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/50 uppercase">Instagram</p>
                  <p className="text-foreground group-hover:text-gold transition-colors">@remisohiart</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center border border-gold/30">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-foreground/50 uppercase">Studio</p>
                  <p className="text-foreground">Available for studio visits by appointment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-muted/30 p-8 md:p-10 border border-border">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 mb-6 flex items-center justify-center border-2 border-gold text-gold">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-light text-foreground mb-2">Message Sent</h3>
                <p className="text-foreground/60">Thank you for reaching out. I&apos;ll respond within 24-48 hours.</p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-sm text-gold hover:text-gold-muted transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors text-foreground"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors text-foreground appearance-none"
                  >
                    <option value="">Select a subject</option>
                    <option value="purchase">Purchase Inquiry</option>
                    <option value="commission">Commission Request</option>
                    <option value="exhibition">Exhibition Opportunity</option>
                    <option value="press">Press Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs tracking-wider text-foreground/60 uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border focus:border-gold outline-none transition-colors text-foreground resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    'w-full py-4 bg-foreground text-background text-sm tracking-widest uppercase transition-all duration-300',
                    'hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
