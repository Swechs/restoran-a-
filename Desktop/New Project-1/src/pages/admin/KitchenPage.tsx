import { useState } from 'react'
import { KitchenLayout } from '../../components/layout/KitchenLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatPrice } from '../../lib/utils'

// DEMO DATA
const DEMO_KITCHEN_ORDERS = [
  {
    id: '12345',
    table: 'Masa 5',
    items: [{ name: 'Tavuk Şiş', quantity: 2 }, { name: 'Lahmacun', quantity: 1 }],
    total: 200,
    status: 'new',
    time: '2 dk önce',
  },
  {
    id: '12346',
    table: 'Masa 12',
    items: [{ name: 'Adana Kebap', quantity: 1 }],
    total: 150,
    status: 'preparing',
    time: '8 dk önce',
  },
  {
    id: '12347',
    table: 'Paket',
    items: [{ name: 'Mantı', quantity: 1 }],
    total: 85,
    status: 'preparing',
    time: '12 dk önce',
  },
  {
    id: '12348',
    table: 'Masa 3',
    items: [{ name: 'Tavuk Şiş', quantity: 3 }, { name: 'Ayran', quantity: 2 }],
    total: 285,
    status: 'ready',
    time: '15 dk önce',
  },
]

type KitchenStatus = 'new' | 'preparing' | 'ready'

export function KitchenPage() {
  const [orders, setOrders] = useState(DEMO_KITCHEN_ORDERS)
  
  const updateStatus = (orderId: string, newStatus: KitchenStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }
  
  const getOrdersByStatus = (status: KitchenStatus) => {
    return orders.filter((order) => order.status === status)
  }
  
  const OrderCard = ({ order }: { order: typeof DEMO_KITCHEN_ORDERS[0] }) => (
    <Card className="bg-dark-surface border-dark-border">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-dark-text text-lg">#{order.id}</h3>
            <p className="text-sm text-muted">{order.table}</p>
          </div>
          <Badge
            variant={order.status === 'ready' ? 'success' : order.status === 'preparing' ? 'warning' : 'info'}
          >
            {order.status === 'new' ? 'Yeni' : order.status === 'preparing' ? 'Hazırlanıyor' : 'Hazır'}
          </Badge>
        </div>
        
        <div className="space-y-1 border-t border-dark-border pt-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-dark-text">{item.name}</span>
              <span className="text-muted">x{item.quantity}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-dark-border">
          <span className="text-sm text-muted">{order.time}</span>
          <span className="font-bold text-primary">{formatPrice(order.total)}</span>
        </div>
        
        <div className="flex gap-2 pt-2">
          {order.status === 'new' && (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => updateStatus(order.id, 'preparing')}
            >
              Başlat
            </Button>
          )}
          {order.status === 'preparing' && (
            <Button
              size="sm"
              variant="secondary"
              className="flex-1"
              onClick={() => updateStatus(order.id, 'ready')}
            >
              Hazır
            </Button>
          )}
          {order.status === 'ready' && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              disabled
            >
              Teslim Edildi
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
  
  return (
    <KitchenLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* New Orders */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Yeni Siparişler</h2>
            <Badge variant="info">{getOrdersByStatus('new').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('new').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('new').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Yeni sipariş yok
              </div>
            )}
          </div>
        </div>
        
        {/* Preparing */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Hazırlanıyor</h2>
            <Badge variant="warning">{getOrdersByStatus('preparing').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('preparing').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('preparing').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Hazırlanan sipariş yok
              </div>
            )}
          </div>
        </div>
        
        {/* Ready */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Hazır</h2>
            <Badge variant="success">{getOrdersByStatus('ready').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('ready').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('ready').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Hazır sipariş yok
              </div>
            )}
          </div>
        </div>
      </div>
    </KitchenLayout>
  )
}

