import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Plus, Download, Upload, CreditCard } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";

const mockWithholdingsData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    type: "工会会费",
    amount: 50,
    description: "月度工会会费",
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    type: "商业保险",
    amount: 300,
    description: "补充医疗保险",
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    type: "企业年金",
    amount: 500,
    description: "企业年金个人部分",
  },
  {
    employeeId: "EMP005",
    name: "钱七",
    department: "技术部",
    type: "借款还款",
    amount: 1000,
    description: "个人借款分期还款",
  },
];

export function OtherWithholdingsManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalWithholdings = mockWithholdingsData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const typeStats: Record<string, number> = {};
  mockWithholdingsData.forEach((item) => {
    typeStats[item.type] = (typeStats[item.type] || 0) + item.amount;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">其他代扣管理</h1>
          <p className="text-gray-500 mt-1">管理员工委托代扣项目（工会、保险等）</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            批量导入
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出数据
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                新增代扣
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增其他代扣</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>员工</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择员工" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emp1">张三 - EMP001</SelectItem>
                      <SelectItem value="emp2">李四 - EMP002</SelectItem>
                      <SelectItem value="emp3">王五 - EMP003</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>月份</Label>
                  <Input type="month" defaultValue="2024-03" />
                </div>
                <div className="space-y-2">
                  <Label>代扣类型</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="union">工会会费</SelectItem>
                      <SelectItem value="insurance">商业保险</SelectItem>
                      <SelectItem value="annuity">企业年金</SelectItem>
                      <SelectItem value="loan">借款还款</SelectItem>
                      <SelectItem value="other">其他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>金额</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>说明</Label>
                  <Input placeholder="请输入说明" />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline">取消</Button>
                <Button>确认添加</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">总代扣金额</p>
                <p className="text-2xl font-bold text-purple-600">
                  ¥{totalWithholdings.toLocaleString()}
                </p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">代扣人次</p>
            <p className="text-2xl font-bold text-blue-600">
              {mockWithholdingsData.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">人均代扣</p>
            <p className="text-2xl font-bold text-green-600">
              ¥
              {(
                totalWithholdings /
                new Set(mockWithholdingsData.map((d) => d.employeeId)).size
              ).toFixed(0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">代扣类型数</p>
            <p className="text-2xl font-bold text-orange-600">
              {Object.keys(typeStats).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>代扣明细</CardTitle>
            <div className="flex gap-3">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-03">2024年3月</SelectItem>
                  <SelectItem value="2024-02">2024年2月</SelectItem>
                  <SelectItem value="2024-01">2024年1月</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>员工编号</TableHead>
                <TableHead>姓名</TableHead>
                <TableHead>部门</TableHead>
                <TableHead>代扣类型</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>说明</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockWithholdingsData.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-sm">
                      {record.type}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-purple-600">
                    -¥{record.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-gray-500">{record.description}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        编辑
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        删除
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>代扣类型统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(typeStats).map(([type, amount]) => (
              <div
                key={type}
                className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4"
              >
                <p className="text-sm text-purple-700 mb-1">{type}</p>
                <p className="text-2xl font-bold text-purple-900">
                  ¥{amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>代扣项目说明</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-medium text-blue-900 mb-2">工会会费</p>
              <p className="text-sm text-blue-700">
                工会会员每月缴纳的会费，通常为工资总额的0.5%或固定金额
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="font-medium text-green-900 mb-2">商业保险</p>
              <p className="text-sm text-green-700">
                公司为员工购买的补充医疗保险、意外险等，个人需承担部分保费
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="font-medium text-purple-900 mb-2">企业年金</p>
              <p className="text-sm text-purple-700">
                企业年金计划中个人缴纳部分，通常为工资的一定比例
              </p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="font-medium text-orange-900 mb-2">借款还款</p>
              <p className="text-sm text-orange-700">
                员工向公司借款后，按约定分期从工资中扣除还款
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
            <p className="font-medium text-yellow-900 mb-2">ℹ️ 代扣说明</p>
            <p className="text-sm text-yellow-700">
              代扣项目均需员工本人书面授权同意，公司才能从工资中代扣。代扣金额需在税前扣除，部分项目（如企业年金）可享受税收优惠。所有代扣项目应有明确的用途和去向记录。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
