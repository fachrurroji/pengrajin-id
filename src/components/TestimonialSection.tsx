import { IconStar, IconQuote } from "@tabler/icons-react";
import { testimonials } from "@/data/products";

export function TestimonialSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/30" id="testimoni">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
            Apa Kata Mereka?
          </h2>
          <p className="text-lg text-muted-foreground">
            Ribuan pelanggan sudah merasakan manfaatnya
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-xl border bg-card p-6 relative"
            >
              <IconQuote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
              
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <IconStar key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-muted-foreground mb-4 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 grid gap-8 md:grid-cols-4 text-center">
          <div>
            <p className="text-4xl font-bold text-primary">10,000+</p>
            <p className="text-muted-foreground">Pelanggan Puas</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary">500+</p>
            <p className="text-muted-foreground">Desain Tersedia</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary">4.9/5</p>
            <p className="text-muted-foreground">Rating Kepuasan</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary">24/7</p>
            <p className="text-muted-foreground">Support Online</p>
          </div>
        </div>
      </div>
    </section>
  );
}
