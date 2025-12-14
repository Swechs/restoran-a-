import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { formatPrice } from '../../lib/utils'

// DEMO DATA
const DEMO_STATS = {
  todayOrders: 47,
  avgPrepTime: 18,
  lowStockAlerts: 3,
  revenue: 8450,
}

const DEMO_RECENT_ORDERS = [
  { id: '12345', customer: 'Masa 5', total: 200, status: 'preparing', time: '5 dk önce' },
  { id: '12346', customer: 'Masa 12', total: 150, status: 'ready', time: '8 dk önce' },
  { id: '12347', customer: 'Paket', total: 85, status: 'received', time: '12 dk önce' },
  { id: '12348', customer: 'Masa 3', total: 320, status: 'preparing', time: '15 dk önce' },
]

export function AdminDashboardPage() {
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
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600">Genel bakış ve metrikler</p>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Bugünkü Sipariş</p>
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <span className="text-xl">📦</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-slate-900">{DEMO_STATS.todayOrders}</p>
              <p className="text-xs text-green-600 font-medium">+12% dün ile karşılaştırıldığında</p>
            </div>
          </Card>
          
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Ortalama Hazırlık Süresi</p>
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <span className="text-xl">⏱️</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-slate-900">{DEMO_STATS.avgPrepTime} <span className="text-xl">dk</span></p>
              <p className="text-xs text-green-600 font-medium">-2 dk iyileşme</p>
            </div>
          </Card>
          
          <Card className="hover-lift border-red-200 bg-red-50/50">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-red-700">Düşük Stok Uyarısı</p>
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                  <span className="text-xl">⚠️</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-red-600">{DEMO_STATS.lowStockAlerts}</p>
              <p className="text-xs text-red-600 font-medium">Acil müdahale gerekli</p>
            </div>
          </Card>
          
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Bugünkü Gelir</p>
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-primary">{formatPrice(DEMO_STATS.revenue)}</p>
              <p className="text-xs text-green-600 font-medium">+8% artış</p>
            </div>
          </Card>
        </div>
        
        {/* Recent Orders */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Son Siparişler</h2>
            <p className="text-sm text-slate-600 mt-1">Gerçek zamanlı sipariş takibi</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Sipariş No</TableCell>
                <TableCell header>Müşteri</TableCell>
                <TableCell header>Toplam</TableCell>
                <TableCell header>Durum</TableCell>
                <TableCell header>Zaman</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {DEMO_RECENT_ORDERS.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>#{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{formatPrice(order.total)}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{order.time}</TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
        
        {/* Alerts */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Uyarılar</h2>
            <p className="text-sm text-slate-600 mt-1">Stok uyarılarıyla kaybı azalt.</p>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <span>⚠️</span>
                </div>
                <p className="text-sm font-medium text-red-700">
                  3 ürün stokta kritik seviyede
                </p>
              </div>
            </div>
            <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <span>⏱️</span>
                </div>
                <p className="text-sm font-medium text-amber-700">
                  Sipariş #12345 hazırlık süresi uzuyor
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}

