import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getFeaturedTutions } from "@/lib/actions/tutions"
import Image from "next/image"
import Marquee from "react-fast-marquee"

import { Notebook, User, Wifi, Building2 } from "lucide-react"
import ViewTuitionDetailsButton from "./ViewTutionDetailsButton"

type Tuition = {
  _id: string
  title: string
  description: string
  mode: string
  subject: string
  classLevel: string
  tutorName: string
  monthlyFee: string
  banner?: string
}

const LatestTutions = async () => {
  const tutions: Tuition[] = await getFeaturedTutions()

  return (
    <section
      // style={{
      //   backgroundImage: `url('/assests/background.png')`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      // }}
    >
      <section className="mx-auto w-full px-4 py-12 sm:px-6 lg:py-16">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Find Your Next Tuition
        </h2>

        {tutions.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No tuitions available right now.
          </p>
        ) : (
          <Marquee pauseOnHover autoFill speed={60}>
            {tutions.map((tuition) => (
              <Card
                key={tuition._id}
                className="group mx-3 my-3 w-72 shrink-0 overflow-hidden pt-0 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-80"
              >
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={tuition.banner || "/tuition-placeholder.jpg"}
                    alt={tuition.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-background/95 px-3 py-1 text-sm font-semibold text-foreground shadow">
                    ৳{tuition.monthlyFee}
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      /month
                    </span>
                  </span>
                </div>

                <CardHeader>
                  <CardTitle className="line-clamp-2 text-lg leading-snug">
                    {tuition.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex items-center gap-1">
                  <Notebook className="size-4" />
                  {tuition.subject}
                </CardContent>
                <CardContent className="flex items-center gap-1">
                  <User className="size-4" />
                  <span>{tuition.tutorName}</span>
                </CardContent>
                <CardContent className="flex items-center gap-1">
                  <Building2 className="size-4" />
                  <span>{tuition.classLevel}</span>
                </CardContent>
                <CardContent className="mt-auto flex items-center gap-2 text-sm text-muted-foreground">
                  <Wifi />
                  <span className="line-clamp-1">{tuition.mode}</span>
                </CardContent>

                <CardFooter>
                  <ViewTuitionDetailsButton id={tuition._id} />
                </CardFooter>
              </Card>
            ))}
          </Marquee>
        )}
      </section>
    </section>
  )
}

export default LatestTutions
