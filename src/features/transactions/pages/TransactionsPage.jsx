import PageHeader from '../../../components/layout/PageHeader';
import { Card } from '../../../components/ui';

export default function TransactionsPage() {
  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle="বই ধার ও ফেরতের সম্পূর্ণ তালিকা"
      />
      
      <Card className="p-6">
        <p className="text-gray-500 text-center py-8">
          🔄 Transactions Module শীঘ্রই আসছে...
        </p>
      </Card>
    </div>
  );
}