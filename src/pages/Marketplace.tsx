import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIAssistant } from "@/components/AIAssistant";
import { Search, ShoppingCart, Star, Package, Leaf, Bug, Droplets } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "@/hooks/use-toast";

const categories = [
  { id: "all", label: "All Products", icon: Package },
  { id: "fertilizers", label: "Fertilizers", icon: Leaf },
  { id: "pesticides", label: "Pesticides", icon: Bug },
  { id: "seeds", label: "Seeds", icon: Droplets },
];

const products = [
  { id: 1, name: "Organic NPK Fertilizer", category: "fertilizers", price: 450, rating: 4.8, seller: "GreenFarm Co.", image: "🌿" },
  { id: 2, name: "Neem Oil Pesticide", category: "pesticides", price: 320, rating: 4.6, seller: "AgroShield", image: "🛡️" },
  { id: 3, name: "Hybrid Tomato Seeds", category: "seeds", price: 180, rating: 4.9, seller: "SeedMaster", image: "🍅" },
  { id: 4, name: "Potash Fertilizer 5kg", category: "fertilizers", price: 580, rating: 4.7, seller: "FarmNutrients", image: "💚" },
  { id: 5, name: "Bio Fungicide", category: "pesticides", price: 420, rating: 4.5, seller: "BioGuard", image: "🔬" },
  { id: 6, name: "Basmati Rice Seeds", category: "seeds", price: 250, rating: 4.8, seller: "RiceKing", image: "🌾" },
  { id: 7, name: "Micronutrient Mix", category: "fertilizers", price: 380, rating: 4.6, seller: "NutriGrow", image: "⚗️" },
  { id: 8, name: "Organic Wheat Seeds", category: "seeds", price: 200, rating: 4.7, seller: "WheatPro", image: "🌾" },
];

const Marketplace = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart, totalItems } = useCart();
  const { t } = useLanguage();

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({ id: product.id, name: product.name, price: product.price, seller: product.seller, image: product.image });
    toast({ title: "Added to cart!", description: "Product added successfully" });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground mb-2">
              {t('marketplace.title')}
            </h1>
            <p className="text-muted-foreground">
              {t('marketplace.subtitle')}
            </p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0" onClick={() => navigate('/checkout')}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            {t('marketplace.cart')} ({totalItems})
          </Button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className="whitespace-nowrap"
              >
                <cat.icon className="w-4 h-4 mr-2" />
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="glass-card rounded-xl p-4 hover:scale-105 transition-transform">
              <div className="text-6xl text-center mb-4">{product.image}</div>
              <h3 className="font-semibold text-foreground text-sm mb-1 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-2">{product.seller}</p>
              <div className="flex items-center gap-1 mb-3">
                <Star className="w-3 h-3 text-amber-500" />
                <span className="text-xs text-muted-foreground">{product.rating}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary">₹{product.price}</span>
                <Button size="sm" onClick={() => handleAddToCart(product)}>
                  {t('marketplace.add')}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No products found</p>
          </div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Marketplace;
