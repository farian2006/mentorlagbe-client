"use client"

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Camera,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useSession } from "@/lib/auth-client"

export default function ProfilePage() {
  const { data: session, isPending } = useSession()
  return (
    <div className="min-h-screen bg-[#0B1120] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#1E1B4B] via-[#312E81] to-[#4C1D95] p-6 shadow-xl shadow-purple-950/20">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3">
              <UserRound className="h-7 w-7 text-purple-200" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">My Profile</h1>
              <p className="mt-1 text-sm text-purple-200/80">
                Manage your personal information and profile details.
              </p>
            </div>
          </div>
        </div>

        <Card className="overflow-hidden border border-white/10 bg-[#111827] shadow-2xl shadow-black/20">
          <CardHeader className="border-b border-white/10 bg-[#151D2E] px-6 py-5">
            <CardTitle className="text-xl text-white">
              Profile Information
            </CardTitle>
            <CardDescription className="text-slate-400">
              Update your profile picture and personal information.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 p-6">
            <div className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#1A2335] p-5 sm:flex-row sm:items-center">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-[#2D374B] shadow-lg">
                  <AvatarImage src="" alt="Profile" />
                  <AvatarFallback className="bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl font-bold text-white">
                    FT
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -right-1 -bottom-1 rounded-full border-2 border-[#1A2335] bg-violet-600 p-2 text-white">
                  <Camera className="h-4 w-4" />
                </div>
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <h3 className="font-semibold text-white">Profile Picture</h3>
                <p className="text-sm text-slate-400">
                  Upload a professional photo for your profile.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  type="button"
                  className="border-white/15 bg-[#242F43] text-slate-200 hover:bg-[#303D54] hover:text-white"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Change Picture
                </Button>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <div className="rounded-lg bg-violet-500/15 p-2 text-violet-400">
                  <UserRound className="h-4 w-4" />
                </div>
                <div className="flex gap-175">
                  <h3 className="font-semibold text-white">Personal Details</h3>
                  <div className="flex gap-2">
                  <h3 className="font-semibold text-white">
                    {session?.user.role?.toUpperCase()}
                  </h3>
                  |
                  <h3 className="font-semibold text-white">
                    {session?.user.plan?.toLocaleUpperCase()}
                  </h3>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">
                    Full Name
                  </Label>
                  <div className="relative">
                    <UserRound className="absolute top-3 left-3 h-4 w-4 text-violet-400" />
                    <Input
                      id="name"
                      placeholder={session?.user.name}
                      className="border-white/10 bg-[#1F2937] pl-10 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute top-3 left-3 h-4 w-4 text-violet-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={session?.user.email}
                      className="border-white/10 bg-[#1F2937] pl-10 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-300">
                    Phone Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute top-3 left-3 h-4 w-4 text-violet-400" />
                    <Input
                      id="phone"
                      placeholder="+880 1XXXXXXXXX"
                      className="border-white/10 bg-[#1F2937] pl-10 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 pt-6">
              <Button
                variant="outline"
                type="button"
                className="border-white/15 bg-[#1F2937] text-slate-300 hover:bg-[#303D54] hover:text-white"
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-950/30 hover:from-violet-700 hover:to-indigo-700"
              >
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
