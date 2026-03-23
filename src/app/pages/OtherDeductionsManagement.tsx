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
import { Plus, Download, Upload, MinusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";

const mockDeductionsData = [
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    type: "迟到扣款",
    amount: 150,
    description: "3次迟到",
  },
  {
    employeeId: "EMP005",
    name: "钱七",
    department: "技术部",
    type: "违规扣款",
    amount: 200,
    description: "未按规定着装",
  },
  {
    employeeId: "EMP007",
    name: "孙八",
    department: "销售部",
    type: "物品赔偿",
    amount: 500,
    description: "损坏公司设备",
  },
];

export function OtherDeductionsManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  const totalDeductions = mockDeductionsData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const typeStats: Record<string, number> = {};
  mockDeductionsData.forEach((item) => {
    typeStats[item.type] = (typeStats[item.type] || 0) + item.amount;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">其他扣款管理</h1>
          <p className="text-gray-500 mt-1">管理员工违规扣款、赔偿等扣项</p>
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
                新增扣款
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>新增其他扣款</DialogTitle>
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
                  <Label>扣款类型</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择类型" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="late">迟到扣款</SelectItem>
                      <SelectItem value="violation">违规扣款</SelectItem>
                      <SelectItem value="compensation">物品赔偿</SelectItem>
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
                <p className="text-sm text-gray-600 mb-1">总扣款金额</p>
                <p className="text-2xl font-bold text-red-600">
                  ¥{totalDeductions.toLocaleString()}
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <MinusCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">扣款人次</p>
            <p className="text-2xl font-bold text-orange-600">
              {mockDeductionsData.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">人均扣款</p>
            <p className="text-2xl font-bold text-purple-600">
              ¥
              {(
                totalDeductions /
                new Set(mockDeductionsData.map((d) => d.employeeId)).size
              ).toFixed(0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">扣款类型数</p>
            <p className="text-2xl font-bold text-blue-600">
              {Object.keys(typeStats).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>扣款明细</CardTitle>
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
                <TableHead>扣款类型</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>说明</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDeductionsData.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.employeeId}</TableCell>
                  <TableCell>{record.name}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 bg-red-50 text-red-700 rounded text-sm">
                      {record.type}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-red-600">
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
          <CardTitle>扣款类型统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(typeStats).map(([type, amount]) => (
              <div
                key={type}
                className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-4"
              >
                <p className="text-sm text-red-700 mb-1">{type}</p>
                <p className="text-2xl font-bold text-red-900">
                  ¥{amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>扣款规则说明</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="font-medium text-red-900 mb-2">迟到扣款</p>
              <p className="text-sm text-red-700">
                迟到1次扣款50元，当月累计超过3次按旷工处理
              </p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="font-medium text-orange-900 mb-2">早退扣款</p>
              <p className="text-sm text-orange-700">
                早退1次扣款50元，当月累计超过3次按旷工处理
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="font-medium text-purple-900 mb-2">违规扣款</p>
              <p className="text-sm text-purple-700">
                违反公司规章制度，根据情节严重程度扣款100-1000元
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-medium text-blue-900 mb-2">物品赔偿</p>
              <p className="text-sm text-blue-700">
                损坏或丢失公司财物，按实际价值进行赔偿
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
            <p className="font-medium text-yellow-900 mb-2">⚠️ 重要提示</p>
            <p className="text-sm text-yellow-700">
              所有扣款需经部门主管审批，重大扣款需人力资源部和财务部共同审核。扣款金额不得超过当月工资的20%，如超过需分期扣除。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
