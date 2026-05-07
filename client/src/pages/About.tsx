import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-secondary/30">
        <div className="container-width text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About TechNova Laptops</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bridging the gap between affordability and technology since 2010.
          </p>
        </div>
      </div>

      <div className="container-width py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Thakral Infoways, we believe that access to technology should not be a luxury. Our mission is to provide high-quality, enterprise-grade computing devices to students, professionals, and small businesses at affordable prices.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We source our inventory from corporate liquidations, ensuring that every device is built to last. Our team of certified technicians rigorously tests and refurbishes each unit to meet our strict quality standards.
            </p>
            
            <div className="pt-6 grid grid-cols-2 gap-4">
              {[
                "10+ Years Experience",
                "Certified Technicians",
                "5000+ Happy Customers",
                "Pan-India Service"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl transform rotate-3 scale-105" />
            {/* Using Unsplash for team/office image */}
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80" 
              alt="Our Team" 
              className="relative rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
      
      {/* Values Section */}
      <div className="bg-gray-50 py-24">
        <div className="container-width">
          <h2 className="text-3xl font-display font-bold text-center mb-16">Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-primary">Transparency</h3>
              <p className="text-muted-foreground">We are honest about the condition of our products. What you see is what you get, with no hidden surprises.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-primary">Quality First</h3>
              <p className="text-muted-foreground">We prioritize quality over quantity. If a device doesn't meet our standards, we don't sell it.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-primary">Customer Centric</h3>
              <p className="text-muted-foreground">Your satisfaction is our success. We offer dedicated support to ensure you are happy with your purchase.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
