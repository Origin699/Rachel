import { Heart, Award, Users, Sparkles } from "lucide-react";
import Layout from "@/components/layout/Layout";

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "Every dish we create is infused with genuine love for cooking and serving our community.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "We never compromise on the quality of our ingredients or the care in our preparation.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building relationships and creating memorable experiences for every customer.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    description: "Striving for perfection in every meal, every service, and every interaction.",
  },
];

const milestones = [
  { year: "2014", event: "Racheal Kitchen was born in a small home kitchen" },
  { year: "2016", event: "Opened our first commercial kitchen" },
  { year: "2018", event: "Launched catering services for events" },
  { year: "2020", event: "Expanded delivery across Lagos" },
  { year: "2022", event: "Celebrated serving 10,000+ happy customers" },
  { year: "2024", event: "Continuing to grow and serve with love" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium">Our Story</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              About Racheal Kitchen
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A journey of passion, flavor, and love that started in a small kitchen 
              and grew into a beloved culinary destination.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-accent font-medium">Meet the Founder</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-6">
                The Heart Behind the Kitchen
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hello! I'm Racheal, the founder and heart of Racheal Kitchen. My love affair 
                  with cooking began in my grandmother's kitchen, where I learned that the best 
                  meals are made with fresh ingredients, patience, and most importantly, love.
                </p>
                <p>
                  Growing up in Lagos, I was surrounded by rich culinary traditions and diverse 
                  flavors that inspired my cooking style. What started as preparing meals for 
                  family and friends soon became a calling I couldn't ignore.
                </p>
                <p>
                  In 2014, I took a leap of faith and turned my passion into Racheal Kitchen. 
                  Today, I'm proud to lead a team of dedicated chefs and staff who share my 
                  commitment to excellence and genuine hospitality.
                </p>
                <p>
                  Every dish that leaves our kitchen carries a piece of my heart, and I'm 
                  grateful for every customer who allows us to be part of their special moments.
                </p>
              </div>
              <div className="mt-8 p-6 bg-muted rounded-lg border-l-4 border-primary">
                <p className="italic text-foreground font-serif text-lg">
                  "Food is not just nourishment for the body; it's nourishment for the soul. 
                  That's why we cook with love."
                </p>
                <p className="text-sm text-muted-foreground mt-2">— Racheal, Founder</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=700&fit=crop"
                  alt="Chef Racheal in the kitchen"
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground py-4 px-6 rounded-lg shadow-lg">
                  <span className="font-serif font-bold text-lg">Est. 2014</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-lg shadow-sm">
              <h3 className="font-serif text-2xl font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To bring the warmth and comfort of homemade cooking to every table we serve. 
                We are committed to using the freshest ingredients, traditional recipes passed 
                down through generations, and innovative culinary techniques to create 
                unforgettable dining experiences.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-sm">
              <h3 className="font-serif text-2xl font-bold mb-4 text-primary">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become Nigeria's most beloved kitchen, known not just for our delicious 
                food but for the love and care we put into every dish. We envision a future 
                where Racheal Kitchen is synonymous with quality, warmth, and culinary excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent font-medium">What Drives Us</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="text-center p-6 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent font-medium">Our Journey</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">Milestones</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div 
                key={milestone.year}
                className="flex gap-6 mb-8 last:mb-0 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <p className="text-foreground font-medium">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;