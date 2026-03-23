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
import { Calendar, Download, Upload } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";

const mockAttendanceData = [
  {
    employeeId: "EMP001",
    name: "张三",
    department: "技术部",
    actualDays: 22,
    requiredDays: 22,
    deduction: 0,
    status: "正常",
  },
  {
    employeeId: "EMP002",
    name: "李四",
    department: "销售部",
    actualDays: 20,
    requiredDays: 22,
    deduction: 1818.18,
    status: "缺勤",
  },
  {
    employeeId: "EMP003",
    name: "王五",
    department: "财务部",
    actualDays: 22,
    requiredDays: 22,
    deduction: 0,
    status: "正常",
  },
  {
    employeeId: "EMP004",
    name: "赵六",
    department: "人力资源部",
    actualDays: 21,
    requiredDays: 22,
    deduction: 500,
    status: "缺勤",
  },
];

export function AttendanceManagement() {
  const [selectedMonth, setSelectedMonth] = useState("2024-03");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">考勤管理</h1>
          <p className="text-gray-500 mt-1">管理员工考勤数据及扣款计算</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            导入考勤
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
            <p className="text-sm text-gray-600 mb-1">总员工数</p>
            <p className="text-2xl font-bold text-gray-900">156</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">正常出勤</p>
            <p className="text-2xl font-bold text-green-600">142</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">异常考勤</p>
            <p className="text-2xl font-bold text-red-600">14</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600 mb-1">总考勤扣款</p>
            <p className="text-2xl font-bold text-orange-600">¥12,345</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>考勤记录</CardTitle>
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
                <TableHead>应出勤天数</TableHead>
                <TableHead>出勤率</TableHead>
                <TableHead>考勤扣款</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAttendanceData.map((record) => {
                const attendanceRate = (
                  (record.actualDays / record.requiredDays) *
                  100
                ).toFixed(1);
                return (
                  <TableRow key={record.employeeId}>
                    <TableCell className="font-medium">{record.employeeId}</TableCell>
                    <TableCell>{record.name}</TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell>{record.actualDays}</TableCell>
                    <TableCell>{record.requiredDays}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                          <div
                            className={`h-2 rounded-full ${
                              parseFloat(attendanceRate) >= 100
                                ? "bg-green-500"
                                : "bg-orange-500"
                            }`}
                            style={{ width: `${attendanceRate}%` }}
                          ></div>
                        </div>
                        <span className="text-sm">{attendanceRate}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-red-600">
                      {record.deduction > 0
                        ? `-¥${record.deduction.toLocaleString()}`
                        : "¥0"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          record.status === "正常"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }
                      >
                        {record.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        编辑
                      </Button>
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
          <CardTitle>考勤扣款计算说明</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>计算公式：</strong>考勤扣款 = (应出勤天数 - 实际出勤天数) × (月工资总额 / 应出勤天数)
            </p>
            <p className="text-sm text-blue-700 mt-2">
              注：月工资总额包括基本工资、岗位工资、各项津贴、加班费、绩效工资
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
