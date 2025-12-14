import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { Input } from '../../components/ui/Input'

// DEMO DATA
const DEMO_INVENTORY = [
  { id: '1', name: 'Tavuk Eti', currentStock: 15, minStock: 20, unit: 'kg', category: 'Et' },
  { id: '2', name: 'Kıyma', currentStock: 25, minStock: 30, unit: 'kg', category: 'Et' },
  { id: '3', name: 'Domates', currentStock: 8, minStock: 15, unit: 'kg', category: 'Sebze' },
  { id: '4', name: 'Soğan', currentStock: 12, minStock: 10, unit: 'kg', category: 'Sebze' },
  { id: '5', name: 'Hamur', currentStock: 5, minStock: 10, unit: 'kg', category: 'Unlu Mamül' },
  { id: '6', name: 'Ayran', currentStock: 0, minStock: 20, unit: 'lt', category: 'İçecek' },
]

export function AdminInventoryPage() {
  const [inventory, setInventory] = useState(DEMO_INVENTORY)
  
  const updateStock = (id: string, value: number) => {
    setInventory((items) =>
      items.map((item) =>
        item.id === id ? { ...item, currentStock: Math.max(0, value) } : item
      )
    )
  }
  
  const isLowStock = (item: typeof DEMO_INVENTORY[0]) => {
    return item.currentStock < item.minStock
  }
  
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-text">Stok Yönetimi</h1>
          <p className="text-muted">Mevcut stok durumunu görüntüleyin ve güncelleyin</p>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Ürün Adı</TableCell>
                <TableCell header>Kategori</TableCell>
                <TableCell header>Mevcut Stok</TableCell>
                <TableCell header>Min. Stok</TableCell>
                <TableCell header>Birim</TableCell>
                <TableCell header>Durum</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.currentStock}
                      onChange={(e) => updateStock(item.id, parseInt(e.target.value) || 0)}
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>{item.minStock}</TableCell>
                  <TableCell>{item.unit}</TableCell>
                  <TableCell>
                    {isLowStock(item) ? (
                      <Badge variant="danger">Düşük Stok</Badge>
                    ) : (
                      <Badge variant="success">Yeterli</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
        
        <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <p className="text-sm text-warning">
            ⚠️ Not: Değişiklikler sadece UI'da görünür. Backend entegrasyonu ile kalıcı hale gelecek.
          </p>
        </div>
      </div>
    </AdminLayout>
  )
}

