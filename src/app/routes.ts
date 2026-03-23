import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { EmployeeList } from "./pages/EmployeeList";
import { AttendanceManagement } from "./pages/AttendanceManagement";
import { PerformanceManagement } from "./pages/PerformanceManagement";
import { CommissionManagement } from "./pages/CommissionManagement";
import { SocialSecurityManagement } from "./pages/SocialSecurityManagement";
import { ProvidentFundManagement } from "./pages/ProvidentFundManagement";
import { TaxManagement } from "./pages/TaxManagement";
import { OtherAdditionsManagement } from "./pages/OtherAdditionsManagement";
import { OtherDeductionsManagement } from "./pages/OtherDeductionsManagement";
import { OtherWithholdingsManagement } from "./pages/OtherWithholdingsManagement";
import { FloatingBaseSalaryManagement } from "./pages/FloatingBaseSalaryManagement";
import { SalaryCalculation } from "./pages/SalaryCalculation";
import { PayslipGeneration } from "./pages/PayslipGeneration";
import { Layout } from "./components/layout/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "employees", Component: EmployeeList },
      { path: "attendance", Component: AttendanceManagement },
      { path: "performance", Component: PerformanceManagement },
      { path: "commission", Component: CommissionManagement },
      { path: "social-security", Component: SocialSecurityManagement },
      { path: "provident-fund", Component: ProvidentFundManagement },
      { path: "tax", Component: TaxManagement },
      { path: "other-additions", Component: OtherAdditionsManagement },
      { path: "other-deductions", Component: OtherDeductionsManagement },
      { path: "other-withholdings", Component: OtherWithholdingsManagement },
      { path: "floating-base-salary", Component: FloatingBaseSalaryManagement },
      { path: "salary-calculation", Component: SalaryCalculation },
      { path: "payslip", Component: PayslipGeneration },
    ],
  },
]);
