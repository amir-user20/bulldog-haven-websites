import { useState } from 'react';
import { Heart, Camera, Filter } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Puppies', 'Adult Dogs', 'Family Photos', 'Playing', 'Training'];

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1583511655826-057004d7b6f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Puppies',
      title: 'Adorable Fawn Puppy',
      description: 'Bruno at 8 weeks old'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1583512603805-3d5d9f3a0b8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Playing',
      title: 'Playtime Fun',
      description: 'Luna enjoying her favorite toy'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Adult Dogs',
      title: 'Proud Parent',
      description: 'Bella, one of our breeding females'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Family Photos',
      title: 'Happy Family',
      description: 'Recent adoption success story'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Puppies',
      title: 'Sleepy Brindle',
      description: 'Tank taking an afternoon nap'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Training',
      title: 'Training Session',
      description: 'Early socialization and training'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1583511666407-5f065533f9f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Playing',
      title: 'Garden Adventure',
      description: 'Exploring the puppy play area'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Family Photos',
      title: 'New Family Member',
      description: 'First day in their forever home'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1583511655826-057004d7b6f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      category: 'Puppies',
      title: 'Curious Puppy',
      description: 'Milo discovering new toys'
    }
  ];

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-warm-gold/20 rounded-full text-primary font-medium text-sm mb-6">
            <Camera className="h-4 w-4 mr-2 text-warm-gold" />
            Photo Gallery
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Our Bulldog Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See our beautiful bulldogs in action! From playful puppies to proud parents, 
            these photos showcase the joy and love our dogs bring to families.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="text-foreground font-medium">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="h-8"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image) => (
              <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-warm transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="mb-2">
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        {image.category}
                      </Badge>
                    </div>
                    <h3 className="font-serif text-lg font-bold mb-1">
                      {image.title}
                    </h3>
                    <p className="text-sm text-white/90">
                      {image.description}
                    </p>
                  </div>
                </div>

                {/* Heart Icon */}
                <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="h-4 w-4 text-muted-foreground hover:text-primary" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Ready to Add Your Own Photos?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our growing family of bulldog lovers and start creating memories with your new companion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="shadow-warm" asChild>
              <a href="/bulldogs">View Available Puppies</a>
            </Button>
            <Button variant="secondary" size="lg" className="shadow-gentle" asChild>
              <a href="/adoption-process">Learn About Adoption</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
