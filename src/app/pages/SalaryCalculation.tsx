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
import { Calculator, Download, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Badge } from "@/app/components/ui/badge";
import { Separator } from "@/app/components/ui/separator";

const mockSalaryData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    // 底薪组成
    baseSalary: 15000,
    positionSalary: 3000,
    allowances: 1000,
    overtime: 800,
    performanceSalary: 2000,
    // 考勤
    actualDays: 22,
    requiredDays: 22,
    attendanceDeduction: 0,
    // 加项
    commission: 0,
    performanceBonus: 2000,
    otherAdditions: 200,
    // 扣项
    otherDeductions: 0,
    otherWithholdings: 50,
    // 五险一金
    socialSecurity: 1890,
    providentFund: 2160,
    // 个税
    tax: 995,
    // 应发和实发
    grossPay: 23000,
    netPay: 17905,
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    baseSalary: 12000,
    positionSalary: 2500,
    allowances: 800,
    overtime: 0,
    performanceSalary: 1500,
    actualDays: 20,
    requiredDays: 22,
    attendanceDeduction: 1545.45,
    commission: 10500,
    performanceBonus: 1000,
    otherAdditions: 500,
    otherDeductions: 150,
    otherWithholdings: 0,
    socialSecurity: 1522.5,
    providentFund: 1740,
    tax: 2246,
    grossPay: 26105,
    netPay: 18901.05,
  },
];

export function SalaryCalculation() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

  const totalGrossPay = mockSalaryData.reduce((sum, item) => sum + item.grossPay, 0);
  const totalNetPay = mockSalaryData.reduce((sum, item) => sum + item.netPay, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">薪资计算</h1>
          <p className="text-gray-500 mt-1">自动计算员工月度薪资及各项明细</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出薪资表
          </Button>
          <Button>
            <Calculator className="w-4 h-4 mr-2" />
            批量计算薪资
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">应发工资总额</p>
            <p className="text-2xl font-bold text-blue-600">
              ¥{totalGrossPay.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">实发工资总额</p>
            <p className="text-2xl font-bold text-green-600">
              ¥{totalNetPay.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">总扣款</p>
            <p className="text-2xl font-bold text-red-600">
              ¥{(totalGrossPay - totalNetPay).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">计算人数</p>
            <p className="text-2xl font-bold text-purple-600">
              {mockSalaryData.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>薪资计算结果</CardTitle>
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
                <TableHead>出勤天数</TableHead>
                <TableHead>底薪合计</TableHead>
                <TableHead>加项合计</TableHead>
                <TableHead>扣项合计</TableHead>
                <TableHead>应发工资</TableHead>
                <TableHead>实发工资</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSalaryData.map((record) => {
                const baseSalaryTotal =
                  record.baseSalary +
                  record.positionSalary +
                  record.allowances +
                  record.overtime +
                  record.performanceSalary;
                const additions =
                  record.commission + record.performanceBonus + record.otherAdditions;
                const deductions =
                  record.attendanceDeduction +
                  record.otherDeductions +
                  record.otherWithholdings +
                  record.socialSecurity +
                  record.providentFund +
                  record.tax;

                return (
                  <TableRow key={record.employeeId}>
                    <TableCell className="font-medium">{record.employeeId}</TableCell>
                    <TableCell>{record.name}</TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell>
                      {record.actualDays}/{record.requiredDays}
                    </TableCell>
                    <TableCell>¥{baseSalaryTotal.toLocaleString()}</TableCell>
                    <TableCell className="text-green-600">
                      +¥{additions.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-red-600">
                      -¥{deductions.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-medium">
                      ¥{record.grossPay.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold text-green-600">
                      ¥{record.netPay.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="bg-green-50 text-green-700 border-green-200"
                      >
                        已计算
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedEmployee(record)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            详情
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>
                              {record.name} ({record.employeeId}) - 薪资明细
                            </DialogTitle>
                          </DialogHeader>
                          {selectedEmployee && (
                            <div className="space-y-4 py-4">
                              <div className="grid grid-cols-2 gap-6">
                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base">
                                      底薪组成
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>基本工资</span>
                                      <span className="font-medium">
                                        ¥{record.baseSalary.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>岗位工资</span>
                                      <span className="font-medium">
                                        ¥{record.positionSalary.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>各项津贴</span>
                                      <span className="font-medium">
                                        ¥{record.allowances.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>加班费</span>
                                      <span className="font-medium">
                                        ¥{record.overtime.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>绩效工资</span>
                                      <span className="font-medium">
                                        ¥{record.performanceSalary.toLocaleString()}
                                      </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-medium text-blue-600">
                                      <span>底薪小计</span>
                                      <span>¥{baseSalaryTotal.toLocaleString()}</span>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base">考勤情况</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>出勤天数</span>
                                      <span className="font-medium">
                                        {record.actualDays}天
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>应出勤天数</span>
                                      <span className="font-medium">
                                        {record.requiredDays}天
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>考勤扣款</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.attendanceDeduction.toLocaleString()}
                                      </span>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base text-green-600">
                                      加项明细
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>提成</span>
                                      <span className="font-medium text-green-600">
                                        +¥{record.commission.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>绩效奖金</span>
                                      <span className="font-medium text-green-600">
                                        +¥{record.performanceBonus.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>其他加项</span>
                                      <span className="font-medium text-green-600">
                                        +¥{record.otherAdditions.toLocaleString()}
                                      </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-medium text-green-600">
                                      <span>加项小计</span>
                                      <span>+¥{additions.toLocaleString()}</span>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base text-red-600">
                                      扣项明细
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>其他扣款</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.otherDeductions.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>其他代扣</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.otherWithholdings.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>社保</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.socialSecurity.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>公积金</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.providentFund.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>个税</span>
                                      <span className="font-medium text-red-600">
                                        -¥{record.tax.toLocaleString()}
                                      </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-medium text-red-600">
                                      <span>扣项小计</span>
                                      <span>-¥{deductions.toLocaleString()}</span>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              <Card className="bg-gradient-to-r from-blue-50 to-green-50">
                                <CardContent className="p-6">
                                  <div className="space-y-3">
                                    <div className="flex justify-between text-lg">
                                      <span className="font-medium">应发工资</span>
                                      <span className="font-bold text-blue-600">
                                        ¥{record.grossPay.toLocaleString()}
                                      </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between text-xl">
                                      <span className="font-bold">实发工资</span>
                                      <span className="font-bold text-green-600 text-2xl">
                                        ¥{record.netPay.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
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
          <CardTitle>薪资计算公式</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="space-y-4">
              <div>
                <p className="font-bold text-blue-900 mb-2">应发工资计算：</p>
                <p className="text-sm text-blue-700 font-mono bg-white p-3 rounded">
                  应发工资 = 出勤天数 ÷ 应出勤天数 × (基本工资 + 岗位工资 + 各项津贴 + 加班费
                  + 绩效工资) + 提成 + 绩效奖金 + 其他加项 - 考勤扣款
                </p>
              </div>
              <div>
                <p className="font-bold text-blue-900 mb-2">实发工资计算：</p>
                <p className="text-sm text-blue-700 font-mono bg-white p-3 rounded">
                  实发工资 = 应发工资 - 其他扣款 - 其他代扣 - 社保 - 公积金 - 个税
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
