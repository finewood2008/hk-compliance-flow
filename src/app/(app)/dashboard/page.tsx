import { Building2, CalendarClock, Loader2, AlertTriangle, Clock, FileText, UserPlus, CheckCircle2, ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const stats = [
  { label: '客户总数', value: '128', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { label: '本月到期', value: '12', icon: CalendarClock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { label: '进行中', value: '34', icon: Loader2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  { label: '逾期预警', value: '3', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
]

const upcomingDeadlines = [
  { name: '恒大科技有限公司', yearEnd: '2025-03-31', status: '待确认', variant: 'outline' as const },
  { name: '星辰贸易有限公司', yearEnd: '2025-04-15', status: '进行中', variant: 'default' as const },
  { name: '海港物流有限公司', yearEnd: '2025-04-30', status: '待确认', variant: 'outline' as const },
  { name: '金融顾问有限公司', yearEnd: '2025-05-15', status: '逾期', variant: 'destructive' as const },
  { name: '环球电子有限公司', yearEnd: '2025-05-31', status: '进行中', variant: 'default' as const },
]

const recentActivities = [
  { action: '新增客户', detail: '添加了「创新科技有限公司」', time: '10 分钟前', icon: UserPlus },
  { action: '完成审计', detail: '「星辰贸易有限公司」2024年度审计已完成', time: '1 小时前', icon: CheckCircle2 },
  { action: '生成报表', detail: '「海港物流有限公司」利润表已生成', time: '2 小时前', icon: FileText },
  { action: '账期确认', detail: '「金融顾问有限公司」已确认 2025 年度账期', time: '3 小时前', icon: Clock },
  { action: '银行导入', detail: '导入了汇丰银行 2025年3月对账单', time: '昨天', icon: ArrowRight },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">控制台</h1>
        <p className="text-sm text-slate-500 mt-1">欢迎回来，以下是您的业务概览</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="pt-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Bottom Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle>近期到期</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingDeadlines.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">年结日: {item.yearEnd}</p>
                  </div>
                  <Badge variant={item.variant}>{item.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100">
                        <Icon className="w-4 h-4 text-slate-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{activity.detail}</p>
                    </div>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
