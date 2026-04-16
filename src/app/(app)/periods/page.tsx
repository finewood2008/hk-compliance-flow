'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Filter } from 'lucide-react'

const stages = ['确认账期', '统计流水', '确认报价', '收款下单', '做账', '审计', '报税']

const periods = [
  {
    company: '恒大科技有限公司',
    period: '2025-04-01 至 2026-03-31',
    currentStage: 0,
    status: '未开始',
  },
  {
    company: '星辰贸易有限公司',
    period: '2025-01-01 至 2025-12-31',
    currentStage: 2,
    status: '进行中',
  },
  {
    company: '海港物流有限公司',
    period: '2024-07-01 至 2025-06-30',
    currentStage: 4,
    status: '进行中',
  },
  {
    company: '环球电子有限公司',
    period: '2024-10-01 至 2025-09-30',
    currentStage: 5,
    status: '进行中',
  },
  {
    company: '创新科技有限公司',
    period: '2025-01-01 至 2025-12-31',
    currentStage: 1,
    status: '进行中',
  },
  {
    company: '东方发展有限公司',
    period: '2024-07-01 至 2025-06-30',
    currentStage: 6,
    status: '已完成',
  },
]

const yearOptions = ['2025', '2024', '全部']
const statusOptions = ['全部', '未开始', '进行中', '已完成']

export default function PeriodsPage() {
  const [selectedYear, setSelectedYear] = useState('2025')
  const [selectedStatus, setSelectedStatus] = useState('全部')

  const filtered = periods.filter((p) => {
    const matchesStatus = selectedStatus === '全部' || p.status === selectedStatus
    return matchesStatus
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">合规周期管理</h1>
        <p className="text-sm text-slate-500 mt-1">跟踪每个客户的合规进度</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-sm text-slate-600">年度:</span>
          <div className="flex gap-1">
            {yearOptions.map((year) => (
              <Button
                key={year}
                variant={selectedYear === year ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedYear(year)}
              >
                {year}
              </Button>
            ))}
          </div>
        </div>
        <div className="w-px h-6 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">状态:</span>
          <div className="flex gap-1">
            {statusOptions.map((status) => (
              <Button
                key={status}
                variant={selectedStatus === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Period Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((item, index) => {
          const progress = Math.round(((item.currentStage + 1) / stages.length) * 100)
          return (
            <Card key={index}>
              <CardContent className="pt-2">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.company}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">账期: {item.period}</p>
                  </div>
                  <Badge
                    variant={
                      item.status === '已完成'
                        ? 'default'
                        : item.status === '进行中'
                        ? 'secondary'
                        : 'outline'
                    }
                  >
                    {item.status}
                  </Badge>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>当前阶段: {stages[item.currentStage]}</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>

                {/* Stage Indicators */}
                <div className="flex items-center gap-1 mt-3">
                  {stages.map((stage, stageIndex) => (
                    <div key={stageIndex} className="flex-1 text-center">
                      <div
                        className={`text-[10px] leading-tight py-1 px-0.5 rounded ${
                          stageIndex < item.currentStage
                            ? 'bg-blue-100 text-blue-700'
                            : stageIndex === item.currentStage
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {stage}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
