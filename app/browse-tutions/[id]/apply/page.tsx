import { notFound, redirect } from "next/navigation"
import { getSession } from "@/lib/core/server"
import { getTutionById } from "@/lib/actions/tutions"
import { ApplyForm } from "@/app/components/apply-form"

const ApplyPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  const session = await getSession()
  if (!session) {
    redirect(`/auth/sign-in`)
  }

  const tution = await getTutionById(id)
  if (!tution) notFound()

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white">Apply for this tuition</h1>
      <p className="mt-1 text-sm text-gray-400">
        {tution.title} · {tution.subject}
      </p>

      <ApplyForm
        defaultName={session.user.name}
        defaultEmail={session.user.email}
        hidden={{
          tutionId: tution._id,
          teacherId:tution.postId,
          tutionTitle: tution.title,
          subject: tution.subject,
          monthlyFee: tution.monthlyFee,
          tutorEmail: tution.tutorEmail,
          status: "pending",
        }}
      />
    </div>
  )
}

export default ApplyPage
