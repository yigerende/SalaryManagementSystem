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
import { Plus, Download, Upload, PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";

const mockAdditionsData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    type: "年终奖金",
    amount: 5000,
    description: "2023年度年终奖",
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    type: "全勤奖",
    amount: 500,
    description: "3月全勤奖励",
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    type: "交通补贴",
    amount: 300,
    description: "月度交通补贴",
  },
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    type: "通讯补贴",
    amount: 200,
    description: "月度通讯补贴",
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    type: "餐饮补贴",
    amount: 400,
    description: "月度餐饮补贴",
  },
];

export function OtherAdditionsManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalAdditions = mockAdditionsData.reduce((sum, item) => sum + item.amount, 0);

  // 统计各类型的金额
  const typeStats: Record<string, number> = {};
  mockAdditionsData.forEach((item) => {
    typeStats[item.type] = (typeStats[item.type] || 0) + item.amount;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">其他加项管理</h1>
          <p className="text-gray-500 mt-1">管理员工额外补贴、奖金等加项</p>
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
                新增加项
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增其他加项</DialogTitle>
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
                  <Label>加项类型</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bonus">奖金</SelectItem>
                      <SelectItem value="allowance">补贴</SelectItem>
                      <SelectItem value="commission">额外提成</SelectItem>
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
                <p className="text-sm text-gray-600 mb-1">总加项金额</p>
                <p className="text-2xl font-bold text-green-600">
                  ¥{totalAdditions.toLocaleString()}
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <PlusCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">加项人次</p>
            <p className="text-2xl font-bold text-blue-600">
              {mockAdditionsData.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">人均加项</p>
            <p className="text-2xl font-bold text-purple-600">
              ¥{(totalAdditions / new Set(mockAdditionsData.map(d => d.employeeId)).size).toFixed(0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">加项类型数</p>
            <p className="text-2xl font-bold text-orange-600">
              {Object.keys(typeStats).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>加项明细</CardTitle>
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
                <TableHead>加项类型</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>说明</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAdditionsData.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-sm">
                      {record.type}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-green-600">
                    +¥{record.amount.toLocaleString()}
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
          <CardTitle>加项类型统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(typeStats).map(([type, amount]) => (
              <div
                key={type}
                className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4"
              >
                <p className="text-sm text-green-700 mb-1">{type}</p>
                <p className="text-2xl font-bold text-green-900">
                  ¥{amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>常见加项说明</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-medium text-blue-900 mb-2">全勤奖</p>
              <p className="text-sm text-blue-700">
                当月无缺勤、迟到、早退记录的员工可获得全勤奖励
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="font-medium text-purple-900 mb-2">交通补贴</p>
              <p className="text-sm text-purple-700">
                根据员工住址与公司距离，给予相应的交通补贴
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="font-medium text-green-900 mb-2">餐饮补贴</p>
              <p className="text-sm text-green-700">
                为员工提供的餐饮费用补贴，按月发放
              </p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="font-medium text-orange-900 mb-2">通讯补贴</p>
              <p className="text-sm text-orange-700">
                需要使用个人通讯工具办公的员工可申请通讯补贴
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
