"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Camera, Loader2, UserRound } from "lucide-react"
import { toast } from "@/components/ui/toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { uploadProfileImage, updateProfileData } from "@/lib/api/profile"

type ProfileFormProps = {
  user: {
    id: string
    name: string
    email: string
    image?: string | null
    phone?: string
  }
}

export default function ProfileForm({ user }: ProfileFormProps) {
  const router = useRouter()

  const [name, setName] = useState(user.name || "")
  const [phone, setPhone] = useState(user.phone || "")
  const [image, setImage] = useState(user.image || "")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState("")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) return

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"]

    if (!allowedTypes.includes(file.type)) {
      toast.add({
        title: "Invalid Image",
        description: "Please select a JPG, PNG, WEBP, or GIF image.",
      })
      event.target.value = ""
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.add({
        title: "Image Too Large",
        description: "Please select an image smaller than 2 MB.",
      })
      event.target.value = ""
      return
    }

    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleCancel = () => {
    setName(user.name || "")
    setPhone(user.phone || "")
    setImage(user.image || "")
    setSelectedFile(null)
    setPreview("")
  }

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim()) {
      toast.add({
        title: "Name Required",
        description: "Please enter your name.",
      })
      return
    }

    try {
      setSaving(true)

      let imageUrl = image

      if (selectedFile) {
        imageUrl = await uploadProfileImage(selectedFile)
      }

      await updateProfileData(user.id, {
        name: name.trim(),
        phone: phone.trim(),
        ...(imageUrl ? { image: imageUrl } : {}),
      })

      setImage(imageUrl)
      setSelectedFile(null)
      setPreview("")

      toast.add({
        title: "Profile Updated",
        description: "Your profile has been updated successfully.",
      })

      router.refresh()
    } catch (error) {
      toast.add({
        title: "Update Failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      })
    } finally {
      setSaving(false)
    }
  }

  const profileImage = preview || image

  return (
    <div className="min-h-screen bg-[#080F1D] px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="mt-2 text-sm text-slate-400">
            Manage your personal information and profile picture.
          </p>
        </div>

        <Card className="border-slate-700 bg-[#111C2E] text-white">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="flex flex-col items-center gap-3">
                <div className="relative flex size-28 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-slate-800">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt="Profile picture"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <UserRound className="size-12 text-slate-400" />
                  )}
                </div>

                <Label
                  htmlFor="profile-image"
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-800"
                >
                  <Camera className="size-4" />
                  Change Profile Picture
                </Label>

                <Input
                  id="profile-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="hidden"
                  disabled={saving}
                />

                <p className="text-xs text-slate-500">
                  JPG, PNG, WEBP or GIF. Maximum 2 MB.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="border-slate-700 bg-[#0B1424]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    disabled
                    value={user.email || ""}
                    className="border-slate-700 bg-[#0B1424] text-slate-400"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="border-slate-700 bg-[#0B1424]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-700 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
