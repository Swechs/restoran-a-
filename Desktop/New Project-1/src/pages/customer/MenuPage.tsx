import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { EmptyState } from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { Product } from '../../contracts/types'
import { formatPrice } from '../../lib/utils'

// DEMO DATA - Backend'den gelecek
const DEMO_CATEGORIES = ['Tümü', 'Ana Yemek', 'Fast Food', 'Tatlı', 'İçecek']
const DEMO_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Tavuk Şiş',
    description: 'Özel baharatlarla marine edilmiş tavuk şiş, pilav ve salata ile',
    price: 85,
    category: 'Ana Yemek',
    tags: ['Popüler', 'Hızlı'],
    available: true,
    stock: 10,
  },
  {
    id: 'p2',
    name: 'Lahmacun',
    description: 'İnce hamur üzerine özel karışım, limon ve maydanoz ile',
    price: 25,
    category: 'Fast Food',
    tags: ['Hızlı', 'Ekonomik'],
    available: true,
    stock: 20,
  },
  {
    id: 'p3',
    name: 'Adana Kebap',
    description: 'Acılı kıyma ile hazırlanan özel kebap, közlenmiş biber ve soğan ile',
    price: 120,
    category: 'Ana Yemek',
    tags: ['Özel', 'Lezzetli'],
    available: true,
    stock: 5,
  },
  {
    id: 'p4',
    name: 'Mantı',
    description: 'Ev yapımı mantı, yoğurt ve tereyağı ile',
    price: 65,
    category: 'Ana Yemek',
    tags: ['Geleneksel'],
    available: true,
    stock: 8,
  },
  {
    id: 'p5',
    name: 'Baklava',
    description: 'Cevizli baklava, kaymak ile',
    price: 45,
    category: 'Tatlı',
    tags: ['Geleneksel'],
    available: true,
    stock: 15,
  },
  {
    id: 'p6',
    name: 'Ayran',
    description: 'Ev yapımı ayran',
    price: 15,
    category: 'İçecek',
    tags: [],
    available: false,
    stock: 0,
  },
]

export function MenuPage() {
  const navigate = useNavigate()
  const { toasts, showToast, removeToast, ToastContainer } = useToast()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tümü')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)
  
  const filteredProducts = useMemo(() => {
    return DEMO_PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'Tümü' || product.category === selectedCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])
  
  const handleAddToCart = () => {
    if (selectedProduct) {
      showToast(`${quantity} adet ${selectedProduct.name} sepete eklendi`, 'success')
      setSelectedProduct(null)
      setQuantity(1)
    }
  }
  
  return (
    <CustomerLayout>
      <div className="container-standard space-y-8 py-6">
        {/* Hero Bar */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Menü</h1>
              <p className="text-slate-600">Lezzetli yemeklerimizi keşfedin</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="success">Hızlı Servis</Badge>
              <Badge variant="info">Taze Ürünler</Badge>
            </div>
          </div>
        </Card>
        
        {/* Search */}
        <Input
          placeholder="Yemek ara..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          }
        />
        
        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {DEMO_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 font-medium
                ${selectedCategory === category
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <EmptyState
            title="Ürün bulunamadı"
            description="Arama kriterlerinizi değiştirerek tekrar deneyin"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="overflow-hidden hover-lift group relative"
              >
                {!product.available && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-2xl">
                    <Badge variant="danger" className="text-base px-4 py-2">Stokta Yok</Badge>
                  </div>
                )}
                <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">🍽️</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl text-slate-900">{product.name}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{product.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProduct(product)
                        }}
                      >
                        Detay
                      </Button>
                      <Button
                        size="sm"
                        disabled={!product.available}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProduct(product)
                        }}
                      >
                        Sepete Ekle
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
      
      {/* Product Detail Modal */}
      <Modal
        isOpen={selectedProduct !== null}
        onClose={() => {
          setSelectedProduct(null)
          setQuantity(1)
        }}
        title={selectedProduct?.name}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedProduct(null)}>
              İptal
            </Button>
            <Button
              disabled={!selectedProduct?.available}
              onClick={handleAddToCart}
            >
              Sepete Ekle
            </Button>
          </>
        }
      >
        {selectedProduct && (
          <div className="space-y-6">
            <div className="relative h-64 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <span className="text-8xl relative z-10">🍽️</span>
            </div>
            <div className="space-y-4">
              <p className="text-slate-700 leading-relaxed">{selectedProduct.description}</p>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedProduct.tags.map((tag) => (
                  <Badge key={tag} variant="info">{tag}</Badge>
                ))}
              </div>
              {!selectedProduct.available && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Bu ürün şu anda stokta bulunmamaktadır.</span>
                  </div>
                </div>
              )}
              <Card className="bg-gradient-to-br from-slate-50 to-white">
                <div className="flex items-center justify-between">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-900">Adet</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold text-slate-900 w-12 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-1">Toplam</p>
                    <p className="text-3xl font-bold text-primary">
                      {formatPrice(selectedProduct.price * quantity)}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </Modal>
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </CustomerLayout>
  )
}

