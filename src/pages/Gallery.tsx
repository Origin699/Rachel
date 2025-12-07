import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

const categories = ["All", "Food", "Kitchen", "Events", "Customers"];

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=400&fit=crop", category: "Food", title: "Jollof Rice Special" },
  { id: 2, src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=400&fit=crop", category: "Food", title: "Fresh Croissants" },
  { id: 3, src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop", category: "Kitchen", title: "Behind the Scenes" },
  { id: 4, src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop", category: "Events", title: "Wedding Catering" },
  { id: 5, src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop", category: "Food", title: "Birthday Cake" },
  { id: 6, src: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=400&fit=crop", category: "Kitchen", title: "Chef at Work" },
  { id: 7, src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop", category: "Events", title: "Birthday Party" },
  { id: 8, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", category: "Customers", title: "Happy Diners" },
  { id: 9, src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop", category: "Food", title: "Egusi Soup" },
  { id: 10, src: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop", category: "Events", title: "Corporate Event" },
  { id: 11, src: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&h=400&fit=crop", category: "Food", title: "French Toast" },
  { id: 12, src: "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=600&h=400&fit=crop", category: "Kitchen", title: "Fresh Ingredients" },
  { id: 13, src: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=400&fit=crop", category: "Food", title: "Wedding Cake" },
  { id: 14, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", category: "Customers", title: "Restaurant Ambiance" },
  { id: 15, src: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop", category: "Food", title: "Fresh Smoothies" },
  { id: 16, src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&h=400&fit=crop", category: "Kitchen", title: "Food Preparation" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium">Visual Journey</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              Our Gallery
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Take a visual tour through our kitchen, events, and the delicious dishes 
              we've had the pleasure of creating for our customers.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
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

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative aspect-[3/2] overflow-hidden rounded-lg cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-xs text-background/80 uppercase tracking-wider">
                      {image.category}
                    </span>
                    <h3 className="text-background font-serif font-semibold">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-background hover:text-accent transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <div 
            className="max-w-4xl max-h-[80vh] animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src.replace('w=600&h=400', 'w=1200&h=800')}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <span className="text-background/60 text-sm uppercase tracking-wider">
                {selectedImage.category}
              </span>
              <h3 className="text-background font-serif text-xl font-semibold">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
            Want to be part of our gallery?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Share your Racheal Kitchen experience on social media and tag us for a chance to be featured!
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" size="lg">
              @RachealKitchen
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;