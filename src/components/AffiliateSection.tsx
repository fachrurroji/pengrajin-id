import { Button } from "@/components/ui/button";
import { IconCoins, IconUsers, IconTrendingUp, IconBrandWhatsapp } from "@tabler/icons-react";

export function AffiliateSection() {
  const benefits = [
    {
      icon: IconCoins,
      title: "Komisi Menarik",
      description: "Dapatkan komisi hingga 30% dari setiap penjualan yang Anda hasilkan",
    },
    {
      icon: IconUsers,
      title: "Produk Laris",
      description: "Produk desain rumah sangat diminati oleh masyarakat Indonesia",
    },
    {
      icon: IconTrendingUp,
      title: "Pasar Besar",
      description: "Jutaan orang membutuhkan desain rumah setiap tahunnya",
    },
  ];

  const whatsappNumber = "6281234567890";
  const affiliateMessage = encodeURIComponent("Halo, saya tertarik untuk menjadi reseller/afiliasi Pengrajin.id. Mohon info lebih lanjut.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${affiliateMessage}`;

  return (
    <section className="py-16 bg-gradient-to-r from-primary/10 via-primary/5 to-background" id="afiliasi">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl border bg-card p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                Hasilkan Cuan Jutaan, Mau?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Jadilah mitra reseller Pengrajin.id dan dapatkan penghasilan tambahan 
                dengan menjual produk desain rumah kami. Tanpa modal besar, tanpa stok barang!
              </p>

              <ul className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <benefit.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{benefit.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="bg-green-600 hover:bg-green-700" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <IconBrandWhatsapp className="mr-2 h-5 w-5" />
                  Daftar Sekarang
                </a>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl font-bold text-primary mb-2">30%</p>
                  <p className="text-xl font-medium">Komisi</p>
                  <p className="text-muted-foreground">dari setiap penjualan</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium">
                Peluang Bisnis 🔥
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
