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
import { Plus, Download, Upload, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";

const mockPerformanceData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    rating: "A",
    bonus: 2000,
    deduction: 0,
    netAmount: 2000,
    status: "已审核",
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    rating: "B",
    bonus: 1000,
    deduction: 0,
    netAmount: 1000,
    status: "已审核",
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    rating: "C",
    bonus: 0,
    deduction: 500,
    netAmount: -500,
    status: "待审核",
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    rating: "A",
    bonus: 1500,
    deduction: 0,
    netAmount: 1500,
    status: "已审核",
  },
];

export function PerformanceManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">绩效管理</h1>
          <p className="text-gray-500 mt-1">管理员工绩效考核、加款和扣款</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入绩效
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            导出数据
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                新增绩效
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增绩效记录</DialogTitle>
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
                  <Label>考核月份</Label>
                  <Input type="month" defaultValue="2024-03" />
                </div>
                <div className="space-y-2">
                  <Label>绩效等级</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择等级" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A - 优秀</SelectItem>
                      <SelectItem value="B">B - 良好</SelectItem>
                      <SelectItem value="C">C - 合格</SelectItem>
                      <SelectItem value="D">D - 待改进</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>绩效奖金</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>绩效扣款</Label>
                  <Input type="number" placeholder="0.00" />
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
                <p className="text-sm text-gray-600 mb-1">总绩效奖金</p>
                <p className="text-2xl font-bold text-green-600">¥45,600</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">总绩效扣款</p>
                <p className="text-2xl font-bold text-red-600">¥8,900</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">绩效净额</p>
            <p className="text-2xl font-bold text-blue-600">¥36,700</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">待审核</p>
            <p className="text-2xl font-bold text-orange-600">12</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>绩效记录</CardTitle>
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
                <TableHead>绩效等级</TableHead>
                <TableHead>绩效奖金</TableHead>
                <TableHead>绩效扣款</TableHead>
                <TableHead>绩效净额</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPerformanceData.map((record) => (
                <TableRow key={record.employeeId}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        record.rating === "A"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : record.rating === "B"
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : record.rating === "C"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-orange-50 text-orange-700 border-orange-200"
                      }
                    >
                      {record.rating}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-green-600">
                    {record.bonus > 0 ? `+¥${record.bonus.toLocaleString()}` : "¥0"}
                  </TableCell>
                  <TableCell className="text-red-600">
                    {record.deduction > 0
                      ? `-¥${record.deduction.toLocaleString()}`
                      : "¥0"}
                  </TableCell>
                  <TableCell className="font-medium">
                    <span
                      className={record.netAmount >= 0 ? "text-green-600" : "text-red-600"}
                    >
                      {record.netAmount >= 0 ? "+" : ""}¥{record.netAmount.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        record.status === "已审核"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-orange-50 text-orange-700 border-orange-200"
                      }
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        编辑
                      </Button>
                      {record.status === "待审核" && (
                        <Button variant="ghost" size="sm" className="text-blue-600">
                          审核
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
          <CardTitle>绩效评级标准</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2">A级 - 优秀</div>
              <p className="text-sm text-purple-600">绩效得分 ≥ 90分</p>
              <p className="text-sm text-purple-600">奖金系数：1.5-2.0</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="font-bold text-blue-700 mb-2">B级 - 良好</div>
              <p className="text-sm text-blue-600">绩效得分 80-89分</p>
              <p className="text-sm text-blue-600">奖金系数：1.0-1.4</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-2">C级 - 合格</div>
              <p className="text-sm text-green-600">绩效得分 60-79分</p>
              <p className="text-sm text-green-600">奖金系数：0.5-0.9</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="font-bold text-orange-700 mb-2">D级 - 待改进</div>
              <p className="text-sm text-orange-600">绩效得分 &lt; 60分</p>
              <p className="text-sm text-orange-600">奖金系数：0，需扣款</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
