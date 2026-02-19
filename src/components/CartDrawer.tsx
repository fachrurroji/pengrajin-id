import { Button } from "@/components/ui/button";
import {
  IconX,
  IconMinus,
  IconPlus,
  IconTrash,
  IconBrandWhatsapp,
  IconShoppingCart,
} from "@tabler/icons-react";
import type { CartItem } from "@/hooks/use-cart";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPrice: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  whatsappMessage: string;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  totalPrice,
  onUpdateQuantity,
  onRemove,
  onClear,
  whatsappMessage,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const whatsappNumber = "6281234567890";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-background shadow-xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <IconShoppingCart className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Keranjang</h2>
            </div>
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClear}
                  className="text-destructive hover:text-destructive"
                >
                  Kosongkan
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={onClose}>
                <IconX className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <IconShoppingCart className="mb-4 h-16 w-16 text-muted-foreground/30" />
                <p className="text-muted-foreground">Keranjang masih kosong</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tambahkan produk untuk melanjutkan
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 rounded-lg border p-3"
                  >
                    <div className="h-16 w-16 shrink-0 rounded bg-gradient-to-br from-primary/20 to-background flex items-center justify-center">
                      <span className="text-xs font-bold text-primary/50">
                        {item.product.title.match(/\d+/)?.[0] || "?"}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm line-clamp-2">
                        {item.product.title}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-primary">
                        Rp {item.product.promoPrice.toLocaleString("id-ID")}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.quantity - 1)
                            }
                          >
                            <IconMinus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.quantity + 1)
                            }
                          >
                            <IconPlus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => onRemove(item.product.id)}
                        >
                          <IconTrash className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Total</span>
                <span className="text-xl font-bold text-primary">
                  Rp {totalPrice.toLocaleString("id-ID")}
                </span>
              </div>

              <Button
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <IconBrandWhatsapp className="mr-2 h-5 w-5" />
                  Checkout via WhatsApp
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
