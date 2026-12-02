import Link from "next/link"
import Image from "next/image"
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa"
import { cn } from "@/lib/utils"
import { MdEmail } from "react-icons/md"
import { FaLocationDot } from "react-icons/fa6"

const FOOTER_LINKS = [
  {
    title: "Platform",
    items: [
      { name: "Home", href: "/" },
      { name: "Browse Tuitions", href: "/browse-tuitions" },
      { name: "Pricing", href: "/pricing" },
      { name: "How It Works", href: "/how-it-works" },
    ],
  },
] as const

const CONTACT_INFO_LINKS = [
  {
    title: "Contact Info",
    items: [
      {
        icon: <MdEmail />,
        name: "Email",
        text: "contact@mentorlagbe.com",
      },
      { icon: <FaPhoneAlt />, name: "Phone", text: "+8801317816767" },
      { icon: <FaLocationDot />, name: "Address", text: "Dhaka, Bangladesh" },
    ],
  },
]

const SOCIAL_LINKS = [
  { name: "Facebook", href: "#", icon: <FaFacebook /> },
  { name: "Twitter", href: "#", icon: <FaTwitter /> },
  { name: "Instagram", href: "#", icon: <FaInstagram /> },
  { name: "LinkedIn", href: "#", icon: <FaLinkedin /> },
] as const

function SocialLink({
  name,
  href,
  icon,
}: {
  name: string
  href: string
  icon: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300",
        "transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
    >
      <span className="text-sm" aria-hidden="true">
        {icon}
      </span>
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-black/40 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pt-16 pb-8 md:pb-16 lg:pt-24 lg:pb-16">
          <div className="mb-12 grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="mb-4 inline-flex items-center gap-2">
                <Image
                  src="/assests/mentorLagbe.png"
                  alt="MentorLagbe Logo"
                  width={260}
                  height={160}
                  className="h-auto w-44 sm:w-52 md:w-full md:max-w-[260px]"
                />
              </Link>
              <p className="max-w-[280px] text-sm leading-relaxed text-gray-400">
                Find your perfect tutor or share your expertise with students
                across Bangladesh
              </p>
            </div>

            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-semibold tracking-wider text-gray-300 uppercase">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-gray-400 transition-colors hover:text-cyan-400"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {CONTACT_INFO_LINKS.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-semibold tracking-wider text-gray-300 uppercase">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <a
                        aria-label={item.name}
                        {...(item.text.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="flex items-start gap-3 text-sm text-gray-400 transition-colors hover:text-cyan-400"
                      >
                        <span
                          className="mt-0.5 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span className="break-words">{item.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="ml-4 mb-2">CONTACT WITH US </h2>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <SocialLink key={social.name} {...social} />
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 pb-4 md:pb-12">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-gray-500 md:flex-row">
            <p className="leading-relaxed">
              © {new Date().getFullYear()} MentorLagbe. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/terms"
                className="transition-colors hover:text-cyan-400"
              >
                Terms of Service
              </Link>
              <Link
                href="/privacy"
                className="transition-colors hover:text-cyan-400"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
