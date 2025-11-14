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
import { deliveries } from '@/lib/data';

export default function DeliveriesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery Tracking</CardTitle>
        <CardDescription>
          Track product deliveries to retailers in real-time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Retailer</TableHead>
              <TableHead>Carrier</TableHead>
              <TableHead>Tracking #</TableHead>
              <TableHead>Est. Delivery</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliveries.map((delivery) => (
              <TableRow key={delivery.id}>
                <TableCell className="font-medium">{delivery.orderId}</TableCell>
                <TableCell>{delivery.retailer}</TableCell>
                <TableCell>{delivery.carrier}</TableCell>
                <TableCell>{delivery.trackingNumber}</TableCell>
                <TableCell>{delivery.estimatedDelivery}</TableCell>
                <TableCell>
                  <Badge 
                    variant={delivery.status === 'Delayed' ? 'destructive' : delivery.status === 'Delivered' ? 'default' : 'secondary'}
                    className={`${delivery.status === 'Delivered' && 'bg-green-700 text-white hover:bg-green-800'} ${delivery.status === 'In Transit' && 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {delivery.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
