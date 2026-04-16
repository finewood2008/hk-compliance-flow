'use client'

import { Upload, FileSpreadsheet, Eye, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'

const importedFiles = [
  {
    name: 'HSBC_202503_statement.csv',
    bank: '汇丰银行',
    account: '801-xxxxxx-838',
    transactions: 156,
    importTime: '2025-03-28 14:30',
    status: '已分类',
  },
  {
    name: 'BEA_202503_transactions.xlsx',
    bank: '东亚银行',
    account: '015-xxxxxx-201',
    transactions: 89,
    importTime: '2025-03-27 09:15',
    status: '处理中',
  },
  {
    name: 'BOC_202502_statement.pdf',
    bank: '中国银行(香港)',
    account: '012-xxxxxx-567',
    transactions: 234,
    importTime: '2025-03-25 16:45',
    status: '已分类',
  },
  {
    name: 'SCB_202502_export.csv',
    bank: '渣打银行',
    account: '447-xxxxxx-103',
    transactions: 67,
    importTime: '2025-03-24 11:20',
    status: '待处理',
  },
]

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case '已分类':
      return <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
    case '处理中':
      return <Clock className="w-3.5 h-3.5 text-amber-600" />
    default:
      return <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
  }
}

export default function BankPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">银行流水管理</h1>
        <p className="text-sm text-slate-500 mt-1">导入并分类银行对账单</p>
      </div>

      {/* Upload Area */}
      <Card>
        <CardContent className="pt-2">
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/30 transition-colors cursor-pointer">
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-slate-100">
                <Upload className="w-7 h-7 text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">点击或拖拽文件到此处上传</p>
                <p className="text-xs text-slate-500 mt-1">
                  支持格式: CSV, Excel (.xlsx), PDF &nbsp;|&nbsp; 最大文件大小: 10MB
                </p>
              </div>
              <Button variant="outline" size="sm">
                <FileSpreadsheet className="w-4 h-4 mr-1" />
                选择文件
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Imports */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">最近导入</h2>
        <div className="rounded-xl border border-slate-200 bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>文件名</TableHead>
                <TableHead>银行</TableHead>
                <TableHead>账户</TableHead>
                <TableHead className="text-right">交易笔数</TableHead>
                <TableHead>导入时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {importedFiles.map((file, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium text-slate-900">{file.name}</TableCell>
                  <TableCell className="text-slate-600">{file.bank}</TableCell>
                  <TableCell className="text-slate-600 font-mono text-xs">{file.account}</TableCell>
                  <TableCell className="text-right text-slate-600">{file.transactions}</TableCell>
                  <TableCell className="text-slate-500 text-xs">{file.importTime}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <StatusIcon status={file.status} />
                      <span className="text-sm text-slate-600">{file.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {file.status === '已分类' && (
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        AI 分类结果
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
