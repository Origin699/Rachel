import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChefHat, Heart, Leaf, Clock, ArrowRight, Star } from "lucide-react";
import Layout from "@/components/layout/Layout";

const featuredDishes = [
  {
    name: "Jollof Rice Special",
    description: "Our signature smoky jollof rice with grilled chicken",
    price: "€8.50",
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop",
  },
  {
    name: "Freshly Baked Croissants",
    description: "Buttery, flaky pastries made fresh every morning",
    price: "€3.00",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop",
  },
  {
    name: "Nigerian Meat Pie",
    description: "Golden crust filled with seasoned minced meat",
    price: "€2.00",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
  },
  {
    name: "Fruit Parfait",
    description: "Layered yogurt with fresh fruits and granola",
    price: "€5.00",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
  },
];

const highlights = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish is prepared with care and passion",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source only the finest, freshest ingredients",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Quick and reliable delivery to your doorstep",
  },
  {
    icon: ChefHat,
    title: "Expert Chefs",
    description: "Skilled chefs with years of culinary experience",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&h=1080&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-background animate-fade-in-up">
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-6">
              Welcome to Racheal Kitchen
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              Where Every Meal is 
              <span className="text-accent"> Homemade with Love</span>
            </h1>
            <p className="text-lg md:text-xl text-background/80 mb-8 leading-relaxed">
              Experience the warmth and comfort of home cooking. From delicious Nigerian cuisine 
              to freshly baked pastries, we bring the taste of love to your table.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link to="/menu">
                  View Our Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10">
                <Link to="/catering">Book Catering</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => (
              <div 
                key={item.title}
                className="text-center p-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent font-medium">Our Specialties</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-4">
              Featured Dishes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most loved dishes, crafted with passion and the finest ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish, index) => (
              <Card 
                key={dish.name}
                className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <h3 className="font-serif text-lg font-semibold mb-1">{dish.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">{dish.price}</span>
                    <Button size="sm" variant="outline" className="text-xs">
                      Order Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/menu">
                View Full Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="Chef cooking"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg hidden md:block">
                <div className="text-center">
                  <span className="text-4xl font-serif font-bold">10+</span>
                  <p className="text-sm mt-1">Years of Excellence</p>
                </div>
              </div>
            </div>

            <div>
              <span className="text-accent font-medium">Our Story</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-6">
                A Journey of Passion & Flavor
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Racheal Kitchen started as a dream in a small home kitchen, where Racheal discovered 
                her love for cooking and sharing delicious meals with family and friends. What began 
                as simple home-cooked meals has blossomed into a beloved culinary destination.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Today, we continue that tradition of love and excellence, serving our community with 
                the same warmth and dedication that inspired us from the very beginning.
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience Our Delicious Food?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Whether it's a daily meal, special celebration, or corporate event, 
            we're here to make your culinary dreams come true.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/menu">Browse Menu</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/catering">Catering Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;