'use client';

import { DollarSign, AlertTriangle, ShoppingCart, Warehouse, BarChart as BarChartIcon } from 'lucide-react';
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { BarChart, CartesianGrid, XAxis, YAxis, Bar, Tooltip } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { kpiData, alerts, recentOrders, productPerformance } from '@/lib/data';

const chartConfig = {
  'Sell-In': {
    label: 'Sell-In',
    color: 'hsl(var(--chart-1))',
  },
  'Sell-Out': {
    label: 'Sell-Out',
    color: 'hsl(var(--chart-2))',
  },
} as const;

export default function DashboardPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <KpiCard
          title="Total Revenue"
          value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(kpiData.totalRevenue)}
          description="+20.1% from last month"
          Icon={DollarSign}
        />
        <KpiCard
          title="Sell-In Orders"
          value={`+${kpiData.ordersThisMonth}`}
          description="+18.1% from last month"
          Icon={ShoppingCart}
        />
        <KpiCard
          title="Inventory Value"
          value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(kpiData.inventoryValue)}
          description="Current on-hand stock value"
          Icon={Warehouse}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Stock Alerts</CardTitle>
            <CardDescription>Urgent inventory notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {alerts.slice(0, 3).map((alert) => (
              <Alert key={alert.id} variant={alert.type === 'Slow Moving' ? 'default' : 'destructive'}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>
                  {alert.type}: {alert.productName}
                </AlertTitle>
                <AlertDescription>{alert.message}</AlertDescription>
              </Alert>
            ))}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <BarChartIcon className="h-5 w-5 text-muted-foreground" />
              Product Performance
            </CardTitle>
            <CardDescription>Sell-in vs. Sell-out volume this period</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart data={productPerformance} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <Tooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="Sell-In" fill="var(--color-Sell-In)" radius={4} />
                <Bar dataKey="Sell-Out" fill="var(--color-Sell-Out)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Sell-In Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Retailer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <div className="font-medium">{order.retailer}</div>
                    <div className="text-sm text-muted-foreground">{order.date}</div>
                  </TableCell>
                  <TableCell>
                     <Badge 
                      variant={order.status === 'Cancelled' ? 'destructive' : order.status === 'Delivered' ? 'default' : 'secondary'}
                      className={`${order.status === 'Delivered' && 'bg-green-600 text-white'}`}
                      >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
