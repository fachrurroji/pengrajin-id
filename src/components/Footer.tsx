import { IconBrandInstagram, IconBrandFacebook, IconBrandYoutube, IconMail, IconPhone, IconMapPin } from "@tabler/icons-react";
import { articles } from "@/data/products";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-primary">Pengrajin</span>.id
            </h3>
            <p className="text-muted-foreground mb-4">
              Marketplace desain rumah siap pakai terlengkap di Indonesia. 
              Hemat biaya arsitek, bangun rumah impianmu!
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <IconBrandInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <IconBrandFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <IconBrandYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Menu Utama</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#produk" className="hover:text-foreground transition-colors">Katalog Produk</a></li>
              <li><a href="#testimoni" className="hover:text-foreground transition-colors">Testimoni</a></li>
              <li><a href="#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#afiliasi" className="hover:text-foreground transition-colors">Afiliasi</a></li>
            </ul>
          </div>

          {/* Blog */}
          <div>
            <h4 className="font-semibold mb-4">Artikel Terbaru</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {articles.slice(0, 4).map((post: { title: string; slug: string }, index: number) => (
                <li key={index}>
                  <a href="#" className="hover:text-foreground transition-colors line-clamp-1">
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <IconPhone className="h-4 w-4 text-primary" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <IconMail className="h-4 w-4 text-primary" />
                <span>hello@pengrajin.id</span>
              </li>
              <li className="flex items-start gap-2">
                <IconMapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2025 Pengrajin.id. Semua hak dilindungi.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Syarat & Ketentuan</a>
              <a href="#" className="hover:text-foreground transition-colors">Kebijakan Privasi</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
