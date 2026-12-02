import HowItWorks from "@/components/HowItWorks"

const HowItWorksPage = () => {
  return (
    <div>
      <section className="mx-auto mt-15  max-w-3xl px-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
          One platform for <span className="text-cyan-400">Tutors</span> and{" "}
          <span className="text-cyan-400">Students</span>
        </h1>
        <p className="mt-4 text-base  text-gray-400 sm:text-md">
          MentorLagbe is a tuition management platform that connects qualified
          Tutors, who offer subject-wise batches or 1-on-1 mentorship, with
          Students looking for personalized academic guidance.
        </p>
      </section>
      <HowItWorks />
    </div>
  )
}

export default HowItWorksPage
