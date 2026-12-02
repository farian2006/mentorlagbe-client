"use client"

import { usePathname } from "next/navigation"
import NavBar from "@/components/navbar"

export function NavbarWrapper() {
  const pathname = usePathname()

  if (pathname?.startsWith("/dashboard")) {
    return null
  }

  return <NavBar />
}
