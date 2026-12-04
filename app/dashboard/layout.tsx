import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashBoardSideBar } from "../components/DashboardSideBar"

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <DashBoardSideBar />
      <main className="min-w-0 flex-1 bg-[radial-gradient(ellipse_at_center,#1a2f4d_0%,#0f1d33_45%,#050a14_100%)]">
        <div className="p-4 sm:p-6 lg:p-8">
          <SidebarTrigger />
        </div>
        <div className="px-4 pb-6 sm:px-6 lg:px-8">{children}</div>
      </main>
    </SidebarProvider>
  )
}

export default DashboardLayout
