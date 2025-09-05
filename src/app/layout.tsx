import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CoinGBit Exchange - Plataforma Profissional de Criptomoedas",
  description:
    "A mais avançada plataforma de trading de criptomoedas do Brasil. Negocie Bitcoin, Ethereum e muito mais com segurança e facilidade.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}

