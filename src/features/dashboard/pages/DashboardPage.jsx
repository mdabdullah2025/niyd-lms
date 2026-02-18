import PageHeader from '../../../components/layout/PageHeader';
import { Card } from '../../../components/ui';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="NIYD Library Management System"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900">মোট বই</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">0</p>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900">মোট সদস্য</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">0</p>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900">ধার দেওয়া বই</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">0</p>
        </Card>
      </div>
    </div>
  );
}