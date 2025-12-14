import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { Drawer } from '../../components/ui/Drawer'
import { formatPrice, formatDate } from '../../lib/utils'

// DEMO DATA
const DEMO_ORDERS = [
  {
    id: '12345',
    customer: 'Masa 5',
    items: [{ name: 'Tavuk Şiş', quantity: 2 }, { name: 'Lahmacun', quantity: 1 }],
    total: 200,
    status: 'preparing',
    createdAt: new Date(),
    estimatedTime: 15,
  },
  {
    id: '12346',
    customer: 'Masa 12',
    items: [{ name: 'Adana Kebap', quantity: 1 }],
    total: 150,
    status: 'ready',
    createdAt: new Date(Date.now() - 8 * 60000),
    estimatedTime: 0,
  },
  {
    id: '12347',
    customer: 'Paket',
    items: [{ name: 'Mantı', quantity: 1 }],
    total: 85,
    status: 'received',
    createdAt: new Date(Date.now() - 12 * 60000),
    estimatedTime: 20,
  },
]

type OrderStatus = 'received' | 'preparing' | 'ready'

export function AdminOrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | 'all'>('all')
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  
  const filteredOrders = DEMO_ORDERS.filter(
    (order) => selectedStatus === 'all' || order.status === selectedStatus
  )
  
  const order = DEMO_ORDERS.find((o) => o.id === selectedOrder)
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <Badge variant="success">Hazır</Badge>
      case 'preparing':
        return <Badge variant="warning">Hazırlanıyor</Badge>
      default:
        return <Badge variant="info">Alındı</Badge>
    }
  }
  
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text">Siparişler</h1>
            <p className="text-muted">Tüm siparişleri görüntüleyin ve yönetin</p>
          </div>
        </div>
        
        {/* Filters */}
        <Card>
          <div className="flex gap-2 flex-wrap">
            {(['all', 'received', 'preparing', 'ready'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`
                  px-4 py-2 rounded-lg transition-colors
                  ${selectedStatus === status
                    ? 'bg-primary text-white'
                    : 'bg-bg text-muted hover:bg-surface'
                  }
                `}
              >
                {status === 'all' ? 'Tümü' : status === 'received' ? 'Alındı' : status === 'preparing' ? 'Hazırlanıyor' : 'Hazır'}
              </button>
            ))}
          </div>
        </Card>
        
        {/* Orders Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Sipariş No</TableCell>
                <TableCell header>Müşteri</TableCell>
                <TableCell header>Ürünler</TableCell>
                <TableCell header>Toplam</TableCell>
                <TableCell header>Durum</TableCell>
                <TableCell header>Tarih</TableCell>
                <TableCell header>İşlem</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>#{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>
                    {order.items.map((item, i) => (
                      <span key={i} className="text-sm">
                        {item.name} x{item.quantity}
                        {i < order.items.length - 1 && ', '}
                      </span>
                    ))}
                  </TableCell>
                  <TableCell>{formatPrice(order.total)}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{formatDate(order.createdAt)}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedOrder(order.id)}
                    >
                      Detay
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>
      
      {/* Order Detail Drawer */}
      <Drawer
        isOpen={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        title={`Sipariş #${selectedOrder}`}
        position="right"
      >
        {order && (
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Müşteri:</span>
                <span className="font-semibold">{order.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Durum:</span>
                {getStatusBadge(order.status)}
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tarih:</span>
                <span>{formatDate(order.createdAt)}</span>
              </div>
            </div>
            
            <div className="border-t border-border pt-4">
              <h3 className="font-semibold mb-3">Ürünler</h3>
              <div className="space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between p-2 bg-bg rounded">
                    <span>{item.name}</span>
                    <span className="font-semibold">x{item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Toplam:</span>
                <span className="text-primary">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </AdminLayout>
  )
}

