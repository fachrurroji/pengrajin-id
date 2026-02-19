import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconCheck, IconShoppingCartPlus, IconEye } from "@tabler/icons-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discount = Math.round(
    ((product.originalPrice - product.promoPrice) / product.originalPrice) * 100
  );

  return (
    <Card
      className={`group relative flex flex-col overflow-hidden transition-all hover:shadow-lg ${
        product.popular ? "border-primary ring-2 ring-primary/20" : ""
      }`}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute left-3 top-3 z-10">
          <Badge className="bg-primary text-primary-foreground">
            {product.badge}
          </Badge>
        </div>
      )}

      {/* Discount Badge */}
      <div className="absolute right-3 top-3 z-10">
        <Badge variant="destructive" className="font-bold">
          -{discount}%
        </Badge>
      </div>

      {/* Product Image Placeholder */}
      <div className="h-40 bg-gradient-to-br from-primary/20 via-primary/10 to-background flex items-center justify-center">
        <div className="text-4xl font-bold text-primary/30">
          {product.title.match(/\d+/)?.[0] || "?"}+
        </div>
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-lg line-clamp-2">{product.title}</CardTitle>
        <CardDescription className="text-sm">
          {product.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {/* Features */}
        <ul className="space-y-1 text-sm">
          {product.features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">
              Rp {product.promoPrice.toLocaleString("id-ID")}
            </span>
          </div>
          <div className="text-sm text-muted-foreground line-through">
            Rp {product.originalPrice.toLocaleString("id-ID")}
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button
          className="flex-1"
          onClick={() => onAddToCart(product)}
        >
          <IconShoppingCartPlus className="mr-2 h-4 w-4" />
          Beli
        </Button>
        <Button variant="outline" size="icon">
          <IconEye className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
