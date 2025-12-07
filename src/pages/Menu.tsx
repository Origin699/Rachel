import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Pastries",
  "Drinks",
  "Special Orders",
  "Catering",
];

const menuItems = [
  // Breakfast
  { id: 1, name: "Classic Breakfast Platter", description: "Eggs, toast, sausages, baked beans, and fresh fruits", price: "€6.00", category: "Breakfast", image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop", rating: 5 },
  { id: 2, name: "Akara & Pap Set", description: "Traditional bean cakes with creamy pap and honey", price: "€3.00", category: "Breakfast", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=400&h=300&fit=crop", rating: 5 },
  { id: 3, name: "French Toast Deluxe", description: "Golden french toast with berries and maple syrup", price: "€5.00", category: "Breakfast", image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop", rating: 4 },
  { id: 4, name: "Omelette Supreme", description: "Three-egg omelette with vegetables and cheese", price: "€4.50", category: "Breakfast", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop", rating: 5 },
  
  // Lunch
  { id: 5, name: "Jollof Rice Special", description: "Smoky party jollof with grilled chicken", price: "€8.50", category: "Lunch", image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop", rating: 5 },
  { id: 6, name: "Fried Rice Combo", description: "Nigerian fried rice with mixed vegetables and protein", price: "€8.00", category: "Lunch", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop", rating: 5 },
  { id: 7, name: "Egusi Soup & Pounded Yam", description: "Rich egusi soup with tender meat and pounded yam", price: "€10.00", category: "Lunch", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop", rating: 5 },
  { id: 8, name: "Pepper Soup", description: "Spicy catfish pepper soup with plantain", price: "€9.50", category: "Lunch", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop", rating: 4 },
  { id: 9, name: "Grilled Chicken Salad", description: "Fresh greens with grilled chicken and vinaigrette", price: "€7.00", category: "Lunch", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop", rating: 5 },
  
  // Pastries
  { id: 10, name: "Fresh Croissants", description: "Buttery, flaky croissants baked fresh daily", price: "€3.00", category: "Pastries", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop", rating: 5 },
  { id: 11, name: "Meat Pie", description: "Golden pastry filled with seasoned minced meat", price: "€2.00", category: "Pastries", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop", rating: 5 },
  { id: 12, name: "Chicken Pie", description: "Flaky crust with creamy chicken filling", price: "€2.25", category: "Pastries", image: "https://images.unsplash.com/photo-1608039829572-43de69049711?w=400&h=300&fit=crop", rating: 4 },
  { id: 13, name: "Sausage Roll", description: "Puff pastry wrapped around seasoned sausage", price: "€1.50", category: "Pastries", image: "https://images.unsplash.com/photo-1517433367941-f210f9c2de06?w=400&h=300&fit=crop", rating: 5 },
  { id: 14, name: "Chin Chin", description: "Crunchy Nigerian snack, perfect with tea", price: "€1.25", category: "Pastries", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop", rating: 5 },
  
  // Drinks
  { id: 15, name: "Fresh Fruit Smoothie", description: "Blend of seasonal fruits with yogurt", price: "€4.00", category: "Drinks", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop", rating: 5 },
  { id: 16, name: "Zobo", description: "Traditional hibiscus drink with ginger and pineapple", price: "€2.00", category: "Drinks", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop", rating: 5 },
  { id: 17, name: "Chapman", description: "Nigerian cocktail with sprite and grenadine", price: "€3.00", category: "Drinks", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop", rating: 4 },
  { id: 18, name: "Fresh Orange Juice", description: "100% fresh squeezed orange juice", price: "€2.50", category: "Drinks", image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop", rating: 5 },
  
  // Special Orders
  { id: 19, name: "Birthday Cake", description: "Custom decorated cake for your special day", price: "From €35", category: "Special Orders", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop", rating: 5 },
  { id: 20, name: "Wedding Cake", description: "Elegant multi-tier wedding cakes", price: "From €120", category: "Special Orders", image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400&h=300&fit=crop", rating: 5 },
  { id: 21, name: "Party Platters", description: "Assorted finger foods for your events", price: "From €60", category: "Special Orders", image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop", rating: 5 },
  
  // Catering
  { id: 22, name: "Corporate Lunch Package", description: "Complete lunch setup for 10-50 guests", price: "From €12/person", category: "Catering", image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop", rating: 5 },
  { id: 23, name: "Wedding Catering", description: "Full-service catering for your big day", price: "Custom Quote", category: "Catering", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop", rating: 5 },
  { id: 24, name: "Birthday Party Package", description: "Complete party food and setup", price: "From €250", category: "Catering", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop", rating: 5 },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium">Discover Our Flavors</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              Our Menu
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From hearty breakfasts to delicious lunch options, freshly baked pastries 
              to refreshing drinks - we have something for every craving.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border sticky top-20 bg-background z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full",
                  activeCategory === category && "bg-primary text-primary-foreground"
                )}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <Card 
                key={item.id}
                className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={cn(
                          "h-4 w-4",
                          i < item.rating ? "fill-accent text-accent" : "text-muted"
                        )} 
                      />
                    ))}
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-1">{item.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">{item.price}</span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-xs">
                      Order Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            We also take special orders! Contact us to discuss your custom menu requirements.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Menu;