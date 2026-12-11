"use server"

import { uploadImageToImgbb, updateUserProfile } from "@/lib/api/users"
import { revalidatePath } from "next/cache"

export async function uploadProfileImage(
  userId: string,
  file: File
): Promise<{ url?: string; error?: string }> {
  try {
    const url = await uploadImageToImgbb(file)
    await updateUserProfile(userId, { image: url })
    revalidatePath("/profile")
    return { url }
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "Image upload failed",
    }
  }
}

export async function updateProfileData(
  userId: string,
  data: {
    name?: string
    email?: string
    phone?: string
  }
): Promise<{ error?: string }> {
  try {
    await updateUserProfile(userId, data)
    revalidatePath("/profile")
    return {}
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "Profile update failed",
    }
  }
}
