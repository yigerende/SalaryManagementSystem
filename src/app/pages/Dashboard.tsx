import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Users, DollarSign, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Link } from "react-router";

const stats = [
  {
    title: "员工总数",
    value: "156",
    change: "+12%",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "本月总薪资",
    value: "¥1,234,567",
    change: "+8.2%",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "平均薪资",
    value: "¥7,914",
    change: "+3.5%",
    icon: TrendingUp,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "待处理考勤",
    value: "23",
    change: "-5",
    icon: Calendar,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

const recentActivities = [
  { action: "新增员工", name: "张三", time: "2小时前" },
  { action: "计算薪资", name: "2024年3月", time: "5小时前" },
  { action: "导出工资条", name: "财务部门", time: "1天前" },
  { action: "更新考勤", name: "技术部", time: "2天前" },
];

const quickActions = [
  { label: "薪资计算", path: "/salary-calculation", icon: "💰" },
  { label: "工资条生成", path: "/payslip", icon: "📄" },
  { label: "考勤管理", path: "/attendance", icon: "📅" },
  { label: "员工管理", path: "/employees", icon: "👥" },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">概览</h1>
          <p className="text-gray-500 mt-1">欢迎回来！这是您的薪资管理概览</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">导出报表</Button>
          <Link to="/salary-calculation">
            <Button>计算薪资</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-2">{stat.change} 相比上月</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {activity.action.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.name}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>快捷操作</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quickActions.map((action) => (
                <Link key={action.path} to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 h-12"
                  >
                    <span className="text-xl">{action.icon}</span>
                    <span>{action.label}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>薪资计算流程</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                1
              </div>
              <p className="font-medium text-sm">考勤数据</p>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                2
              </div>
              <p className="font-medium text-sm">绩效/提成</p>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                3
              </div>
              <p className="font-medium text-sm">社保/公积金</p>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                4
              </div>
              <p className="font-medium text-sm">薪资计算</p>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                5
              </div>
              <p className="font-medium text-sm">工资条生成</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
