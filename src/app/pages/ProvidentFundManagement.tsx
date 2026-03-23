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
import { Download, Upload, Landmark } from "lucide-react";

const mockProvidentFundData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    baseSalary: 18000,
    rate: 12,
    employeeContribution: 2160,
    companyContribution: 2160,
    total: 4320,
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    baseSalary: 14500,
    rate: 12,
    employeeContribution: 1740,
    companyContribution: 1740,
    total: 3480,
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    baseSalary: 12000,
    rate: 10,
    employeeContribution: 1200,
    companyContribution: 1200,
    total: 2400,
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    baseSalary: 13200,
    rate: 12,
    employeeContribution: 1584,
    companyContribution: 1584,
    total: 3168,
  },
];

export function ProvidentFundManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalEmployeeContribution = mockProvidentFundData.reduce(
    (sum, item) => sum + item.employeeContribution,
    0
  );
  const totalCompanyContribution = mockProvidentFundData.reduce(
    (sum, item) => sum + item.companyContribution,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">公积金管理</h1>
          <p className="text-gray-500 mt-1">管理员工公积金缴纳及扣款</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入公积金
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出数据
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">个人缴纳</p>
                <p className="text-2xl font-bold text-red-600">
                  ¥{totalEmployeeContribution.toLocaleString()}
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <Landmark className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">单位缴纳</p>
            <p className="text-2xl font-bold text-blue-600">
              ¥{totalCompanyContribution.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">总计入账</p>
            <p className="text-2xl font-bold text-green-600">
              ¥{(totalEmployeeContribution + totalCompanyContribution).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">缴纳人数</p>
            <p className="text-2xl font-bold text-purple-600">
              {mockProvidentFundData.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>公积金缴纳明细</CardTitle>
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
                <TableHead>缴费基数</TableHead>
                <TableHead>缴存比例</TableHead>
                <TableHead>个人缴纳</TableHead>
                <TableHead>单位缴纳</TableHead>
                <TableHead>合计入账</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProvidentFundData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>¥{record.baseSalary.toLocaleString()}</TableCell>
                  <TableCell>{record.rate}%</TableCell>
                  <TableCell className="text-red-600">
                    -¥{record.employeeContribution.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-blue-600">
                    ¥{record.companyContribution.toLocaleString()}
                  </TableCell>
                  <TableCell className="font-medium text-green-600">
                    ¥{record.total.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      编辑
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
            <CardTitle>公积金缴存比例</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium text-purple-900">标准比例</p>
                  <p className="text-2xl font-bold text-purple-600">12%</p>
                </div>
                <p className="text-sm text-purple-700">
                  个人和单位各缴纳12%，适用于一般员工
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium text-blue-900">最低比例</p>
                  <p className="text-2xl font-bold text-blue-600">5%</p>
                </div>
                <p className="text-sm text-blue-700">
                  个人和单位各缴纳5%，适用于困难企业
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium text-green-900">最高比例</p>
                  <p className="text-2xl font-bold text-green-600">12%</p>
                </div>
                <p className="text-sm text-green-700">
                  个人和单位各缴纳最高12%，超过部分计入个人所得税
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>缴费基数说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-3">
              <div>
                <p className="font-medium text-orange-900">缴费基数确定</p>
                <p className="text-sm text-orange-700 mt-1">
                  以员工上年度月平均工资为基数
                </p>
              </div>
              <div>
                <p className="font-medium text-orange-900">基数上下限（本市标准）</p>
                <p className="text-sm text-orange-700 mt-1">
                  最低基数：¥2,320（当地最低工资标准）
                </p>
                <p className="text-sm text-orange-700">
                  最高基数：¥31,884（当地平均工资的3倍）
                </p>
              </div>
              <div>
                <p className="font-medium text-orange-900">计算公式</p>
                <p className="text-sm text-orange-700 mt-1">
                  个人缴纳 = 缴费基数 × 缴存比例
                </p>
                <p className="text-sm text-orange-700">
                  单位缴纳 = 缴费基数 × 缴存比例
                </p>
              </div>
              <div>
                <p className="font-medium text-orange-900">税前扣除</p>
                <p className="text-sm text-orange-700 mt-1">
                  个人缴纳部分在计算个税前扣除，减轻税负
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
