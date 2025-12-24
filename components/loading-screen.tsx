"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Sparkles } from "lucide-react"

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 25)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent-dark rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-md w-full">
        <div className="bg-white p-6 rounded-2xl shadow-2xl animate-float">
          <Image
            src="https://lp.taggo.com.br/wp-content/uploads/Copia-de-LOGO-PB-INSTAGRAM-1.png"
            alt="Vitae Essense"
            width={280}
            height={90}
            className="h-20 w-auto md:h-24"
            priority
          />
        </div>

        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-accent-dark animate-pulse" />
            <h2 className="text-2xl font-semibold text-foreground">Carregando Timeline</h2>
            <Sparkles className="h-5 w-5 text-accent-dark animate-pulse" />
          </div>
          <p className="text-base text-foreground/80">Preparando sua estratégia de marketing...</p>
        </div>

        <div className="w-full space-y-3">
          <div className="h-2 bg-neutral/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent via-accent-dark to-accent rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-sm text-foreground font-mono">{progress}%</p>
        </div>

        <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full border border-accent/20 animate-pulse">
          <span className="text-sm text-accent-dark font-medium">✨ Estratégia com Numerologia & Aromaterapia</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
