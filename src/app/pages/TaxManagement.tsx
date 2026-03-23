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
import { Download, Upload, FileText } from "lucide-react";

const mockTaxData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    taxableIncome: 12050,
    taxRate: 10,
    quickDeduction: 210,
    tax: 995,
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    taxableIncome: 18280,
    taxRate: 20,
    quickDeduction: 1410,
    tax: 2246,
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    taxableIncome: 8240,
    taxRate: 10,
    quickDeduction: 210,
    tax: 614,
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    taxableIncome: 9230,
    taxRate: 10,
    quickDeduction: 210,
    tax: 713,
  },
];

const taxBrackets = [
  { range: "0 - 3,000", rate: 3, deduction: 0 },
  { range: "3,000 - 12,000", rate: 10, deduction: 210 },
  { range: "12,000 - 25,000", rate: 20, deduction: 1410 },
  { range: "25,000 - 35,000", rate: 25, deduction: 2660 },
  { range: "35,000 - 55,000", rate: 30, deduction: 4410 },
  { range: "55,000 - 80,000", rate: 35, deduction: 7160 },
  { range: "80,000+", rate: 45, deduction: 15160 },
];

export function TaxManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalTax = mockTaxData.reduce((sum, item) => sum + item.tax, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">个税管理</h1>
          <p className="text-gray-500 mt-1">管理员工个人所得税计算及扣款</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入专项扣除
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出申报表
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">本月个税总额</p>
                <p className="text-2xl font-bold text-red-600">
                  ¥{totalTax.toLocaleString()}
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">纳税人数</p>
            <p className="text-2xl font-bold text-blue-600">
              {mockTaxData.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">人均税额</p>
            <p className="text-2xl font-bold text-purple-600">
              ¥{(totalTax / mockTaxData.length).toFixed(0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">申报状态</p>
            <p className="text-2xl font-bold text-green-600">待申报</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>个税计算明细</CardTitle>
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
                <TableHead>应纳税所得额</TableHead>
                <TableHead>适用税率</TableHead>
                <TableHead>速算扣除数</TableHead>
                <TableHead>应纳税额</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTaxData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>¥{record.taxableIncome.toLocaleString()}</TableCell>
                  <TableCell>{record.taxRate}%</TableCell>
                  <TableCell>¥{record.quickDeduction.toLocaleString()}</TableCell>
                  <TableCell className="font-medium text-red-600">
                    -¥{record.tax.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      详情
                    </Button>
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
            <CardTitle>个税税率表（月度）</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>应纳税所得额</TableHead>
                  <TableHead>税率</TableHead>
                  <TableHead>速算扣除数</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {taxBrackets.map((bracket, index) => (
                  <TableRow key={index}>
                    <TableCell>¥{bracket.range}</TableCell>
                    <TableCell>{bracket.rate}%</TableCell>
                    <TableCell>¥{bracket.deduction.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>个税计算说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-medium text-blue-900 mb-2">计算步骤</p>
                <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                  <li>计算应发工资总额</li>
                  <li>扣除五险一金（个人部分）</li>
                  <li>扣除基本减除费用（5,000元/月）</li>
                  <li>扣除专项附加扣除</li>
                  <li>得到应纳税所得额</li>
                  <li>按税率表计算应纳税额</li>
                </ol>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-medium text-green-900 mb-2">计算公式</p>
                <p className="text-sm text-green-700">
                  应纳税额 = 应纳税所得额 × 税率 - 速算扣除数
                </p>
                <p className="text-sm text-green-700 mt-2">
                  应纳税所得额 = 应发工资 - 五险一金 - 5000 - 专项附加扣除
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="font-medium text-purple-900 mb-2">专项附加扣除</p>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• 子女教育：1,000元/月/子女</li>
                  <li>• 继续教育：400元/月</li>
                  <li>• 住房贷款利息：1,000元/月</li>
                  <li>• 住房租金：1,500元/月</li>
                  <li>• 赡养老人：2,000元/月</li>
                  <li>• 大病医疗：限额80,000元/年</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
