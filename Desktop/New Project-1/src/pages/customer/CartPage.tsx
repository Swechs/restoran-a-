import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { EmptyState } from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { CartItem, Product } from '../../contracts/types'
import { formatPrice } from '../../lib/utils'

// DEMO DATA - Backend'den gelecek
const DEMO_CART_ITEMS: CartItem[] = [
  {
    productId: 'p1',
    product: {
      id: 'p1',
      name: 'Tavuk Şiş',
      description: 'Özel baharatlarla marine edilmiş tavuk şiş',
      price: 85,
      category: 'Ana Yemek',
      tags: ['Popüler'],
      available: true,
    },
    quantity: 2,
  },
  {
    productId: 'p2',
    product: {
      id: 'p2',
      name: 'Lahmacun',
      description: 'İnce hamur üzerine özel karışım',
      price: 25,
      category: 'Fast Food',
      tags: ['Hızlı'],
      available: true,
    },
    quantity: 1,
  },
]

const SERVICE_FEE = 5

export function CartPage() {
  const navigate = useNavigate()
  const { toasts, showToast, removeToast, ToastContainer } = useToast()
  const [cartItems, setCartItems] = useState<CartItem[]>(DEMO_CART_ITEMS)
  const [notes, setNotes] = useState('')
  
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const total = subtotal + SERVICE_FEE
  
  const updateQuantity = (productId: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }
  
  const removeItem = (productId: string) => {
    setCartItems((items) => items.filter((item) => item.productId !== productId))
    showToast('Ürün sepetten çıkarıldı', 'info')
  }
  
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      showToast('Sepetiniz boş', 'error')
      return
    }
    navigate('/order')
  }
  
  if (cartItems.length === 0) {
    return (
      <CustomerLayout cartCount={0}>
        <EmptyState
          title="Sepetiniz boş"
          description="Menüden ürün ekleyerek sipariş vermeye başlayın"
          action={{ label: 'Menüyü Gör', onClick: () => navigate('/menu') }}
        />
      </CustomerLayout>
    )
  }
  
  return (
    <CustomerLayout cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}>
      <div className="container-standard max-w-4xl space-y-8 py-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Sepetim</h1>
          <p className="text-slate-600">Siparişinizi gözden geçirin</p>
        </div>
        
        {/* Cart Items */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <Card key={item.productId} className="hover-lift">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <span className="text-4xl">🍽️</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-slate-900 mb-1">{item.product.name}</h3>
                      <p className="text-sm text-slate-600">{item.product.description}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors flex-shrink-0"
                      aria-label="Kaldır"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => updateQuantity(item.productId, -1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        −
                      </button>
                      <span className="text-xl font-bold text-slate-900 w-12 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, 1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* Notes */}
        <Card>
          <label className="text-sm font-semibold text-slate-900 mb-3 block">
            Not (Opsiyonel)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Örn: Az acılı olsun, yanında ekstra salata..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none transition-all"
            rows={3}
          />
        </Card>
        
        {/* Summary - Sticky */}
        <div className="sticky bottom-0 bg-white border-t-2 border-slate-200 p-6 rounded-t-2xl shadow-2xl backdrop-blur-sm">
          <Card className="border-0 shadow-none bg-gradient-to-br from-slate-50 to-white">
            <div className="space-y-4">
              <div className="flex justify-between text-slate-600">
                <span>Ara Toplam</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Servis Ücreti</span>
                <span className="font-medium">{formatPrice(SERVICE_FEE)}</span>
              </div>
              <div className="border-t-2 border-slate-200 pt-4 flex justify-between">
                <span className="text-xl font-bold text-slate-900">Toplam</span>
                <span className="text-2xl font-bold text-primary">{formatPrice(total)}</span>
              </div>
              <Button size="lg" className="w-full mt-2" onClick={handleCheckout}>
                Siparişi Onayla
              </Button>
            </div>
          </Card>
        </div>
      </div>
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </CustomerLayout>
  )
}

