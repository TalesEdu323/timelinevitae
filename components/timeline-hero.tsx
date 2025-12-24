import Image from "next/image"
import { Sparkles, TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TimelineHero() {
  return (
    <section className="relative overflow-hidden bg-white py-16 px-6 md:py-24 border-b border-accent/20">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent-dark rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent rounded-full blur-3xl" />
      </div>
      {/* </CHANGE> */}

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center gap-8 md:gap-12">
          <div className="flex flex-col items-center gap-6">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-accent/20 hover:shadow-xl hover:border-accent/30 transition-all duration-500">
              <Image
                src="https://lp.taggo.com.br/wp-content/uploads/Copia-de-LOGO-PB-INSTAGRAM-1.png"
                alt="Vitae Essense - Aromas e Bem Estar"
                width={500}
                height={150}
                className="h-24 w-auto md:h-36 lg:h-44"
                priority
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent via-accent-dark/50 to-transparent" />
              <span className="text-accent-dark text-xs font-semibold tracking-[0.2em] uppercase">Produzido por</span>
              <div className="h-px w-12 bg-gradient-to-r from-transparent via-accent-dark/50 to-transparent" />
            </div>
            <div className="bg-accent/5 px-6 py-3 rounded-xl border border-accent/20">
              <Image
                src="https://lp.taggo.com.br/wp-content/uploads/new-logo.png"
                alt="Taggo Produtora"
                width={80}
                height={28}
                className="h-6 w-auto opacity-60"
              />
            </div>
            {/* </CHANGE> */}
          </div>

          <div className="max-w-5xl space-y-6">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent/30">
              <Sparkles className="h-5 w-5 text-accent-dark" />
              <span className="text-sm text-accent-dark font-semibold">Estratégia Semestral 2026</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl text-foreground text-balance leading-[1.05] tracking-tight font-medium">
              Vitae Essense
            </h1>

            <p className="text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed text-balance">
              Estratégia <span className="font-semibold text-accent-dark">B2C</span> integrando{" "}
              <span className="font-semibold text-accent-dark">numerologia</span> e{" "}
              <span className="font-semibold text-accent-dark">aromaterapia</span>
            </p>

            <p className="text-lg md:text-xl text-foreground/90 max-w-3xl mx-auto leading-relaxed">
              Planejamento completo de 6 meses conectando produtos personalizados, datas comemorativas estratégicas e o
              poder da numerologia para bem-estar
            </p>
            {/* </CHANGE> */}
          </div>

          <Button
            size="lg"
            className="hover:bg-accent text-white font-semibold px-10 py-7 text-lg md:text-xl rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group border border-accent-dark/20 bg-[rgba(228,101,69,1)]"
          >
            Explorar Timeline Completa
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Button>
          {/* </CHANGE> */}

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 w-full max-w-4xl">
            <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-5 md:p-7 border border-accent/30 hover:border-accent-dark hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-md">
              <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 group-hover:scale-105 transition-transform text-[rgba(214,96,66,1)]">
                6
              </p>
              <p className="text-sm md:text-base text-foreground font-semibold">Meses de Projeto</p>
            </div>
            <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-5 md:p-7 border border-accent/30 hover:border-accent-dark hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-md">
              <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 group-hover:scale-105 transition-transform text-[rgba(214,96,66,1)]">
                8
              </p>
              <p className="text-sm md:text-base text-foreground font-semibold">Fases Estratégicas</p>
            </div>
            <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-5 md:p-7 border border-accent/30 hover:border-accent-dark hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-md">
              <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 group-hover:scale-105 transition-transform text-[rgba(214,96,66,1)]">
                B2C
              </p>
              <p className="text-sm md:text-base text-foreground font-semibold">Foco Principal</p>
            </div>
            <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-5 md:p-7 border border-accent/30 hover:border-accent-dark hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-md">
              <div className="flex items-center justify-center gap-1 mb-2">
                <TrendingUp className="h-8 w-8 group-hover:scale-105 transition-transform text-[rgba(214,96,66,1)] md:w-16 md:h-16" />
              </div>
              <p className="text-sm md:text-base text-foreground font-semibold">{"Vendas em escala"}</p>
            </div>
          </div>
          {/* </CHANGE> */}
        </div>
      </div>
    </section>
  )
}
