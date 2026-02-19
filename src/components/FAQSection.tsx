import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { faqs } from "@/data/products";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  return (
    <section className="py-16 bg-muted/30" id="faq">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-muted-foreground">
            Temukan jawaban untuk pertanyaan umum seputar produk kami
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faqCategory, catIndex) => (
            <div key={catIndex}>
              <h3 className="text-lg font-semibold mb-3 text-primary">
                {faqCategory.category}
              </h3>
              <div className="space-y-3">
                {faqCategory.items.map((faq, index) => {
                  const itemKey = `${catIndex}-${index}`;
                  return (
                    <div
                      key={itemKey}
                      className="rounded-lg border bg-card overflow-hidden"
                    >
                      <button
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                        onClick={() =>
                          setOpenIndex(openIndex === itemKey ? null : itemKey)
                        }
                      >
                        <span className="font-medium">{faq.question}</span>
                        <IconChevronDown
                          className={`h-5 w-5 text-muted-foreground transition-transform ${
                            openIndex === itemKey ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openIndex === itemKey && (
                        <div className="px-6 pb-4 text-muted-foreground">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
