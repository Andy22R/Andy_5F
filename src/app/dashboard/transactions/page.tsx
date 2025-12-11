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
import { transactions } from '@/lib/mock-data';
import { ArrowLeftRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">Transaction History</h1>
        <p className="text-muted-foreground">
          Review all your recent account activity.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="h-5 w-5" />
            <CardTitle>All Transactions</CardTitle>
          </div>
          <CardDescription>
            A detailed record of your deposits and withdrawals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="hidden md:table-cell">{transaction.date}</TableCell>
                  <TableCell>
                    <div className="font-medium">{transaction.description}</div>
                    <div className="text-sm text-muted-foreground md:hidden">{transaction.date}</div>
                    </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        transaction.type === 'Credit'
                          ? 'border-primary text-primary'
                          : 'border-destructive text-destructive'
                      )}
                    >
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      'text-right font-mono',
                      transaction.type === 'Credit'
                        ? 'text-primary'
                        : 'text-destructive'
                    )}
                  >
                    {transaction.type === 'Credit' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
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
