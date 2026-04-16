import { FileBarChart, TrendingUp, DollarSign, FileText } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const reportTypes = [
  {
    title: '资产负债表',
    subtitle: 'Balance Sheet',
    description: '展示公司在特定日期的财务状况，包括资产、负债和股东权益。',
    icon: FileBarChart,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    title: '损益表',
    subtitle: 'Profit & Loss',
    description: '汇总公司在特定期间内的收入、成本和费用，反映经营成果。',
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    title: '现金流量表',
    subtitle: 'Cash Flow Statement',
    description: '记录公司现金流入和流出，分为经营、投资和筹资活动。',
    icon: DollarSign,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    title: '税务报告',
    subtitle: 'Tax Report',
    description: '根据香港税务条例生成利得税计算表及相关税务申报文件。',
    icon: FileText,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">报表中心</h1>
        <p className="text-sm text-slate-500 mt-1">选择报表类型，一键生成专业财务报告</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report) => {
          const Icon = report.icon
          return (
            <Card key={report.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${report.bg}`}>
                    <Icon className={`w-5 h-5 ${report.color}`} />
                  </div>
                  <div>
                    <CardTitle>{report.title}</CardTitle>
                    <CardDescription>{report.subtitle}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-slate-600 leading-relaxed">{report.description}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full">生成报表</Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
