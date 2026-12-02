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
import { Button } from "@/components/ui/button"
import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FcGoogle } from "react-icons/fc"

export default function SignInPage() {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const email = formData.get("email") as string
    const password = formData.get("password") as string

    const { error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    } as Parameters<typeof authClient.signIn.email>[0] & {
      role: string
      plan: string
    })

    if (error) {
      toast.add({
        title: "Sign In failed",
        description: "Something went wrong. Please try again.",
      })
      return
    }
    toast.add({
      title: "Sign In successful",
      description: "Welcome To MentorLagbe",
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
        title: "Sign In failed",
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
        <CardHeader className="space-y-3 px-8 text-center">
          <div className="flex justify-center">
            <Image
              src="/assests/mentorLagbe.png"
              alt="MentorLagbe logo"
              width={280}
              height={77}
              priority
            />
          </div>
          <CardTitle className="text-2xl font-bold text-cyan-400 text-white">
            Welcome Back
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8">
          <form onSubmit={handleSubmit} className="space-y-5">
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
            <Button
              type="submit"
              className="h-12 w-full border-0 bg-blue-600 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-blue-500"
            >
              Sign In
            </Button>
            <p className="text-center text-xl text-cyan-400">Or</p>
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
          </form>
        </CardContent>

        <CardFooter className="justify-center border-white/10 bg-transparent px-8 pb-8">
          <p className="text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/auth/sign-up"
              className="font-medium text-cyan-400 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
