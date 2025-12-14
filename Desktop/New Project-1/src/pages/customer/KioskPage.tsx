import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Drawer } from '../../components/ui/Drawer'
import { Skeleton } from '../../components/ui/Skeleton'
import { EmptyState } from '../../components/ui/EmptyState'
import { Product } from '../../contracts/types'
import { formatPrice } from '../../lib/utils'

// DEMO DATA - Backend'den gelecek
const DEMO_RECOMMENDATIONS: Array<{
  id: string
  product: Product
  reason: string
  score: number
}> = [
  {
    id: '1',
    product: {
      id: 'p1',
      name: 'Tavuk Şiş',
      description: 'Özel baharatlarla marine edilmiş tavuk şiş',
      price: 85,
      category: 'Ana Yemek',
      tags: ['Popüler', 'Hızlı'],
      available: true,
    },
    reason: 'Bugün en çok tercih edilen yemek. Ortalama 15 dakikada hazır.',
    score: 0.95,
  },
  {
    id: '2',
    product: {
      id: 'p2',
      name: 'Lahmacun',
      description: 'İnce hamur üzerine özel karışım',
      price: 25,
      category: 'Fast Food',
      tags: ['Hızlı', 'Ekonomik'],
      available: true,
    },
    reason: 'Hızlı servis. Müşterilerimiz tarafından çok beğeniliyor.',
    score: 0.88,
  },
  {
    id: '3',
    product: {
      id: 'p3',
      name: 'Adana Kebap',
      description: 'Acılı kıyma ile hazırlanan özel kebap',
      price: 120,
      category: 'Ana Yemek',
      tags: ['Özel', 'Lezzetli'],
      available: true,
    },
    reason: 'Restoranımızın imza lezzeti. AI önerisi: %92 uyum.',
    score: 0.92,
  },
  {
    id: '4',
    product: {
      id: 'p4',
      name: 'Mantı',
      description: 'Ev yapımı mantı, yoğurt ve tereyağı ile',
      price: 65,
      category: 'Ana Yemek',
      tags: ['Geleneksel'],
      available: true,
    },
    reason: 'Bugünkü hava durumuna göre ideal seçim. Sıcak ve doyurucu.',
    score: 0.85,
  },
]

export function KioskPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null)
  
  const recommendation = DEMO_RECOMMENDATIONS.find((r) => r.id === selectedRecommendation)
  
  return (
    <CustomerLayout>
      <div className="container-standard space-y-12 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight">
              Hoş Geldiniz
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Size özel öneriler ve hızlı sipariş ile lezzetli bir deneyim sizi bekliyor
            </p>
            <p className="text-sm text-slate-500 max-w-xl mx-auto">
              Siparişi hızlandır, hatayı azalt.
            </p>
          </div>
          <div className="flex gap-4 justify-center pt-2">
            <Button size="lg" onClick={() => navigate('/menu')}>
              Menüyü Gör
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/voice')}>
              Sesli Sipariş
            </Button>
          </div>
        </div>
        
        {/* Recommendations Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-slate-900">
              AI Öneriler
            </h2>
            <Badge variant="info">Size Özel</Badge>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <Skeleton className="h-48 mb-4" />
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </Card>
              ))}
            </div>
          ) : DEMO_RECOMMENDATIONS.length === 0 ? (
            <EmptyState
              title="Henüz öneri yok"
              description="Menüyü görüntüleyerek sipariş verebilirsiniz"
              action={{ label: 'Menüyü Gör', onClick: () => navigate('/menu') }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEMO_RECOMMENDATIONS.map((rec) => (
                <Card key={rec.id} className="overflow-hidden hover-lift group">
                  <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    <span className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">🍽️</span>
                    <div className="absolute top-4 right-4 z-10">
                      <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg ring-2 ring-white" />
                    </div>
                    <div className="absolute bottom-4 right-4 z-10">
                      <div className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md">
                        <span className="text-lg font-bold text-primary">{formatPrice(rec.product.price)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-bold text-xl text-slate-900">{rec.product.name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{rec.product.description}</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {rec.product.tags.map((tag) => (
                        <Badge key={tag} variant="info">{tag}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedRecommendation(rec.id)}
                      >
                        Neden?
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => navigate('/menu')}
                      >
                        Sepete Ekle
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Why Drawer */}
      <Drawer
        isOpen={selectedRecommendation !== null}
        onClose={() => setSelectedRecommendation(null)}
        title="Neden bu yemek?"
      >
        {recommendation && (
          <div className="space-y-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl border border-blue-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Neden bu yemek?</h3>
                  <p className="text-slate-700 leading-relaxed">{recommendation.reason}</p>
                </div>
              </div>
            </div>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg text-slate-900">{recommendation.product.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{recommendation.product.description}</p>
                </div>
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(recommendation.product.price)}
                </span>
              </div>
            </Card>
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                setSelectedRecommendation(null)
                navigate('/menu')
              }}
            >
              Menüde Gör
            </Button>
          </div>
        )}
      </Drawer>
    </CustomerLayout>
  )
}

