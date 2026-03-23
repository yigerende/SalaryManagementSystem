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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Badge } from "@/app/components/ui/badge";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

const mockEmployees = [
  {
    id: "EMP001",
    name: "张三",
    department: "技术部",
    position: "高级工程师",
    baseSalary: 15000,
    positionSalary: 3000,
    status: "在职",
  },
  {
    id: "EMP002",
    name: "李四",
    department: "销售部",
    position: "销售经理",
    baseSalary: 12000,
    positionSalary: 2500,
    status: "在职",
  },
  {
    id: "EMP003",
    name: "王五",
    department: "财务部",
    position: "财务专员",
    baseSalary: 10000,
    positionSalary: 2000,
    status: "在职",
  },
  {
    id: "EMP004",
    name: "赵六",
    department: "人力资源部",
    position: "HR主管",
    baseSalary: 11000,
    positionSalary: 2200,
    status: "在职",
  },
];

export function EmployeeList() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">员工管理</h1>
          <p className="text-gray-500 mt-1">管理所有员工信息及底薪结构</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              新增员工
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>新增员工</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>员工编号</Label>
                <Input placeholder="自动生成" disabled />
              </div>
              <div className="space-y-2">
                <Label>姓名</Label>
                <Input placeholder="请输入姓名" />
              </div>
              <div className="space-y-2">
                <Label>部门</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="选择部门" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">技术部</SelectItem>
                    <SelectItem value="sales">销售部</SelectItem>
                    <SelectItem value="finance">财务部</SelectItem>
                    <SelectItem value="hr">人力资源部</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>岗位</Label>
                <Input placeholder="请输入岗位" />
              </div>
              <div className="space-y-2">
                <Label>基本工资</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label>岗位工资</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label>各项津贴</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label>绩效工资</Label>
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

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>员工列表</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索员工..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
                <TableHead>岗位</TableHead>
                <TableHead>基本工资</TableHead>
                <TableHead>岗位工资</TableHead>
                <TableHead>底薪合计</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">{employee.id}</TableCell>
                  <TableCell>{employee.name}</TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.position}</TableCell>
                  <TableCell>¥{employee.baseSalary.toLocaleString()}</TableCell>
                  <TableCell>¥{employee.positionSalary.toLocaleString()}</TableCell>
                  <TableCell className="font-medium">
                    ¥{(employee.baseSalary + employee.positionSalary).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
