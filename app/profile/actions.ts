"use server"

import { revalidatePath } from "next/cache"
import { uploadImageToImgbb } from "@/lib/api/users"
import { updateProfileData } from "@/lib/api/profile"

export async function updateProfileAction(formData: FormData) {
  const userId = String(formData.get("userId") ?? "")
  const name = String(formData.get("name") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const file = formData.get("image")

  if (!userId || !name) {
    return { success: false, message: "User ID and name are required" }
  }

  try {
    let image: string | undefined

    if (file instanceof File && file.size > 0) {
      image = await uploadImageToImgbb(file)
    }

    await updateProfileData(userId, { name, phone, image })
    revalidatePath("/profile")

    return { success: true, message: "Profile updated" }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    }
  }
}
