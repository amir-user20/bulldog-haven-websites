import { Shield, Eye, Lock, Users } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Eye,
      title: "Information We Collect",
      content: [
        "Contact information (name, email, phone number, address)",
        "Information about your living situation and family",
        "Pet ownership history and preferences",
        "Communication records and correspondence",
        "Website usage data and analytics"
      ]
    },
    {
      icon: Users,
      title: "How We Use Your Information",
      content: [
        "Process adoption applications and match families with puppies",
        "Communicate about available puppies and updates",
        "Provide ongoing support and care guidance",
        "Improve our services and website experience",
        "Comply with legal requirements and health records"
      ]
    },
    {
      icon: Lock,
      title: "Information Protection",
      content: [
        "We use industry-standard security measures to protect your data",
        "Access to personal information is limited to authorized personnel only",
        "We never sell or rent your personal information to third parties",
        "Financial information is processed through secure payment systems",
        "Regular security audits and updates to our systems"
      ]
    },
    {
      icon: Shield,
      title: "Your Rights",
      content: [
        "Request access to your personal information",
        "Update or correct your information",
        "Request deletion of your data (subject to legal requirements)",
        "Opt-out of marketing communications",
        "File complaints about our data handling practices"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-sage/20 rounded-full text-sage font-medium text-sm mb-6">
            <Shield className="h-4 w-4 mr-2" />
            Your Privacy Matters
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are committed to protecting your privacy and handling your personal information 
            with care and transparency.
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            <strong>Last Updated:</strong> January 1, 2024
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-muted-foreground leading-relaxed">
              At BullDog Daily, we respect your privacy and are committed to protecting your personal information. 
              This Privacy Policy explains how we collect, use, and safeguard your information when you visit our 
              website or engage with our services.
            </p>
          </div>

          <div className="grid gap-8">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <Card key={index} className="hover:shadow-gentle transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-foreground">
                        {section.title}
                      </h2>
                    </div>
                    
                    <ul className="space-y-3">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Data Retention
              </h2>
              <p className="text-muted-foreground mb-4">
                We retain your personal information only as long as necessary to fulfill the purposes 
                outlined in this privacy policy, comply with legal obligations, and resolve disputes.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Adoption records: Maintained for the lifetime of the dog</li>
                <li>• Communication records: 7 years for business purposes</li>
                <li>• Website analytics: 25 months</li>
                <li>• Marketing data: Until you opt-out</li>
              </ul>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Third-Party Services
              </h2>
              <p className="text-muted-foreground mb-4">
                We may use trusted third-party services to help operate our business:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Payment processors for secure transactions</li>
                <li>• Email services for communications</li>
                <li>• Analytics tools to improve our website</li>
                <li>• Veterinary services for health records</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardContent className="p-12">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Questions About Privacy?
              </h2>
              <p className="text-muted-foreground mb-6">
                If you have any questions about this Privacy Policy or our data practices, 
                please don't hesitate to contact us.
              </p>
              <div className="space-y-2 text-muted-foreground">
                <p>Email: privacy@bulldogdaily.com</p>
                <p>Phone: (555) 123-4567</p>
                <p>Address: Austin, Texas</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
