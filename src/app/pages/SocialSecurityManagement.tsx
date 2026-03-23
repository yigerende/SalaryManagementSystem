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
import { Download, Upload, Shield } from "lucide-react";

const mockSocialSecurityData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    baseSalary: 18000,
    pension: 1440,
    medical: 360,
    unemployment: 90,
    total: 1890,
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    baseSalary: 14500,
    pension: 1160,
    medical: 290,
    unemployment: 72.5,
    total: 1522.5,
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    baseSalary: 12000,
    pension: 960,
    medical: 240,
    unemployment: 60,
    total: 1260,
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    baseSalary: 13200,
    pension: 1056,
    medical: 264,
    unemployment: 66,
    total: 1386,
  },
];

export function SocialSecurityManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalDeduction = mockSocialSecurityData.reduce(
    (sum, item) => sum + item.total,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">社保管理</h1>
          <p className="text-gray-500 mt-1">管理员工社保缴纳及扣款</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入社保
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
                <p className="text-sm text-gray-600 mb-1">养老保险</p>
                <p className="text-2xl font-bold text-blue-600">¥45,360</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">医疗保险</p>
            <p className="text-2xl font-bold text-green-600">¥11,340</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">失业保险</p>
            <p className="text-2xl font-bold text-purple-600">¥2,835</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">社保总扣款</p>
            <p className="text-2xl font-bold text-red-600">
              ¥{totalDeduction.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>社保缴纳明细</CardTitle>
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
                <TableHead>养老保险(8%)</TableHead>
                <TableHead>医疗保险(2%)</TableHead>
                <TableHead>失业保险(0.5%)</TableHead>
                <TableHead>个人合计</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSocialSecurityData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>¥{record.baseSalary.toLocaleString()}</TableCell>
                  <TableCell className="text-red-600">
                    -¥{record.pension.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-red-600">
                    -¥{record.medical.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-red-600">
                    -¥{record.unemployment.toLocaleString()}
                  </TableCell>
                  <TableCell className="font-medium text-red-600">
                    -¥{record.total.toLocaleString()}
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
            <CardTitle>社保缴费比例</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="font-medium">养老保险</p>
                  <p className="text-sm text-gray-500">个人：8% | 单位：16%</p>
                </div>
                <p className="font-bold text-blue-600">8%</p>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="font-medium">医疗保险</p>
                  <p className="text-sm text-gray-500">个人：2% | 单位：10%</p>
                </div>
                <p className="font-bold text-green-600">2%</p>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="font-medium">失业保险</p>
                  <p className="text-sm text-gray-500">个人：0.5% | 单位：0.5%</p>
                </div>
                <p className="font-bold text-purple-600">0.5%</p>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">工伤保险</p>
                  <p className="text-sm text-gray-500">个人：0% | 单位：0.5%</p>
                </div>
                <p className="font-bold text-gray-400">0%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>缴费基数说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
              <div>
                <p className="font-medium text-blue-900">缴费基数确定</p>
                <p className="text-sm text-blue-700 mt-1">
                  以员工上年度月平均工资为基数，如遇工资调整，次月按新工资计算
                </p>
              </div>
              <div>
                <p className="font-medium text-blue-900">基数上下限</p>
                <p className="text-sm text-blue-700 mt-1">
                  最低基数：¥5,000 (当地最低工资的60%)
                </p>
                <p className="text-sm text-blue-700">
                  最高基数：¥25,000 (当地平均工资的300%)
                </p>
              </div>
              <div>
                <p className="font-medium text-blue-900">计算公式</p>
                <p className="text-sm text-blue-700 mt-1">
                  个人缴纳 = 缴费基数 × 个人缴费比例
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
