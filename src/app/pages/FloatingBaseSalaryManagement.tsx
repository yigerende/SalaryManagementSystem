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
import { Plus, Download, Upload, Settings, TrendingUp } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Badge } from "@/app/components/ui/badge";

const mockFloatingSalaryData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    totalAdjustment: 500,
    baseSalary: 125,
    positionSalary: 125,
    allowance: 125,
    performanceSalary: 125,
    effectiveDate: "2024-03-01",
    reason: "晋升调薪",
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    totalAdjustment: -200,
    baseSalary: -50,
    positionSalary: -50,
    allowance: -50,
    performanceSalary: -50,
    effectiveDate: "2024-03-01",
    reason: "绩效调整",
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    totalAdjustment: 300,
    baseSalary: 75,
    positionSalary: 75,
    allowance: 75,
    performanceSalary: 75,
    effectiveDate: "2024-03-15",
    reason: "年度调薪",
  },
];

export function FloatingBaseSalaryManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalAdjustments = mockFloatingSalaryData.reduce(
    (sum, item) => sum + item.totalAdjustment,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">浮动底薪管理</h1>
          <p className="text-gray-500 mt-1">管理员工底薪调整及分配到各项组成</p>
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
                新增调薪
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>新增底薪调整</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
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
                    <Label>生效日期</Label>
                    <Input type="date" defaultValue="2024-03-01" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>调整总额</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="text-lg font-medium"
                  />
                  <p className="text-sm text-gray-500">
                    输入正数为加薪，负数为减薪（将自动平均分配到各项组成）
                  </p>
                </div>

                <div className="border-t pt-4">
                  <p className="font-medium mb-3">分配到各项底薪组成（自动计算）</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>基本工资调整</Label>
                      <Input type="number" placeholder="0.00" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>岗位工资调整</Label>
                      <Input type="number" placeholder="0.00" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>各项津贴调整</Label>
                      <Input type="number" placeholder="0.00" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>绩效工资调整</Label>
                      <Input type="number" placeholder="0.00" disabled />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>调薪原因</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择原因" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="promotion">晋升调薪</SelectItem>
                      <SelectItem value="annual">年度调薪</SelectItem>
                      <SelectItem value="performance">绩效调整</SelectItem>
                      <SelectItem value="market">市场调薪</SelectItem>
                      <SelectItem value="other">其他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline">取消</Button>
                <Button>确认调整</Button>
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
                <p className="text-sm text-gray-600 mb-1">总调整金额</p>
                <p
                  className={`text-2xl font-bold ${
                    totalAdjustments >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {totalAdjustments >= 0 ? "+" : ""}¥{totalAdjustments.toLocaleString()}
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">调薪人数</p>
            <p className="text-2xl font-bold text-blue-600">
              {mockFloatingSalaryData.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">本月加薪人数</p>
            <p className="text-2xl font-bold text-green-600">
              {mockFloatingSalaryData.filter((d) => d.totalAdjustment > 0).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">本月减薪人数</p>
            <p className="text-2xl font-bold text-red-600">
              {mockFloatingSalaryData.filter((d) => d.totalAdjustment < 0).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>底薪调整记录</CardTitle>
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
                <TableHead>调整总额</TableHead>
                <TableHead>基本工资</TableHead>
                <TableHead>岗位工资</TableHead>
                <TableHead>各项津贴</TableHead>
                <TableHead>绩效工资</TableHead>
                <TableHead>生效日期</TableHead>
                <TableHead>原因</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockFloatingSalaryData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <span
                      className={`font-bold ${
                        record.totalAdjustment >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {record.totalAdjustment >= 0 ? "+" : ""}¥
                      {record.totalAdjustment.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell
                    className={
                      record.baseSalary >= 0 ? "text-green-600" : "text-red-600"
                    }
                  >
                    {record.baseSalary >= 0 ? "+" : ""}¥{record.baseSalary}
                  </TableCell>
                  <TableCell
                    className={
                      record.positionSalary >= 0 ? "text-green-600" : "text-red-600"
                    }
                  >
                    {record.positionSalary >= 0 ? "+" : ""}¥{record.positionSalary}
                  </TableCell>
                  <TableCell
                    className={
                      record.allowance >= 0 ? "text-green-600" : "text-red-600"
                    }
                  >
                    {record.allowance >= 0 ? "+" : ""}¥{record.allowance}
                  </TableCell>
                  <TableCell
                    className={
                      record.performanceSalary >= 0 ? "text-green-600" : "text-red-600"
                    }
                  >
                    {record.performanceSalary >= 0 ? "+" : ""}¥
                    {record.performanceSalary}
                  </TableCell>
                  <TableCell>{record.effectiveDate}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {record.reason}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>底薪组成说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="font-medium text-blue-900">基本工资</p>
                <p className="text-sm text-blue-700 mt-1">
                  员工的基础工资，通常占底薪的40-50%
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="font-medium text-green-900">岗位工资</p>
                <p className="text-sm text-green-700 mt-1">
                  根据岗位性质和职责确定，通常占底薪的20-30%
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <p className="font-medium text-purple-900">各项津贴</p>
                <p className="text-sm text-purple-700 mt-1">
                  包括工龄津贴、学历津贴等，通常占底薪的10-20%
                </p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="font-medium text-orange-900">绩效工资</p>
                <p className="text-sm text-orange-700 mt-1">
                  与绩效挂钩的工资部分，通常占底薪的20-30%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>调薪规则说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 space-y-3">
              <div>
                <p className="font-medium text-yellow-900">自动分配规则</p>
                <p className="text-sm text-yellow-700 mt-1">
                  当输入调整总额后，系统会自动将金额平均分配到四项底薪组成中（各占25%）
                </p>
              </div>
              <div>
                <p className="font-medium text-yellow-900">分配示例</p>
                <p className="text-sm text-yellow-700 mt-1">
                  如果调薪+400元，则：
                </p>
                <ul className="text-sm text-yellow-700 list-disc list-inside mt-1">
                  <li>基本工资 +100元</li>
                  <li>岗位工资 +100元</li>
                  <li>各项津贴 +100元</li>
                  <li>绩效工资 +100元</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-yellow-900">生效时间</p>
                <p className="text-sm text-yellow-700 mt-1">
                  调整将从指定的生效日期开始计入工资计算，当月按天数折算
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
