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
import { loanData } from '@/lib/mock-data';
import { Landmark } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function LoansPage() {
  const remainingBalance = loanData.loanAmount - loanData.amountPaid;
  const progressPercentage = (loanData.amountPaid / loanData.loanAmount) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">Loan Information</h1>
        <p className="text-muted-foreground">
          View your loan details and repayment schedule.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loan Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${loanData.loanAmount.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Total principal amount
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${loanData.amountPaid.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Towards principal and interest
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${remainingBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Excluding future interest
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${loanData.nextPaymentAmount.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Due on {loanData.nextPaymentDate}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Loan Progress</CardTitle>
        </CardHeader>
        <CardContent>
            <Progress value={progressPercentage} className="w-full" />
            <p className="text-sm text-center mt-2 text-muted-foreground">{progressPercentage.toFixed(2)}% paid off</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5" />
            <CardTitle>Repayment Schedule</CardTitle>
          </div>
          <CardDescription>
            Your history of loan repayments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loanData.repaymentSchedule.map((payment, index) => (
                <TableRow key={index}>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell className="text-right">
                    ${payment.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={
                        payment.status === 'Paid' ? 'outline' : 'secondary'
                      }
                      className={
                        payment.status === 'Paid'
                          ? 'border-primary/20 bg-primary/10 text-primary'
                          : ''
                      }
                    >
                      {payment.status}
                    </Badge>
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
