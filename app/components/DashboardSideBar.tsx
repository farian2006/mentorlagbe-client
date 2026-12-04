"use client"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { authClient, useSession } from "@/lib/auth-client"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  User,
  Plus,
  Briefcase,
  ClipboardList,
  Users,
  Settings,
  List,
  CreditCard,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface MenuItem {
  name: string
  url: string
  icon: React.ElementType
}

const menuItemByRole: Record<string, MenuItem[]> = {
  Student: [
    {
      name: "Overview",
      url: "/dashboard/student/overview",
      icon: LayoutDashboard,
    },
    {
      name: "My Applications",
      url: "/dashboard/student/applications",
      icon: FileText,
    },
    { name: "Saved Tutions", url: "/dashboard/student/saved", icon: Bookmark },
    { name: "Update Profile", url: "/dashboard/student/profile", icon: Settings },
  ],
  Teacher: [
    {
      name: "Overview",
      url: "/dashboard/teacher/overview",
      icon: LayoutDashboard,
    },
    { name: "Post Tutions", url: "/dashboard/teacher/tutions/new", icon: Plus },
    { name: "My Tutions", url: "/dashboard/teacher/tutions", icon: Briefcase },
    {
      name: "Applications",
      url: "/dashboard/teacher/applications",
      icon: ClipboardList,
    },
    { name: "Update Profile", url: "/dashboard/teacher/profile", icon: Settings },
  ],
  Admin: [
    {
      name: "Overview",
      url: "/dashboard/admin/overview",
      icon: LayoutDashboard,
    },
    { name: "User Management", url: "/dashboard/admin/users", icon: Users },
    {
      name: "Tution Post Management",
      url: "/dashboard/admin/tutions",
      icon: List,
    },
    {
      name: "Transaction Management",
      url: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
  ],
}

export function DashBoardSideBar() {
  const { data: session, isPending } = useSession()

  const user = session?.user

  const router = useRouter()

  const role: string = session?.user?.role || "Student"

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/")
        },
      },
    })
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/">
          <Image
            src="/assests/mentorLagbe.png"
            alt="MentorLagbe Logo"
            width={180}
            height={12}
            className="mt-2"
          />
        </Link>

        <div className="flex items-center gap-3">
          <Avatar className="size-12">
            {user?.image ? (
              <AvatarImage src={user.image} alt="User avatar" />
            ) : (
              <AvatarFallback className="bg-blue-500 text-lg font-semibold text-white">
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            )}
          </Avatar>

          <div className="flex flex-col items-start gap-1">
            <span className="text-base leading-none font-semibold text-white">
              {user?.name}
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300 capitalize">
              {user?.role ?? "Tutor"}
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
        <SidebarGroup>
          <SidebarMenu>
            {menuItemByRole[role].map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton render={<a href={item.url} />}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <button
          onClick={handleSignOut}
          className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm text-destructive transition-colors hover:bg-destructive/10"
        >
          Sign Out
        </button>
      </SidebarFooter>
    </Sidebar>
  )
}
