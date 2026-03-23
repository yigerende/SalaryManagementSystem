import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  Shield,
  Landmark,
  FileText,
  PlusCircle,
  MinusCircle,
  CreditCard,
  Settings,
  Calculator,
  Receipt,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { path: "/", label: "概览", icon: LayoutDashboard },
  { path: "/employees", label: "员工管理", icon: Users },
  { path: "/attendance", label: "考勤管理", icon: Calendar },
  { path: "/performance", label: "绩效管理", icon: TrendingUp },
  { path: "/commission", label: "提成管理", icon: DollarSign },
  { path: "/social-security", label: "社保管理", icon: Shield },
  { path: "/provident-fund", label: "公积金管理", icon: Landmark },
  { path: "/tax", label: "个税管理", icon: FileText },
  { path: "/other-additions", label: "其他加项", icon: PlusCircle },
  { path: "/other-deductions", label: "其他扣款", icon: MinusCircle },
  { path: "/other-withholdings", label: "其他代扣", icon: CreditCard },
  { path: "/floating-base-salary", label: "浮动底薪", icon: Settings },
  { path: "/salary-calculation", label: "薪资计算", icon: Calculator },
  { path: "/payslip", label: "工资条生成", icon: Receipt },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="font-bold text-xl text-gray-900">薪资管理系统</h1>
        <p className="text-sm text-gray-500 mt-1">Payroll Management</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "text-blue-700")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          © 2026 薪资管理系统
        </div>
      </div>
    </aside>
  );
}
