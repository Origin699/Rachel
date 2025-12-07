import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const testimonials = [
  {
    id: 1,
    name: "Adaeze Okonkwo",
    role: "Wedding Client",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    text: "Racheal Kitchen catered our wedding and it was absolutely perfect! Every guest complimented the food, and the jollof rice was the talk of the party. Thank you for making our special day even more memorable!",
  },
  {
    id: 2,
    name: "Chukwudi Eze",
    role: "Corporate Client",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    text: "We've been using Racheal Kitchen for our company events for over two years now. The consistency in quality and service is remarkable. Our employees always look forward to the catering days!",
  },
  {
    id: 3,
    name: "Folake Adeleke",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    text: "I order breakfast from Racheal Kitchen at least three times a week. The akara and pap set is my absolute favorite! Always fresh, always delicious, and the delivery is always on time.",
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    role: "Birthday Party Host",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    text: "Ordered the party package for my daughter's 10th birthday and it exceeded all expectations. The kids loved the chin chin and meat pies! Will definitely be ordering again.",
  },
  {
    id: 5,
    name: "Ngozi Okoro",
    role: "Food Blogger",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop",
    rating: 5,
    text: "As someone who reviews food for a living, I can confidently say Racheal Kitchen serves some of the best homemade Nigerian food in Lagos. The egusi soup is chef's kiss!",
  },
  {
    id: 6,
    name: "Tunde Bakare",
    role: "Wedding Client",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    text: "From the tasting session to the wedding day, Racheal and her team were professional and accommodating. They even created a special menu item for my mother's dietary needs.",
  },
  {
    id: 7,
    name: "Blessing Obi",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 4,
    text: "The croissants from Racheal Kitchen are simply the best in town! Perfectly flaky and buttery. I've tried many bakeries, but nothing compares.",
  },
  {
    id: 8,
    name: "Kemi Johnson",
    role: "Corporate Event Planner",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    rating: 5,
    text: "I recommend Racheal Kitchen to all my corporate clients. They understand the importance of presentation and timing. Never had a single complaint from any event they've catered.",
  },
  {
    id: 9,
    name: "Samuel Adeyemi",
    role: "Family Gathering Host",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    rating: 5,
    text: "Had them cater for my family reunion of 80 people. The variety was amazing - something for everyone! My elderly grandmother particularly loved the pepper soup.",
  },
];

const featuredTestimonial = testimonials[0];

const Testimonials = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium">Customer Love</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              What Our Customers Say
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Don't just take our word for it. Here's what our valued customers 
              have to say about their Racheal Kitchen experience.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-border bg-muted overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="shrink-0">
                  <img
                    src={featuredTestimonial.image}
                    alt={featuredTestimonial.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-accent"
                  />
                </div>
                <div>
                  <Quote className="h-10 w-10 text-accent/30 mb-4" />
                  <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                    {featuredTestimonial.text}
                  </p>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="h-5 w-5 fill-accent text-accent" 
                      />
                    ))}
                  </div>
                  <div>
                    <p className="font-serif font-semibold text-lg">{featuredTestimonial.name}</p>
                    <p className="text-muted-foreground text-sm">{featuredTestimonial.role}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(1).map((testimonial, index) => (
              <Card 
                key={testimonial.id}
                className="border-border bg-card hover:shadow-md transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${
                          i < testimonial.rating 
                            ? "fill-accent text-accent" 
                            : "text-muted"
                        }`} 
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-muted-foreground text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary">10K+</div>
              <p className="text-muted-foreground mt-2">Happy Customers</p>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary">500+</div>
              <p className="text-muted-foreground mt-2">Events Catered</p>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary">4.9</div>
              <p className="text-muted-foreground mt-2">Average Rating</p>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary">10+</div>
              <p className="text-muted-foreground mt-2">Years of Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied customers who have made Racheal Kitchen 
            their go-to choice for delicious homemade food.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/menu"
              className="inline-flex items-center justify-center h-11 px-8 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-colors"
            >
              View Our Menu
            </a>
            <a 
              href="/contact"
              className="inline-flex items-center justify-center h-11 px-8 border border-primary-foreground/30 text-primary-foreground font-medium rounded-md hover:bg-primary-foreground/10 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;