import { createBrowserRouter, Navigate } from "react-router-dom"
import Layout from "@/pages/_layout"
import MyExpensesPage from "@/pages/my-expenses"
import ExpenseReportEditorPage from "@/pages/expense-report-editor"
import ManagerQueuePage from "@/pages/manager-queue"
import FinanceQueuePage from "@/pages/finance-queue"
import NotFoundPage from "@/pages/not-found"

// IMPORTANT: Do not remove or modify the code below!
// Normalize basename when hosted in Power Apps
const BASENAME = new URL(".", location.href).pathname
if (location.pathname.endsWith("/index.html")) {
  history.replaceState(null, "", BASENAME + location.search + location.hash);
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout showHeader={true} />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <Navigate to="/my-expenses" replace /> },
      { path: "my-expenses", element: <MyExpensesPage /> },
      { path: "my-expenses/:id", element: <ExpenseReportEditorPage /> },
      { path: "approvals", element: <ManagerQueuePage /> },
      { path: "finance", element: <FinanceQueuePage /> },
    ],
  },
], {
  basename: BASENAME // IMPORTANT: Set basename for proper routing when hosted in Power Apps
})