import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { inventory } from '@/lib/data';

export default function InventoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory & Stock</CardTitle>
        <CardDescription>
          Monitor current inventory levels and stock rotation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">On Hand</TableHead>
              <TableHead className="text-right">On Order</TableHead>
              <TableHead>Rotation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((product) => (
              <TableRow key={product.sku}>
                <TableCell>
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm text-muted-foreground">{product.sku}</div>
                </TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>
                  <Badge
                    variant={product.status === 'Out of Stock' ? 'destructive' : product.status === 'Low Stock' ? 'default' : 'secondary'}
                    className={`${product.status === 'Low Stock' && 'bg-amber-500 text-white hover:bg-amber-600'} ${product.status === 'In Stock' && 'bg-green-700 text-white hover:bg-green-800'}`}
                  >
                    {product.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{product.onHand}</TableCell>
                <TableCell className="text-right">{product.onOrder}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={(product.rotation / 120) * 100} className="h-2 w-[80px]" />
                    <span className="text-sm text-muted-foreground">{product.rotation}d</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
