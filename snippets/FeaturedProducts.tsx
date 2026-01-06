import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Loader2, Heart, Eye } from "lucide-react";
import { useFeaturedProducts } from "@/lib/api";
import faceCreamImg from "@assets/generated_images/Luxury_face_cream_jar_8c6c95d9.png";
import serumImg from "@assets/generated_images/Honey_serum_bottle_50b3d3cc.png";
import lotionImg from "@assets/generated_images/Body_lotion_bottle_ad422846.png";
import maskImg from "@assets/generated_images/Honey_mask_jar_16eeb523.png";

const productImages: Record<string, string> = {
  "Milk & Honey Face Cream": faceCreamImg,
  "Golden Honey Serum": serumImg,
  "Nourishing Body Lotion": lotionImg,
  "Honey Glow Mask": maskImg,
};

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { data: products, isLoading, error } = useFeaturedProducts();

  return (
    <section
      id="products"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-secondary/30 via-background to-secondary/20 relative overflow-hidden"
      data-testid="section-products"
    >
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Premium Collection</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4" data-testid="text-products-title">
            Our Bestsellers
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Discover our most-loved products, crafted with the finest natural ingredients
          </p>
        </motion.div>

        {isLoading && (
          <div className="flex justify-center items-center py-20" data-testid="loading-products">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-20" data-testid="error-products">
            <p className="text-muted-foreground">Failed to load products. Please try again later.</p>
          </div>
        )}

        {products && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group border-none shadow-none bg-transparent h-full flex flex-col relative" data-testid={`card-product-${product.id}`}>
                  <CardHeader className="p-0 mb-4 relative overflow-hidden rounded-2xl bg-white/50 aspect-[4/5]">
                    <Link href={`/product/${product.id}`} className="block w-full h-full" data-testid={`link-product-img-${product.id}`}>
                      <img
                        src={productImages[product.name] || faceCreamImg}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        data-testid={`img-product-${product.id}`}
                      />
                    </Link>
                    
                    {/* Action Buttons Overlay */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Heart className="w-5 h-5" />
                      </Button>
                      <Link href={`/product/${product.id}`}>
                        <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                          <Eye className="w-5 h-5" />
                        </Button>
                      </Link>
                    </div>

                    {product.originalPrice && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground font-bold px-3 py-1">
                          SAVE ${(product.originalPrice - product.price).toFixed(2)}
                        </Badge>
                      </div>
                    )}

                    {/* Quick Add Button */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <Button 
                        className="w-full bg-foreground hover:bg-primary text-background hover:text-primary-foreground rounded-full py-6 font-semibold shadow-xl transition-all duration-300"
                        data-testid={`button-add-to-cart-${product.id}`}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Quick Add
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 text-center flex-1 flex flex-col">
                    <div className="flex justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-3 h-3 text-primary fill-current">★</div>
                      ))}
                    </div>
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-serif text-xl text-foreground mb-2 hover:text-primary transition-colors cursor-pointer" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h3>
                    </Link>
                    <div className="mt-auto">
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                          ${Number(product.price).toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-base text-muted-foreground line-through font-medium" data-testid={`text-product-original-price-${product.id}`}>
                            ${Number(product.originalPrice).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {products && products.length === 0 && (
          <div className="text-center py-20" data-testid="empty-products">
            <p className="text-muted-foreground">No products available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
