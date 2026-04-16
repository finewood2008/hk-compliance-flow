'use client'

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Building, Users, FileText, BookOpen } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">系统设置</h1>
        <p className="text-sm text-slate-500 mt-1">管理事务所信息和系统配置</p>
      </div>

      <Tabs defaultValue="org">
        <TabsList>
          <TabsTrigger value="org">
            <Building className="w-4 h-4 mr-1" />
            事务所信息
          </TabsTrigger>
          <TabsTrigger value="team">
            <Users className="w-4 h-4 mr-1" />
            团队管理
          </TabsTrigger>
          <TabsTrigger value="templates">
            <FileText className="w-4 h-4 mr-1" />
            模板设置
          </TabsTrigger>
          <TabsTrigger value="coa">
            <BookOpen className="w-4 h-4 mr-1" />
            科目表
          </TabsTrigger>
        </TabsList>

        {/* Organization Info Tab */}
        <TabsContent value="org">
          <Card>
            <CardHeader>
              <CardTitle>事务所信息</CardTitle>
              <CardDescription>管理您的会计师事务所基本信息</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                <div className="space-y-2">
                  <Label htmlFor="orgName">事务所名称</Label>
                  <Input id="orgName" defaultValue="信达会计师事务所有限公司" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license">执业牌照号</Label>
                  <Input id="license" defaultValue="CPA-HK-20180456" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="address">办公地址</Label>
                  <Input id="address" defaultValue="香港中环皇后大道中18号新世界大厦28楼2801室" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">联系电话</Label>
                  <Input id="phone" defaultValue="+852 2845 6789" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">电子邮箱</Label>
                  <Input id="email" type="email" defaultValue="info@xinda-cpa.com.hk" />
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button>保存更改</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Management Tab */}
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>团队管理</CardTitle>
              <CardDescription>管理团队成员及权限分配</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: '张明', role: '合伙人', email: 'zhang.ming@xinda-cpa.com.hk' },
                  { name: '李华', role: '高级审计师', email: 'li.hua@xinda-cpa.com.hk' },
                  { name: '王芳', role: '审计师', email: 'wang.fang@xinda-cpa.com.hk' },
                  { name: '陈伟', role: '助理审计师', email: 'chen.wei@xinda-cpa.com.hk' },
                ].map((member, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                        {member.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{member.name}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded-md">
                      {member.role}
                    </span>
                  </div>
                ))}
                <div className="pt-2">
                  <Button variant="outline">
                    <Users className="w-4 h-4 mr-1" />
                    邀请成员
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>模板设置</CardTitle>
              <CardDescription>管理报表模板和文件模板</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500">模板管理功能即将上线，敬请期待。</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Chart of Accounts Tab */}
        <TabsContent value="coa">
          <Card>
            <CardHeader>
              <CardTitle>科目表</CardTitle>
              <CardDescription>管理标准会计科目表</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500">科目表管理功能即将上线，敬请期待。</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
