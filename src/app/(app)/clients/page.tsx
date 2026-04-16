'use client'

import { useState } from 'react'
import { Search, Plus, MoreHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'

const clients = [
  { name: '恒大科技有限公司', cr: 'CR-2847561', yearEnd: '03-31', status: '活跃', owner: '张明' },
  { name: '星辰贸易有限公司', cr: 'CR-1938472', yearEnd: '12-31', status: '活跃', owner: '李华' },
  { name: '海港物流有限公司', cr: 'CR-3749182', yearEnd: '06-30', status: '活跃', owner: '王芳' },
  { name: '金融顾问有限公司', cr: 'CR-5029384', yearEnd: '03-31', status: '休眠', owner: '张明' },
  { name: '环球电子有限公司', cr: 'CR-6182734', yearEnd: '09-30', status: '活跃', owner: '陈伟' },
  { name: '创新科技有限公司', cr: 'CR-7293847', yearEnd: '12-31', status: '活跃', owner: '李华' },
  { name: '太平洋投资有限公司', cr: 'CR-8374920', yearEnd: '03-31', status: '休眠', owner: '王芳' },
  { name: '东方发展有限公司', cr: 'CR-9485037', yearEnd: '06-30', status: '活跃', owner: '陈伟' },
]

const filters = ['全部', '活跃', '休眠'] as const

export default function ClientsPage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<string>('全部')

  const filtered = clients.filter((c) => {
    const matchesSearch =
      search === '' ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.cr.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = activeFilter === '全部' || c.status === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">客户管理</h1>
          <p className="text-sm text-slate-500 mt-1">管理所有香港公司客户信息</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-1" />
          新增客户
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="搜索公司名称或CR号..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-1">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>公司名称</TableHead>
              <TableHead>CR号</TableHead>
              <TableHead>年结日</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>负责人</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((client, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium text-slate-900">{client.name}</TableCell>
                <TableCell className="text-slate-600">{client.cr}</TableCell>
                <TableCell className="text-slate-600">{client.yearEnd}</TableCell>
                <TableCell>
                  <Badge variant={client.status === '活跃' ? 'default' : 'secondary'}>
                    {client.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-slate-600">{client.owner}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon-sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
