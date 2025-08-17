import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Heart } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: "General Questions",
      questions: [
        {
          question: "How long have you been breeding bulldogs?",
          answer: "We have been breeding English Bulldogs for over 10 years. Our passion for this wonderful breed drives us to maintain the highest standards in health, temperament, and care."
        },
        {
          question: "Are your bulldogs AKC registered?",
          answer: "Yes, all of our breeding dogs are AKC registered, and all puppies come with AKC registration papers. We maintain detailed health and lineage records for all our dogs."
        },
        {
          question: "Do you ship puppies?",
          answer: "We prefer in-person pickup for the safety and comfort of our puppies. However, we can arrange ground transportation for approved families within a reasonable distance."
        },
        {
          question: "What comes with my puppy?",
          answer: "Each puppy comes with health records, vaccination documentation, microchip information, AKC papers, health guarantee, starter food, and a welcome package with care instructions."
        }
      ]
    },
    {
      title: "Health & Care",
      questions: [
        {
          question: "What health testing do you do?",
          answer: "All breeding dogs undergo comprehensive health testing including cardiac screening, BOAS (breathing) evaluation, eye examinations, and genetic testing for common bulldog conditions."
        },
        {
          question: "What vaccines do puppies receive?",
          answer: "Puppies receive age-appropriate vaccinations including Parvovirus, Distemper, Adenovirus, Parainfluenza, and Bordetella. All vaccination records are provided."
        },
        {
          question: "How do I care for my bulldog's breathing?",
          answer: "Keep your bulldog at a healthy weight, avoid extreme temperatures, provide plenty of fresh water, and ensure they don't over-exert themselves. Regular vet checkups are essential."
        },
        {
          question: "What should I feed my bulldog?",
          answer: "We recommend high-quality dog food appropriate for your bulldog's age and activity level. Avoid foods with fillers and maintain proper portion control to prevent obesity."
        }
      ]
    },
    {
      title: "Adoption Process",
      questions: [
        {
          question: "How do I apply for a puppy?",
          answer: "Start by browsing our available puppies, then contact us to discuss your family situation and preferences. We'll guide you through our application process."
        },
        {
          question: "How long is the waiting process?",
          answer: "Depending on availability and your preferences, the wait time can vary from immediate (for available puppies) to several months for upcoming litters."
        },
        {
          question: "Can I visit before adopting?",
          answer: "Absolutely! We encourage visits to meet the puppies and see our facilities. This helps ensure a good match between you and your future companion."
        },
        {
          question: "What if I need to return my puppy?",
          answer: "While rare, we understand circumstances can change. We have a return policy and will work with you to ensure the puppy finds the right home."
        }
      ]
    },
    {
      title: "Training & Behavior",
      questions: [
        {
          question: "Are bulldogs good with children?",
          answer: "Yes! English Bulldogs are known for their gentle, patient nature with children. They make excellent family companions when properly socialized."
        },
        {
          question: "How do I house-train my bulldog?",
          answer: "Consistency is key. Establish a routine, take them out frequently, reward success, and be patient. Most bulldogs are house-trained within a few months with proper training."
        },
        {
          question: "Do bulldogs bark a lot?",
          answer: "Bulldogs are generally not excessive barkers. They may bark to alert you of visitors or when excited, but they're typically quieter than many other breeds."
        },
        {
          question: "How much exercise does a bulldog need?",
          answer: "Bulldogs need moderate exercise - short walks and playtime are perfect. Avoid strenuous exercise, especially in hot weather, due to their breathing characteristics."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-warm-gold/20 rounded-full text-primary font-medium text-sm mb-6">
            <HelpCircle className="h-4 w-4 mr-2 text-warm-gold" />
            Got Questions?
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our bulldogs, adoption process, 
            and caring for your new family member.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6 pb-2 border-b border-border">
                {category.title}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const itemIndex = categoryIndex * 100 + questionIndex;
                  const isOpen = openItems.includes(itemIndex);
                  
                  return (
                    <div key={questionIndex} className="border border-border rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full text-left p-6 bg-card hover:bg-accent/50 transition-colors duration-200 flex items-center justify-between"
                      >
                        <h3 className="font-medium text-foreground pr-4">
                          {faq.question}
                        </h3>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        )}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-6 bg-card">
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
              <Heart className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We're here to help! If you don't see your question answered above, 
            feel free to reach out to us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="shadow-warm" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
            <Button variant="secondary" size="lg" className="shadow-gentle" asChild>
              <a href="tel:(555)123-4567">Call (555) 123-4567</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
