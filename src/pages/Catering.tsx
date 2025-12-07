import { Check, Users, Building, Heart, Cake, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/layout/Layout";

const services = [
  {
    icon: Building,
    title: "Corporate Events",
    description: "Professional catering for meetings, conferences, and corporate celebrations.",
    features: ["Breakfast & Lunch Options", "Coffee Breaks", "Buffet Setup", "Customized Menus"],
  },
  {
    icon: Heart,
    title: "Wedding Catering",
    description: "Make your special day even more memorable with our exquisite wedding catering.",
    features: ["Full Menu Planning", "Cake & Desserts", "Service Staff", "Setup & Cleanup"],
  },
  {
    icon: Cake,
    title: "Birthday Parties",
    description: "From kids' parties to milestone celebrations, we've got you covered.",
    features: ["Custom Cakes", "Finger Foods", "Themed Menus", "Party Platters"],
  },
  {
    icon: Users,
    title: "Small Gatherings",
    description: "Intimate dinner parties, family reunions, and get-togethers.",
    features: ["Personalized Service", "Flexible Portions", "Home Delivery", "Setup Assistance"],
  },
];

const packages = [
  {
    name: "Essential",
    price: "€18",
    unit: "per person",
    description: "Perfect for casual gatherings",
    features: [
      "Choice of 2 main dishes",
      "2 side dishes",
      "1 drink option",
      "Basic setup",
      "Disposable serving ware",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "€28",
    unit: "per person",
    description: "Our most popular package",
    features: [
      "Choice of 3 main dishes",
      "3 side dishes",
      "2 drink options",
      "Dessert included",
      "Professional setup",
      "Quality serving ware",
      "Service staff (4 hrs)",
    ],
    popular: true,
  },
  {
    name: "Luxury",
    price: "€45",
    unit: "per person",
    description: "For unforgettable celebrations",
    features: [
      "Choice of 5 main dishes",
      "4 side dishes",
      "3 drink options",
      "Premium desserts",
      "Elegant table setup",
      "Fine china & glassware",
      "Full service staff (8 hrs)",
      "Event coordination",
    ],
    popular: false,
  },
];

const Catering = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1555244162-803834f70033?w=1920&h=800&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto text-background">
            <span className="text-accent font-medium">Celebrate with Us</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              Catering & Services
            </h1>
            <p className="text-background/80 text-lg leading-relaxed">
              From intimate gatherings to grand celebrations, let Racheal Kitchen 
              bring the magic of homemade cooking to your special events.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent font-medium">What We Offer</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">Our Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={service.title}
                className="border-border hover:shadow-lg transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground text-sm mt-1">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-accent shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-accent font-medium">Choose Your Package</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">Catering Packages</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              All packages can be customized to suit your specific needs and dietary requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <Card 
                key={pkg.name}
                className={`relative border-border animate-fade-in ${
                  pkg.popular ? "border-2 border-primary shadow-lg" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="font-serif text-2xl">{pkg.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-muted-foreground text-sm">/{pkg.unit}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">{pkg.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full mt-6 ${
                      pkg.popular 
                        ? "bg-primary hover:bg-primary/90" 
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Truck className="h-8 w-8 text-primary" />
                <span className="text-accent font-medium">Delivery Services</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                We Deliver to Your Doorstep
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Enjoy the convenience of having our delicious food delivered right to 
                  your location. We offer delivery services across Lagos and surrounding areas.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-accent" />
                    Same-day delivery available
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-accent" />
                    Hot food delivery in insulated containers
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-accent" />
                    Free delivery for orders above €100
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-accent" />
                    Setup services available on request
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1582564286939-400a311013a2?w=600&h=400&fit=crop"
                alt="Delivery service"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-accent font-medium">Get Started</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">Request a Quote</h2>
              <p className="text-muted-foreground mt-4">
                Fill out the form below and we'll get back to you with a customized quote.
              </p>
            </div>

            <Card className="border-border">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+234 xxx xxx xxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="event-type">Event Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corporate">Corporate Event</SelectItem>
                          <SelectItem value="wedding">Wedding</SelectItem>
                          <SelectItem value="birthday">Birthday Party</SelectItem>
                          <SelectItem value="gathering">Small Gathering</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date">Event Date</Label>
                      <Input id="date" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Input id="guests" type="number" placeholder="50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Details</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more about your event and any specific requirements..."
                      rows={4}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Catering;