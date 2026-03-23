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
import { Receipt, Download, Send, FileText, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Badge } from "@/app/components/ui/badge";
import { Separator } from "@/app/components/ui/separator";

const mockPayslipData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    email: "zhangsan@company.com",
    generatedDate: "2024-03-25",
    status: "已发送",
    // 工资条数据
    baseSalary: 15000,
    positionSalary: 3000,
    allowances: 1000,
    overtime: 800,
    performanceSalary: 2000,
    actualDays: 22,
    requiredDays: 22,
    commission: 0,
    performanceBonus: 2000,
    otherAdditions: 200,
    attendanceDeduction: 0,
    otherDeductions: 0,
    otherWithholdings: 50,
    socialSecurity: 1890,
    providentFund: 2160,
    tax: 995,
    grossPay: 23000,
    netPay: 17905,
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    email: "lisi@company.com",
    generatedDate: "2024-03-25",
    status: "待发送",
    baseSalary: 12000,
    positionSalary: 2500,
    allowances: 800,
    overtime: 0,
    performanceSalary: 1500,
    actualDays: 20,
    requiredDays: 22,
    commission: 10500,
    performanceBonus: 1000,
    otherAdditions: 500,
    attendanceDeduction: 1545.45,
    otherDeductions: 150,
    otherWithholdings: 0,
    socialSecurity: 1522.5,
    providentFund: 1740,
    tax: 2246,
    grossPay: 26105,
    netPay: 18901.05,
  },
];

export function PayslipGeneration() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");
  const [selectedPayslip, setSelectedPayslip] = useState<any>(null);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">工资条生成</h1>
          <p className="text-gray-500 mt-1">生成并发送员工工资条</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            批量导出PDF
          </Button>
          <Button variant="outline">
            <Send className="w-4 h-4 mr-2" />
            批量发送邮件
          </Button>
          <Button>
            <Receipt className="w-4 h-4 mr-2" />
            批量生成工资条
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">总工资条数</p>
                <p className="text-2xl font-bold text-blue-600">
                  {mockPayslipData.length}
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <Receipt className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">已发送</p>
            <p className="text-2xl font-bold text-green-600">
              {mockPayslipData.filter((d) => d.status === "已发送").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">待发送</p>
            <p className="text-2xl font-bold text-orange-600">
              {mockPayslipData.filter((d) => d.status === "待发送").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">发送率</p>
            <p className="text-2xl font-bold text-purple-600">
              {(
                (mockPayslipData.filter((d) => d.status === "已发送").length /
                  mockPayslipData.length) *
                100
              ).toFixed(0)}
              %
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>工资条列表</CardTitle>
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
                <TableHead>应发工资</TableHead>
                <TableHead>实发工资</TableHead>
                <TableHead>生成日期</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPayslipData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>¥{record.grossPay.toLocaleString()}</TableCell>
                  <TableCell className="font-bold text-green-600">
                    ¥{record.netPay.toLocaleString()}
                  </TableCell>
                  <TableCell>{record.generatedDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        record.status === "已发送"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-orange-50 text-orange-700 border-orange-200"
                      }
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedPayslip(record)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>工资条预览</DialogTitle>
                          </DialogHeader>
                          {selectedPayslip && (
                            <div className="bg-white">
                              {/* 工资条头部 */}
                              <div className="border-b-2 border-gray-200 pb-4 mb-6">
                                <div className="text-center">
                                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    公司名称
                                  </h2>
                                  <p className="text-lg text-gray-700">
                                    {selectedMonth.split("-")[0]}年
                                    {selectedMonth.split("-")[1]}月工资条
                                  </p>
                                </div>
                                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <span className="text-gray-600">员工编号：</span>
                                    <span className="font-medium">
                                      {selectedPayslip.employeeId}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">姓名：</span>
                                    <span className="font-medium">
                                      {selectedPayslip.name}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">部门：</span>
                                    <span className="font-medium">
                                      {selectedPayslip.department}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* 工资条主体 */}
                              <div className="space-y-6">
                                {/* 考勤信息 */}
                                <div>
                                  <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">
                                    考勤信息
                                  </h3>
                                  <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">出勤天数：</span>
                                      <span className="font-medium">
                                        {selectedPayslip.actualDays}天
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">应出勤天数：</span>
                                      <span className="font-medium">
                                        {selectedPayslip.requiredDays}天
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">考勤扣款：</span>
                                      <span className="font-medium text-red-600">
                                        -¥
                                        {selectedPayslip.attendanceDeduction.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* 底薪组成 */}
                                <div>
                                  <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">
                                    底薪组成
                                  </h3>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">基本工资：</span>
                                      <span className="font-medium">
                                        ¥{selectedPayslip.baseSalary.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">岗位工资：</span>
                                      <span className="font-medium">
                                        ¥{selectedPayslip.positionSalary.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">各项津贴：</span>
                                      <span className="font-medium">
                                        ¥{selectedPayslip.allowances.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">加班费：</span>
                                      <span className="font-medium">
                                        ¥{selectedPayslip.overtime.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">绩效工资：</span>
                                      <span className="font-medium">
                                        ¥
                                        {selectedPayslip.performanceSalary.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* 加项 */}
                                <div>
                                  <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">
                                    加项明细
                                  </h3>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">提成：</span>
                                      <span className="font-medium text-green-600">
                                        +¥{selectedPayslip.commission.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">绩效奖金：</span>
                                      <span className="font-medium text-green-600">
                                        +¥
                                        {selectedPayslip.performanceBonus.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">其他加项：</span>
                                      <span className="font-medium text-green-600">
                                        +¥
                                        {selectedPayslip.otherAdditions.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* 扣项 */}
                                <div>
                                  <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">
                                    扣项明细
                                  </h3>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">其他扣款：</span>
                                      <span className="font-medium text-red-600">
                                        -¥
                                        {selectedPayslip.otherDeductions.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">其他代扣：</span>
                                      <span className="font-medium text-red-600">
                                        -¥
                                        {selectedPayslip.otherWithholdings.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">社保：</span>
                                      <span className="font-medium text-red-600">
                                        -¥
                                        {selectedPayslip.socialSecurity.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">公积金：</span>
                                      <span className="font-medium text-red-600">
                                        -¥
                                        {selectedPayslip.providentFund.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">个税：</span>
                                      <span className="font-medium text-red-600">
                                        -¥{selectedPayslip.tax.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <Separator className="my-4" />

                                {/* 总计 */}
                                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg">
                                  <div className="space-y-3">
                                    <div className="flex justify-between text-base">
                                      <span className="font-medium text-gray-700">
                                        应发工资：
                                      </span>
                                      <span className="font-bold text-blue-600 text-lg">
                                        ¥{selectedPayslip.grossPay.toLocaleString()}
                                      </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between text-lg">
                                      <span className="font-bold text-gray-900">
                                        实发工资：
                                      </span>
                                      <span className="font-bold text-green-600 text-2xl">
                                        ¥{selectedPayslip.netPay.toLocaleString()}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* 备注 */}
                                <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm text-yellow-800">
                                  <p className="font-medium mb-1">温馨提示：</p>
                                  <p>
                                    本工资条仅供个人参考，如有疑问请联系人力资源部。请妥善保管，不得向外泄露。
                                  </p>
                                </div>

                                <div className="text-center text-sm text-gray-500 pt-4 border-t">
                                  生成日期：{selectedPayslip.generatedDate} | 本工资条由系统自动生成
                                </div>
                              </div>
                            </div>
                          )}
                          <div className="flex justify-end gap-3 pt-4 border-t">
                            <Button variant="outline">
                              <FileText className="w-4 h-4 mr-2" />
                              导出PDF
                            </Button>
                            <Button>
                              <Send className="w-4 h-4 mr-2" />
                              发送邮件
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      {record.status === "待发送" && (
                        <Button variant="ghost" size="sm" className="text-blue-600">
                          <Send className="w-4 h-4" />
                        </Button>
                      )}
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
          <CardTitle>发送设置</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-medium text-blue-900 mb-2">邮件发送</p>
              <p className="text-sm text-blue-700">
                工资条将通过邮件发送到员工的注册邮箱，请确保邮箱地址正确
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="font-medium text-green-900 mb-2">PDF格式</p>
              <p className="text-sm text-green-700">
                工资条将生成PDF格式，可下载保存或打印
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="font-medium text-purple-900 mb-2">加密保护</p>
              <p className="text-sm text-purple-700">
                PDF文件将使用员工身份证后6位作为密码进行加密保护
              </p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="font-medium text-orange-900 mb-2">发送记录</p>
              <p className="text-sm text-orange-700">
                系统将记录所有工资条的发送状态和时间，可随时查询
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
