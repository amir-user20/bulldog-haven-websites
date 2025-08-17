import { Shield, Heart, CheckCircle, FileText, Phone } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const HealthGuarantee = () => {
  const guaranteeItems = [
    {
      title: "Genetic Health Testing",
      description: "All breeding dogs undergo comprehensive genetic testing for common bulldog conditions including BOAS, heart conditions, and hereditary disorders."
    },
    {
      title: "Veterinary Examination",
      description: "Every puppy receives a thorough veterinary examination before going home, including health certificate and vaccination records."
    },
    {
      title: "1-Year Health Guarantee",
      description: "We provide a one-year health guarantee against genetic defects and hereditary conditions from the date of purchase."
    },
    {
      title: "Lifetime Support",
      description: "Our commitment doesn't end at adoption. We provide lifetime support and guidance for your bulldog's health and care needs."
    }
  ];

  const coveredConditions = [
    "Congenital heart defects",
    "Hip dysplasia (severe cases)",
    "Genetic eye disorders",
    "Severe breathing difficulties (BOAS)",
    "Hereditary kidney disease",
    "Genetic liver disorders",
    "Severe allergies with genetic component",
    "Inherited neurological conditions"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-sage/20 rounded-full text-sage font-medium text-sm mb-6">
            <Shield className="h-4 w-4 mr-2" />
            Protected & Guaranteed
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Health Guarantee
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Your peace of mind is our priority. Every BullDog Daily puppy comes with comprehensive 
            health testing and a solid guarantee for your protection.
          </p>
        </div>
      </section>

      {/* Guarantee Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {guaranteeItems.map((item, index) => (
              <Card key={index} className="group hover:shadow-warm transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                        <Heart className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Covered Conditions */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
              Covered Conditions
            </h2>
            <p className="text-lg text-muted-foreground">
              Our health guarantee covers the following genetic and hereditary conditions:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {coveredConditions.map((condition, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-card rounded-lg">
                <CheckCircle className="h-5 w-5 text-sage mt-1 flex-shrink-0" />
                <span className="text-foreground">{condition}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms & Process */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Guarantee Terms
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-foreground font-medium">Duration</p>
                    <p className="text-muted-foreground text-sm">One year from date of purchase</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-foreground font-medium">Coverage</p>
                    <p className="text-muted-foreground text-sm">Genetic defects and hereditary conditions only</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-foreground font-medium">Requirements</p>
                    <p className="text-muted-foreground text-sm">Veterinary diagnosis and documentation required</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-foreground font-medium">Resolution</p>
                    <p className="text-muted-foreground text-sm">Replacement puppy or refund at our discretion</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Claim Process
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-card rounded-lg">
                  <p className="text-foreground font-medium mb-2">1. Contact Us Immediately</p>
                  <p className="text-muted-foreground text-sm">Notify us within 5 days of diagnosis</p>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <p className="text-foreground font-medium mb-2">2. Provide Documentation</p>
                  <p className="text-muted-foreground text-sm">Submit veterinary records and diagnosis</p>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <p className="text-foreground font-medium mb-2">3. Review Process</p>
                  <p className="text-muted-foreground text-sm">We'll review with our veterinary team</p>
                </div>
                <div className="p-4 bg-card rounded-lg">
                  <p className="text-foreground font-medium mb-2">4. Resolution</p>
                  <p className="text-muted-foreground text-sm">We'll work together on the best solution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Questions About Our Guarantee?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our team is here to help. Contact us if you have any questions about our health guarantee.
          </p>
          <Button size="lg" className="shadow-warm" asChild>
            <a href="/contact">
              <Phone className="h-4 w-4 mr-2" />
              Contact Us
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HealthGuarantee;
