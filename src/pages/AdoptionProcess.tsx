import { CheckCircle, Clock, Heart, FileCheck, Home, Smile } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const AdoptionProcess = () => {
  const steps = [
    {
      icon: Heart,
      title: "Browse Our Puppies",
      description: "Explore our available bulldogs and find the perfect match for your family.",
      duration: "1 day"
    },
    {
      icon: FileCheck,
      title: "Submit Application",
      description: "Complete our adoption application with your family and living situation details.",
      duration: "5 minutes"
    },
    {
      icon: Clock,
      title: "Application Review",
      description: "We review your application and may contact you for additional information.",
      duration: "1-2 days"
    },
    {
      icon: CheckCircle,
      title: "Meet Your Puppy",
      description: "Schedule a visit to meet your chosen puppy and ensure it's the right fit.",
      duration: "1 hour"
    },
    {
      icon: Home,
      title: "Preparation",
      description: "Prepare your home with necessary supplies while we finalize health checks.",
      duration: "1-2 weeks"
    },
    {
      icon: Smile,
      title: "Welcome Home",
      description: "Pick up your new family member and begin your journey together!",
      duration: "Forever"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Adoption Process
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We've made adopting your new bulldog companion simple and transparent. 
            Here's how our caring adoption process works.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card key={index} className="group hover:shadow-warm transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                      <div className="flex items-center gap-4 lg:min-w-0 lg:flex-1">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                            <IconComponent className="h-8 w-8 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                              {index + 1}
                            </span>
                            <h3 className="font-serif text-2xl font-bold text-foreground">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-muted-foreground text-lg leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                      <div className="lg:text-right">
                        <span className="inline-block px-4 py-2 bg-sage/20 text-sage font-medium rounded-full text-sm">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
              Adoption Requirements
            </h2>
            <p className="text-lg text-muted-foreground">
              To ensure the best match for both you and our puppies, we have a few requirements:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Must be 21 years or older",
              "Stable living situation for at least 1 year",
              "All household members agree to the adoption",
              "Previous pet experience preferred",
              "Adequate time for training and socialization",
              "Financial stability for veterinary care",
              "Safe, secure yard or exercise plan",
              "Commitment to the dog's lifetime care"
            ].map((requirement, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-sage mt-1 flex-shrink-0" />
                <span className="text-foreground">{requirement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Ready to Start?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Browse our available puppies and begin your adoption journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="shadow-warm" asChild>
              <a href="/bulldogs">View Available Bulldogs</a>
            </Button>
            <Button variant="secondary" size="lg" className="shadow-gentle" asChild>
              <a href="/contact">Ask Questions</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdoptionProcess;
