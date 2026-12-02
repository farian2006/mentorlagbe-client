"use client"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Briefcase,
  Eye,
  EyeOff,
  Lock,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FaChalkboardTeacher, FaGraduationCap } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"

export default function SignUpPage() {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<"Student" | "Teacher" | "Admin">("Student")

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const name = formData.get("fullName") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string
    const role = formData.get("role") as string
    const plan = formData.get("plan") as string

    if (password !== confirmPassword) {
      toast.add({
        title: "Password mismatch",
        description: "Please make sure the passwords match.",
      })
      return
    }

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      role,
      plan,
      callbackURL: "/",
    } as Parameters<typeof authClient.signUp.email>[0] & {
      role: string
      plan: string
    })

    if (error) {
      toast.add({
        title: "Sign up failed",
        description: "Something went wrong. Please try again.",
      })
      return
    }
    toast.add({
      title: "Sign up successful",
      description: "You have been signed up successfully.",
    })
    router.push("/")
  }

  const handleGoogleSignIn = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    })

    if (error) {
      toast.add({
        title: "Sign up failed",
        description: "Something went wrong. Please try again.",
      })
      return
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#04070f] px-4 py-10">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/10 to-transparent blur-[128px] sm:h-[800px] sm:w-[800px]" />
      </div>
      <Card className="w-full max-w-lg border border-white/10 bg-white/5 shadow-lg backdrop-blur-sm">
        <CardHeader className="space-y-3 px-8 pt-8 text-center">
          <div className="flex justify-center">
            <Image
              src="/assests/mentorLagbe.png"
              alt="MentorLagbe logo"
              width={280}
              height={77}
              priority
            />
          </div>
          <CardTitle className="text-3xl font-bold text-white">
            Create account
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-gray-300"
              >
                Full Name
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  className="h-12 border-white/10 bg-white/5 pl-10 text-base text-white placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-300"
              >
                Email
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="h-12 border-white/10 bg-white/5 pl-10 text-base text-white placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-300"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="h-12 border-white/10 bg-white/5 pr-10 pl-10 text-base text-white placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-gray-300"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  className="h-12 border-white/10 bg-white/5 pr-12 pl-10 text-base text-white placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-sm p-1 text-gray-400 transition-colors hover:text-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-500/50 focus-visible:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="role"
                className="text-sm font-medium text-gray-300"
              >
                Role
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    {
                      value: "Student",
                      label: "Student",
                      icon: <FaGraduationCap className="h-4 w-4" />,
                    },
                    {
                      value: "Teacher",
                      label: "Teacher",
                      icon: <FaChalkboardTeacher className="h-4 w-4" />,
                    },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={role === option.value}
                    onClick={() => setRole(option.value)}
                    className={cn(
                      "flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all",
                      role === option.value
                        ? "border-blue-500 bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                        : "border-white/10 bg-white/5 text-gray-300 hover:border-cyan-500/50 hover:text-cyan-400"
                    )}
                  >
                    {option.icon}
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <input type="hidden" name="role" value={role} />
            <input type="hidden" name="plan" value="free" />

            <Button
              type="submit"
              className="h-12 w-full border-0 bg-blue-600 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-blue-500"
            >
              Create account
            </Button>
            <p className="text-center text-xl text-cyan-400">
                Or
            </p>
             <div>
              <Button
                variant="outline"
                type="button"
                className="w-full cursor-pointer"
                onClick={handleGoogleSignIn}
              >
                <FcGoogle className="size-5" />
                Continue with Google
              </Button>
            </div>
            <p className="mx-auto mb-3 max-w-xs text-center text-xs leading-relaxed text-muted-foreground">
              Signing in with Google creates a Student account. To register
              as a Teacher , use email sign-up.
            </p>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-white/10 bg-transparent px-8 pb-8">
          <p className="text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              href="/auth/sign-in"
              className="font-medium text-cyan-400 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
