'use client'

import { useState } from 'react'
import { type Artwork, formatPrice } from '@/lib/artwork-store'
import { CreditCard, Wallet, Bitcoin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentOptionsProps {
  artwork: Artwork
}

type PaymentMethod = 'stripe' | 'paypal' | 'crypto'

export function PaymentOptions({ artwork }: PaymentOptionsProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('stripe')
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePurchase = async () => {
    setIsProcessing(true)
    
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          artworkId: artwork.id,
          artworkTitle: artwork.title,
          price: artwork.price,
          paymentMethod: selectedMethod
        })
      })
      
      const data = await response.json()
      
      if (data.status === 'not_connected') {
        alert(`${data.message}\n\nTo enable purchases, connect the ${data.integration} integration from the v0 sidebar.`)
      } else if (data.url) {
        // Redirect to payment provider checkout
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Payment error:', error)
      alert('An error occurred. Please try again.')
    }
    
    setIsProcessing(false)
  }

  return (
    <div className="mt-auto space-y-4">
      {/* Payment Method Selection */}
      <div>
        <p className="text-xs tracking-wider text-foreground/40 uppercase mb-3">Payment Method</p>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setSelectedMethod('stripe')}
            className={cn(
              'flex flex-col items-center gap-2 p-3 border transition-all duration-300',
              selectedMethod === 'stripe'
                ? 'border-gold bg-gold/5'
                : 'border-border hover:border-gold/50'
            )}
          >
            <CreditCard className={cn(
              'h-5 w-5',
              selectedMethod === 'stripe' ? 'text-gold' : 'text-foreground/60'
            )} />
            <span className="text-xs tracking-wider">Card</span>
          </button>
          
          <button
            onClick={() => setSelectedMethod('paypal')}
            className={cn(
              'flex flex-col items-center gap-2 p-3 border transition-all duration-300',
              selectedMethod === 'paypal'
                ? 'border-gold bg-gold/5'
                : 'border-border hover:border-gold/50'
            )}
          >
            <Wallet className={cn(
              'h-5 w-5',
              selectedMethod === 'paypal' ? 'text-gold' : 'text-foreground/60'
            )} />
            <span className="text-xs tracking-wider">PayPal</span>
          </button>
          
          <button
            onClick={() => setSelectedMethod('crypto')}
            className={cn(
              'flex flex-col items-center gap-2 p-3 border transition-all duration-300',
              selectedMethod === 'crypto'
                ? 'border-gold bg-gold/5'
                : 'border-border hover:border-gold/50'
            )}
          >
            <Bitcoin className={cn(
              'h-5 w-5',
              selectedMethod === 'crypto' ? 'text-gold' : 'text-foreground/60'
            )} />
            <span className="text-xs tracking-wider">Crypto</span>
          </button>
        </div>
      </div>

      {/* Buy Button */}
      <button
        onClick={handlePurchase}
        disabled={isProcessing}
        className={cn(
          'w-full py-4 bg-foreground text-background text-sm tracking-widest uppercase transition-all duration-300',
          'hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      >
        {isProcessing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
            Processing...
          </span>
        ) : (
          `Buy Now - ${formatPrice(artwork.price)}`
        )}
      </button>

      {/* Secure Payment Note */}
      <p className="text-center text-xs text-foreground/40">
        Secure payment processing. Free worldwide shipping & insurance included.
      </p>
    </div>
  )
}
