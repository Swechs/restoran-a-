import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Stepper } from '../../components/ui/Stepper'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'

type OrderStatus = 'received' | 'preparing' | 'ready'

export function OrderPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<OrderStatus>('received')
  const [estimatedTime, setEstimatedTime] = useState(25)
  
  // DEMO: Auto-progress simulation
  useEffect(() => {
    const timers: NodeJS.Timeout[] = []
    
    if (status === 'received') {
      const timer1 = setTimeout(() => {
        setStatus('preparing')
        setEstimatedTime(15)
      }, 5000)
      timers.push(timer1)
    }
    
    if (status === 'preparing') {
      const timer2 = setTimeout(() => {
        setStatus('ready')
        setEstimatedTime(0)
      }, 10000)
      timers.push(timer2)
    }
    
    return () => timers.forEach(clearTimeout)
  }, [status])
  
  const steps = [
    { label: 'Alındı', status: status === 'received' ? 'current' : status === 'preparing' || status === 'ready' ? 'completed' : 'pending' as const },
    { label: 'Hazırlanıyor', status: status === 'preparing' ? 'current' : status === 'ready' ? 'completed' : status === 'received' ? 'pending' : 'pending' as const },
    { label: 'Hazır', status: status === 'ready' ? 'current' : 'pending' as const },
  ]
  
  const statusMessages = {
    received: 'Siparişiniz alındı ve mutfağa iletildi.',
    preparing: 'Siparişiniz mutfakta hazırlanıyor.',
    ready: 'Siparişiniz hazır! Lütfen gelip alabilirsiniz.',
  }
  
  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-text">Sipariş Durumu</h1>
          <p className="text-muted">Siparişinizin güncel durumunu takip edin</p>
        </div>
        
        {/* Stepper */}
        <Card>
          <Stepper steps={steps} />
        </Card>
        
        {/* Status Card */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-text">Sipariş #12345</h3>
                <p className="text-sm text-muted">{formatDate(new Date())}</p>
              </div>
              <Badge
                variant={
                  status === 'ready' ? 'success' : status === 'preparing' ? 'warning' : 'info'
                }
              >
                {status === 'received' && 'Alındı'}
                {status === 'preparing' && 'Hazırlanıyor'}
                {status === 'ready' && 'Hazır'}
              </Badge>
            </div>
            <div className="p-4 bg-bg rounded-lg">
              <p className="text-text">{statusMessages[status]}</p>
            </div>
            {estimatedTime > 0 && (
              <div className="flex items-center gap-2 text-warning">
                <span>⏱️</span>
                <span className="font-medium">
                  Tahmini hazırlık süresi: {estimatedTime} dakika
                </span>
              </div>
            )}
          </div>
        </Card>
        
        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => {
              // Navigate to kitchen view (would be modal or separate page)
              alert('Mutfak durumu görüntüleniyor...')
            }}
            className="flex-1"
          >
            Mutfak Durumunu Gör
          </Button>
          <Button onClick={() => navigate('/receipt')} className="flex-1">
            Fişi Gör
          </Button>
        </div>
      </div>
    </CustomerLayout>
  )
}

