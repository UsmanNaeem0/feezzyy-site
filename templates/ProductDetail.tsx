import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, ChevronLeft, Loader2, Star, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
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

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { data: allProducts, isLoading, error } = useFeaturedProducts();

  if (!match) return null;

  const product = allProducts?.find((p) => p.id === params?.id);

  if (isLoading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-secondary/20 to-background">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Link href="/#shop">
              <Button className="bg-gradient-to-r from-primary to-amber-400 text-primary-foreground">Back to Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main ref={ref} className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-10 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="mb-12"
          >
            <Link href="/#shop">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground" data-testid="button-back-to-products">
                <ChevronLeft className="w-4 h-4" />
                Back to Shop
              </Button>
            </Link>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/30 to-amber-400/10 rounded-2xl blur-2xl"></div>
              <div className="relative w-full aspect-square bg-gradient-to-br from-secondary/50 via-background to-secondary/30 rounded-2xl overflow-hidden shadow-lg border border-primary/20">
                <img
                  src={productImages[product.name] || faceCreamImg}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid={`img-product-detail-${product.id}`}
                />
                {product.originalPrice && (
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <Badge className="absolute top-8 right-8 bg-gradient-to-r from-primary to-amber-400 text-primary-foreground text-lg px-6 py-2 shadow-lg" data-testid={`badge-sale-detail-${product.id}`}>
                      On Sale
                    </Badge>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Product Info Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-between"
            >
              {/* Header */}
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-widest" data-testid={`text-product-category-${product.id}`}>
                  {product.category}
                </span>

                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-4 leading-tight" data-testid={`text-product-title-${product.id}`}>
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" data-testid={`star-${product.id}-${i}`} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(127 reviews)</span>
                </div>

                {/* Price */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex items-baseline gap-4 mb-8"
                >
                  <span className="text-5xl font-bold bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent" data-testid={`text-price-detail-${product.id}`}>
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl text-muted-foreground line-through" data-testid={`text-original-price-detail-${product.id}`}>
                      ${product.originalPrice}
                    </span>
                  )}
                </motion.div>

                {/* Description */}
                <p className="text-muted-foreground text-lg leading-relaxed mb-8" data-testid={`text-description-detail-${product.id}`}>
                  {product.description}
                </p>

                {/* Benefits */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="space-y-3 mb-8 p-6 bg-gradient-to-br from-secondary/40 to-secondary/20 rounded-xl border border-primary/20"
                  data-testid={`features-card-${product.id}`}
                >
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Key Benefits</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex gap-3 items-start">
                      <span className="text-primary text-lg flex-shrink-0">✓</span>
                      <span>100% natural & organic ingredients sourced from trusted suppliers</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-primary text-lg flex-shrink-0">✓</span>
                      <span>Luxurious texture that glides effortlessly onto skin</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-primary text-lg flex-shrink-0">✓</span>
                      <span>Fast-absorbing with zero greasy residue</span>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-primary text-lg flex-shrink-0">✓</span>
                      <span>Dermatologist-tested, vegan & cruelty-free</span>
                    </li>
                  </ul>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex gap-4"
              >
                <Button
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-primary to-amber-400 hover:from-amber-400 hover:to-primary text-primary-foreground py-7 text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  data-testid={`button-add-to-cart-detail-${product.id}`}
                >
                  <ShoppingCart className="w-5 h-5 mr-3" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6 border-2 border-primary/30 hover:border-primary"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  data-testid={`button-wishlist-${product.id}`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-primary text-primary" : ""}`} />
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            <Card className="bg-gradient-to-br from-secondary/30 to-secondary/10 border-primary/20 overflow-hidden group hover-elevate" data-testid="card-shipping">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary/20 to-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-amber-400/30 transition-all duration-300"
                >
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9-4v4m4-4v4" />
                  </svg>
                </motion.div>
                <h3 className="font-serif font-semibold text-foreground mb-2">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $50 worldwide</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/30 to-secondary/10 border-primary/20 overflow-hidden group hover-elevate" data-testid="card-returns">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary/20 to-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-amber-400/30 transition-all duration-300"
                >
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </motion.div>
                <h3 className="font-serif font-semibold text-foreground mb-2">30-Day Returns</h3>
                <p className="text-sm text-muted-foreground">Hassle-free returns & exchanges</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/30 to-secondary/10 border-primary/20 overflow-hidden group hover-elevate" data-testid="card-support">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary/20 to-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-amber-400/30 transition-all duration-300"
                >
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5-4a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </motion.div>
                <h3 className="font-serif font-semibold text-foreground mb-2">Expert Support</h3>
                <p className="text-sm text-muted-foreground">Dedicated customer service team</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
