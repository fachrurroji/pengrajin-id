import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconDownload, IconShieldCheck, IconTruck, IconHeadset } from "@tabler/icons-react";

export function HeroSection() {
  const guarantees = [
    {
      icon: IconDownload,
      text: "Instant Download",
    },
    {
      icon: IconShieldCheck,
      text: "Garansi Uang Kembali",
    },
    {
      icon: IconHeadset,
      text: "Support 24/7",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/10 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <Badge variant="outline" className="mb-6 text-sm px-4 py-1">
            🏠 #1 Marketplace Desain Rumah Indonesia
          </Badge>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Paket Desain Rumah
            <span className="block mt-2 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Siap Bangun Impianmu
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mb-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Hemat hingga <strong className="text-primary">90%</strong> biaya arsitek! 
            Dapatkan ratusan desain rumah siap pakai lengkap dengan gambar kerja, 
            RAB, dan 3D rendering.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="w-full sm:w-auto">
              Lihat Katalog
              <IconArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Konsultasi Gratis
            </Button>
          </div>

          {/* Guarantees */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {guarantees.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                <item.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="rounded-lg bg-background/80 backdrop-blur border p-4">
              <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Desain</p>
            </div>
            <div className="rounded-lg bg-background/80 backdrop-blur border p-4">
              <p className="text-2xl md:text-3xl font-bold text-primary">10K+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Pelanggan</p>
            </div>
            <div className="rounded-lg bg-background/80 backdrop-blur border p-4">
              <p className="text-2xl md:text-3xl font-bold text-primary">4.9</p>
              <p className="text-xs md:text-sm text-muted-foreground">Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
