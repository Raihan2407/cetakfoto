import { Camera, Heart, Package, Printer, Star, CheckCircle2, Clock, Shield, Award, Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { Badge } from './components/ui/badge';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-8 h-8 text-primary" />
              <span className="font-semibold text-xl">CetakFotoYuuu</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#services" className="hover:text-primary transition-colors">Services</a>
              <a href="#products" className="hover:text-primary transition-colors">Products</a>
              <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
              <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <MessageCircle className="w-4 h-4 mr-2" />
              Order Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Premium Photo Printing Since 2020</Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-900 via-orange-800 to-amber-700 bg-clip-text text-transparent">
              Print Your Precious Memories Beautifully
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform your digital moments into timeless keepsakes. Professional photo printing with premium quality, delivered with care and precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                <Printer className="w-5 h-5 mr-2" />
                Start Printing Today
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                <Package className="w-5 h-5 mr-2" />
                View Our Products
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Same Day Service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>1000+ Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Featured Services */}
      <section id="services" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Premium Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every service is crafted with attention to detail and a commitment to excellence
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Printer, title: 'Photo Print', desc: 'High-quality photo prints on premium paper with vibrant colors that last for generations' },
              { icon: Package, title: 'Photo Album', desc: 'Custom-designed photo albums that tell your story in the most beautiful way possible' },
              { icon: Camera, title: 'Polaroid Print', desc: 'Instant nostalgia with our premium polaroid-style prints perfect for gifts' },
              { icon: Heart, title: 'Custom Frame', desc: 'Elegant frames handcrafted to showcase your memories with sophistication' },
              { icon: Star, title: 'Photobook', desc: 'Professional photobooks with premium binding and museum-quality paper' },
              { icon: Award, title: 'Wedding Album', desc: 'Luxury wedding albums designed to preserve your special day forever' },
            ].map((service, i) => (
              <Card key={i} className="border-2 hover:border-primary hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-20 bg-gradient-to-br from-amber-50/50 to-orange-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Carefully curated products designed to preserve your most cherished moments
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Premium Print Package', price: 'Rp 150.000', features: ['50 Photos 4R', 'Premium Glossy Paper', 'Color Correction', 'Same Day Service'] },
              { name: 'Wedding Album Deluxe', price: 'Rp 1.500.000', features: ['40 Pages', 'Leather Binding', 'Custom Design', 'Premium Box'], popular: true },
              { name: 'Graduation Package', price: 'Rp 500.000', features: ['Photo Album', '30 Prints 4R', 'Custom Frame', 'Digital Backup'] },
            ].map((product, i) => (
              <Card key={i} className={`relative ${product.popular ? 'border-primary border-2 shadow-2xl scale-105' : 'border-2'} hover:shadow-xl transition-all duration-300`}>
                {product.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-3xl font-bold text-primary mb-6">{product.price}</p>
                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${product.popular ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/90'}`}>
                    Order Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose CetakFotoYuuu?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're more than just a printing service—we're memory keepers
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Clock, title: 'Same Day Service', desc: 'Need it fast? We offer same-day printing for urgent orders' },
              { icon: Shield, title: 'Quality Guaranteed', desc: '100% satisfaction guarantee on all our products and services' },
              { icon: Award, title: 'Premium Materials', desc: 'We use only the finest papers, inks, and materials available' },
              { icon: Heart, title: 'Customer Care', desc: 'Dedicated support team ready to help bring your vision to life' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-amber-50/50 to-orange-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us with their memories
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Wedding Client', text: 'The wedding album exceeded all our expectations! The quality is absolutely stunning and the team was so professional.', rating: 5 },
              { name: 'Michael Chen', role: 'Corporate Client', text: 'We use CetakFotoYuuu for all our company events. Fast, reliable, and consistently high quality.', rating: 5 },
              { name: 'Amanda Lee', role: 'Family Photos', text: 'My family photos turned out beautifully! The colors are vibrant and the prints feel premium. Highly recommend!', rating: 5 },
            ].map((testimonial, i) => (
              <Card key={i} className="border-2">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about our services
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border-2 rounded-lg px-6">
              <AccordionTrigger className="text-left">How long does the printing process take?</AccordionTrigger>
              <AccordionContent>
                Standard orders are completed within 2-3 business days. We also offer same-day service for urgent orders placed before 12 PM. Premium products like albums may take 5-7 days for custom design and binding.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-2 rounded-lg px-6">
              <AccordionTrigger className="text-left">What file formats do you accept?</AccordionTrigger>
              <AccordionContent>
                We accept JPG, PNG, TIFF, and RAW formats. For best quality, we recommend high-resolution images (minimum 300 DPI for prints). Our team can help optimize your photos for printing.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-2 rounded-lg px-6">
              <AccordionTrigger className="text-left">Do you offer delivery services?</AccordionTrigger>
              <AccordionContent>
                Yes! We offer both local delivery and nationwide shipping. Local delivery within the city is available for orders over Rp 200.000. We also offer pickup at our studio.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-2 rounded-lg px-6">
              <AccordionTrigger className="text-left">What is your quality guarantee?</AccordionTrigger>
              <AccordionContent>
                We stand behind our work with a 100% satisfaction guarantee. If you're not completely happy with your prints, we'll reprint them at no additional cost or provide a full refund.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Print Your Memories?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Start your premium photo printing experience today. Contact us via WhatsApp for instant assistance.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6">
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat on WhatsApp
          </Button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <p className="text-muted-foreground">hello@cetakfotoyuuu.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Location</p>
                    <p className="text-muted-foreground">Jl. Merdeka No. 123, Jakarta Pusat</p>
                  </div>
                </div>
              </div>
            </div>
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
                <form className="space-y-4">
                  <div>
                    <Input placeholder="Your Name" className="border-2" />
                  </div>
                  <div>
                    <Input type="email" placeholder="Your Email" className="border-2" />
                  </div>
                  <div>
                    <Input placeholder="Phone Number" className="border-2" />
                  </div>
                  <div>
                    <textarea
                      className="w-full min-h-32 p-3 border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-amber-50/50 to-orange-50/50">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Subscribe to our newsletter for exclusive offers, printing tips, and new product updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="border-2 flex-1"
            />
            <Button className="bg-primary hover:bg-primary/90">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Camera className="w-8 h-8 text-primary" />
                <span className="font-semibold text-xl">CetakFotoYuuu</span>
              </div>
              <p className="text-gray-400 mb-4">
                Premium photo printing service that transforms your digital memories into beautiful keepsakes.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors">Photo Print</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Photo Album</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Polaroid Print</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Custom Frame</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Photobook</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Gallery</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Business Hours</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Monday - Friday: 9AM - 8PM</li>
                <li>Saturday: 9AM - 6PM</li>
                <li>Sunday: 10AM - 4PM</li>
                <li className="pt-4">
                  <span className="text-white font-semibold">Same Day Service Available</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>&copy; 2026 CetakFotoYuuu. All rights reserved. Printing memories with love since 2020.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}