import { Outlet, NavLink } from "react-router-dom"
import { Receipt } from "lucide-react"

type LayoutProps = { showHeader?: boolean }

const NAV = [
  { to: "/my-expenses", label: "My Expenses" },
  { to: "/approvals", label: "Manager Queue" },
  { to: "/finance", label: "Finance" },
]

export default function Layout({ showHeader = true }: LayoutProps) {
  return (
    <div className="min-h-dvh flex flex-col">
      {showHeader && (
        <header className="h-14 border-b flex items-center bg-background sticky top-0 z-10">
          <div className="mx-auto w-full max-w-7xl px-6 flex items-center justify-between gap-6">
            <NavLink to="/" className="flex items-center gap-2 font-semibold">
              <Receipt className="size-5" />
              <span>Expense Hub</span>
            </NavLink>
            <nav className="flex items-center gap-1 flex-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-md text-sm transition-colors ${
                      isActive
                        ? "bg-accent text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>
      )}

      <main className="flex-1 flex">
        <div className="flex-1 mx-auto w-full max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}