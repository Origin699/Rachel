import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Layout from "@/components/layout/Layout";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+234 123 456 7890", "+234 987 654 3210"],
    action: "tel:+2341234567890",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["hello@rachealkitchen.com", "orders@rachealkitchen.com"],
    action: "mailto:hello@rachealkitchen.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Culinary Street", "Victoria Island, Lagos, Nigeria"],
    action: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon - Sat: 7:00 AM - 9:00 PM", "Sunday: 8:00 AM - 6:00 PM"],
    action: null,
  },
];

const socialLinks = [
  { icon: Instagram, name: "Instagram", handle: "@rachealkitchen", url: "#" },
  { icon: Facebook, name: "Facebook", handle: "Racheal Kitchen", url: "#" },
  { icon: Twitter, name: "Twitter", handle: "@rachealkitchen", url: "#" },
];

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium">Get in Touch</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 mb-6">
              Contact Us
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Have a question, want to place an order, or need to book our catering services? 
              We'd love to hear from you!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold mb-6">Send us a Message</h2>
              <Card className="border-border">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input id="name" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+234 xxx xxx xxxx" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help you?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your inquiry..."
                        rows={5}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card 
                    key={item.title}
                    className="border-border hover:shadow-md transition-shadow animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                          {item.details.map((detail, i) => (
                            item.action ? (
                              <a 
                                key={i}
                                href={item.action}
                                className="block text-muted-foreground hover:text-primary transition-colors"
                              >
                                {detail}
                              </a>
                            ) : (
                              <p key={i} className="text-muted-foreground">{detail}</p>
                            )
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-accent/20 transition-colors group"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <social.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      <div>
                        <p className="font-medium text-sm">{social.name}</p>
                        <p className="text-muted-foreground text-xs">{social.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold">Find Us</h2>
            <p className="text-muted-foreground mt-2">Visit our kitchen in Victoria Island, Lagos</p>
          </div>
          
          {/* Map Placeholder */}
          <div className="aspect-[16/9] md:aspect-[21/9] bg-card rounded-lg overflow-hidden border border-border">
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">
                  123 Culinary Street, Victoria Island<br />
                  Lagos, Nigeria
                </p>
                <Button className="mt-4" variant="outline" asChild>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
            Prefer to Chat on WhatsApp?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
            For quick orders and inquiries, reach us directly on WhatsApp for faster responses.
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            <a 
              href="https://wa.me/2341234567890?text=Hello!%20I'd%20like%20to%20place%20an%20order%20from%20Racheal%20Kitchen."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;