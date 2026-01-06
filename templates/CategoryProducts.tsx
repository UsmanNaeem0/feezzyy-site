import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ChevronLeft, Loader2, Heart, Eye } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useProducts, useCategories } from "@/lib/api";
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

export default function CategoryProducts() {
  const [match, params] = useRoute("/category/:slug");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { data: allProducts, isLoading: productsLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  if (!match) return null;

  const category = categories?.find((c) => c.slug === params?.slug);
  const filteredProducts = allProducts?.filter((p) => p.category === params?.slug) || [];

  // Cleanup logs
  if (allProducts && params?.slug) {
    console.log("Debug - URL Slug:", params.slug);
    console.log("Debug - All Categories:", categories?.map(c => c.slug));
    console.log("Debug - Product Categories:", Array.from(new Set(allProducts.map(p => p.category))));
  }

  const isLoading = productsLoading || categoriesLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FFF8E7]">
        <Navigation />
        <div className="flex items-center justify-center py-40">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-[#FFF8E7]">
        <Navigation />
        <div className="container mx-auto px-4 py-40 text-center">
          <h1 className="font-serif text-4xl font-bold text-[#3E2723] mb-4">Category Not Found</h1>
          <Link href="/">
            <Button className="bg-[#F6C76B] hover:bg-[#E5B65A] text-[#3E2723]">Back Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <Navigation />
      
      <main ref={ref} className="pt-32 pb-20 relative overflow-hidden">
        {/* Decorative Honey Drops */}
        <div className="absolute top-40 right-[-50px] w-64 h-64 bg-[#F6C76B]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-[-50px] w-80 h-80 bg-[#FDF3E6] rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumbs/Back */}
          <div className="mb-12">
            <Link href="/" className="inline-flex items-center text-[#3E2723]/60 hover:text-[#F6C76B] transition-colors gap-2 text-sm font-medium">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Category Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="mb-16 text-center"
          >
            <Badge variant="outline" className="border-[#F6C76B] text-[#F6C76B] mb-4 uppercase tracking-widest px-4 py-1">
              Natural Skincare
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#3E2723] mb-6" data-testid={`text-category-title-${params?.slug}`}>
              {category.name}
            </h1>
            <p className="text-[#3E2723]/70 text-lg max-w-2xl mx-auto leading-relaxed" data-testid={`text-category-description-${params?.slug}`}>
              {category.description}
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group border-none shadow-none bg-transparent h-full flex flex-col relative" data-testid={`card-product-${product.id}`}>
                  <CardHeader className="p-0 mb-4 relative overflow-hidden rounded-2xl bg-white/50 aspect-[4/5]">
                    <Link href={`/product/${product.id}`} className="block w-full h-full">
                      <img
                        src={productImages[product.name] || faceCreamImg}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </Link>
                    
                    {/* Action Buttons Overlay */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 shadow-lg hover:bg-[#F6C76B] hover:text-[#3E2723] transition-colors">
                        <Heart className="w-5 h-5" />
                      </Button>
                      <Link href={`/product/${product.id}`}>
                        <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 shadow-lg hover:bg-[#F6C76B] hover:text-[#3E2723] transition-colors">
                          <Eye className="w-5 h-5" />
                        </Button>
                      </Link>
                    </div>

                    {product.originalPrice && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-[#F6C76B] text-[#3E2723] font-bold px-3 py-1">
                          SAVE ${(product.originalPrice - product.price).toFixed(2)}
                        </Badge>
                      </div>
                    )}

                    {/* Quick Add Button */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <Button 
                        className="w-full bg-[#3E2723] hover:bg-[#F6C76B] text-white hover:text-[#3E2723] rounded-full py-6 font-semibold shadow-xl transition-all duration-300"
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
                        <div key={i} className="w-3 h-3 text-[#F6C76B] fill-current">★</div>
                      ))}
                    </div>
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-serif text-xl text-[#3E2723] mb-2 hover:text-[#F6C76B] transition-colors cursor-pointer">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="mt-auto">
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-xl font-bold text-[#F6C76B]">
                          ${Number(product.price).toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-base text-[#3E2723]/40 line-through font-medium">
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

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white/30 rounded-3xl border-2 border-dashed border-[#F6C76B]/20">
              <p className="text-[#3E2723]/50 text-xl font-serif italic">
                Our craftsmen are currently preparing new treasures for this collection...
              </p>
              <Link href="/">
                <Button variant="link" className="text-[#F6C76B] mt-4 font-bold text-lg">
                  Explore Best Sellers
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
