import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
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
import { Plus, Download, Upload, DollarSign } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";

const mockCommissionData = [
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    salesAmount: 350000,
    commissionRate: 3,
    commission: 10500,
  },
  {
    employeeId: "EMP005",
    name: "钱七",
    department: "销售部",
    salesAmount: 280000,
    commissionRate: 3,
    commission: 8400,
  },
  {
    employeeId: "EMP008",
    name: "孙八",
    department: "销售部",
    salesAmount: 420000,
    commissionRate: 3.5,
    commission: 14700,
  },
  {
    employeeId: "EMP012",
    name: "周九",
    department: "销售部",
    salesAmount: 195000,
    commissionRate: 2.5,
    commission: 4875,
  },
];

export function CommissionManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalCommission = mockCommissionData.reduce(
    (sum, item) => sum + item.commission,
    0
  );
  const totalSales = mockCommissionData.reduce(
    (sum, item) => sum + item.salesAmount,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">提成管理</h1>
          <p className="text-gray-500 mt-1">管理销售提成及计算</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入提成
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出数据
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                新增提成
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增提成记录</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>员工</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择员工" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emp1">李四 - EMP002</SelectItem>
                      <SelectItem value="emp2">钱七 - EMP005</SelectItem>
                      <SelectItem value="emp3">孙八 - EMP008</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>月份</Label>
                  <Input type="month" defaultValue="2024-03" />
                </div>
                <div className="space-y-2">
                  <Label>销售金额</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>提成比例 (%)</Label>
                  <Input type="number" placeholder="0.00" step="0.1" />
                </div>
                <div className="space-y-2">
                  <Label>提成金额（自动计算）</Label>
                  <Input type="number" placeholder="0.00" disabled />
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
                <p className="text-sm text-gray-600 mb-1">总销售额</p>
                <p className="text-2xl font-bold text-gray-900">
                  ¥{totalSales.toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">总提成金额</p>
            <p className="text-2xl font-bold text-green-600">
              ¥{totalCommission.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">平均提成率</p>
            <p className="text-2xl font-bold text-purple-600">3.1%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">提成人数</p>
            <p className="text-2xl font-bold text-orange-600">
              {mockCommissionData.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>提成记录</CardTitle>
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
                <TableHead>销售金额</TableHead>
                <TableHead>提成比例</TableHead>
                <TableHead>提成金额</TableHead>
                <TableHead>占比</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCommissionData.map((record) => {
                const percentage = ((record.commission / totalCommission) * 100).toFixed(
                  1
                );
                return (
                  <TableRow key={record.employeeId}>
                    <TableCell className="font-medium">{record.employeeId}</TableCell>
                    <TableCell>{record.name}</TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell>¥{record.salesAmount.toLocaleString()}</TableCell>
                    <TableCell>{record.commissionRate}%</TableCell>
                    <TableCell className="font-medium text-green-600">
                      +¥{record.commission.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm">{percentage}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        编辑
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>提成计算规则</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-blue-900 mb-2">标准提成比例</p>
                <ul className="space-y-1 text-sm text-blue-700">
                  <li>• 销售额 &lt; 100,000：2%</li>
                  <li>• 销售额 100,000 - 300,000：3%</li>
                  <li>• 销售额 300,000 - 500,000：3.5%</li>
                  <li>• 销售额 &gt; 500,000：4%</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-blue-900 mb-2">计算公式</p>
                <p className="text-sm text-blue-700">
                  提成金额 = 销售金额 × 提成比例
                </p>
                <p className="text-sm text-blue-700 mt-2">
                  <strong>注意：</strong>提成金额计入工资总额，需要缴纳个税
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
