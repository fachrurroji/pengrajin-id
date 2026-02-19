import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard } from "@/components/ProductCard";
import { TestimonialSection } from "@/components/TestimonialSection";
import { FAQSection } from "@/components/FAQSection";
import { AffiliateSection } from "@/components/AffiliateSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/hooks/use-cart";
import { products } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { IconFlame } from "@tabler/icons-react";

export default function HomePage() {
  const {
    items,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    generateWhatsAppMessage,
  } = useCart();

  const whatsappMessage = generateWhatsAppMessage();

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={totalItems} onCartClick={() => setIsOpen(true)} />

      <main>
        <HeroSection />

        {/* Product Catalog Section */}
        <section className="py-16" id="produk">
          <div className="mx-auto max-w-7xl px-6">
            {/* Section Header */}
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                <IconFlame className="mr-1 h-3 w-3 text-orange-500" />
                Promo Terbatas
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                Pilih Paket Desain Rumah
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Semua paket sudah termasuk gambar kerja lengkap, RAB detail, 
                dan gambar 3D. Tinggal serahkan ke tukang dan bangun!
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addItem}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <nav className="flex items-center gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-lg border bg-background text-sm font-medium hover:bg-muted">
                  1
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium hover:bg-muted">
                  2
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium hover:bg-muted">
                  3
                </button>
              </nav>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                Kenapa Pilih Pengrajin.id?
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-4">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="font-semibold mb-2">Hemat 90%</h3>
                <p className="text-sm text-muted-foreground">
                  Dibanding konsultasi arsitek profesional
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-2xl">📐</span>
                </div>
                <h3 className="font-semibold mb-2">Lengkap</h3>
                <p className="text-sm text-muted-foreground">
                  Denah, potongan, 3D, RAB - semua ada
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold mb-2">Instant</h3>
                <p className="text-sm text-muted-foreground">
                  Download langsung setelah pembayaran
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="font-semibold mb-2">Support</h3>
                <p className="text-sm text-muted-foreground">
                  Konsultasi gratis dengan tim kami
                </p>
              </div>
            </div>
          </div>
        </section>

        <TestimonialSection />
        <FAQSection />
        <AffiliateSection />

        {/* CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/80">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4 text-primary-foreground">
              Siap Membangun Rumah Impian?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Dapatkan paket desain rumah terbaik sekarang juga!
            </p>
            <a
              href="#produk"
              className="inline-flex items-center justify-center rounded-lg bg-background px-8 py-3 text-lg font-semibold text-primary hover:bg-background/90 transition-colors"
            >
              Lihat Katalog
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        totalPrice={totalPrice}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
        onClear={clearCart}
        whatsappMessage={whatsappMessage}
      />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20produk%20Pengrajin.id"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition-colors"
      >
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
