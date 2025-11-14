import { FileUp, BarChart2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ReportsPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Sell-Out Reports</CardTitle>
          <CardDescription>
            Import and process sales data from retailers to capture sell-out information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
             <div className="rounded-full border border-dashed p-4">
                <FileUp className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">Upload Sell-Out Data</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Drag and drop your CSV or Excel file here, or click to browse. This will process sales and returns to update inventory and generate insights.
            </p>
            <Button className="mt-4">
              <FileUp className="mr-2 h-4 w-4" /> Import Data
            </Button>
          </div>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon: Advanced Analytics</CardTitle>
          <CardDescription>
            Deeper insights into sell-out performance are under development.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8">
            <BarChart2 className="h-12 w-12" />
            <p>Drill-down reports, regional performance, and SKU-level sell-through rates will be available here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
