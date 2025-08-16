import { Calendar, Clock, User, Heart, ArrowRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Tips for New Bulldog Owners",
      excerpt: "Bringing home your first bulldog? Here are the most important things you need to know to ensure a smooth transition and happy life together.",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Care Tips",
      image: "https://images.unsplash.com/photo-1583511655826-057004d7b6f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: true
    },
    {
      id: 2,
      title: "Understanding Bulldog Breathing: BOAS Prevention and Care",
      excerpt: "Learn about Brachycephalic Obstructive Airway Syndrome (BOAS) and how to keep your bulldog breathing comfortably throughout their life.",
      author: "BullDog Daily Team",
      date: "2024-01-10",
      readTime: "6 min read",
      category: "Health",
      image: "https://images.unsplash.com/photo-1583512603805-3d5d9f3a0b8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: false
    },
    {
      id: 3,
      title: "The Perfect Bulldog Diet: Nutrition Guidelines",
      excerpt: "Discover the best feeding practices, portion sizes, and nutritional requirements to keep your bulldog healthy and happy.",
      author: "Dr. Mark Thompson",
      date: "2024-01-05",
      readTime: "10 min read",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: false
    },
    {
      id: 4,
      title: "Bulldog Training Basics: Starting Strong",
      excerpt: "Effective training techniques specifically designed for bulldogs, including housebreaking, basic commands, and socialization tips.",
      author: "Lisa Rodriguez",
      date: "2024-01-01",
      readTime: "12 min read",
      category: "Training",
      image: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: false
    },
    {
      id: 5,
      title: "Preparing Your Home for a Bulldog Puppy",
      excerpt: "A comprehensive checklist of everything you need to puppy-proof your home and create a safe, comfortable environment.",
      author: "BullDog Daily Team",
      date: "2023-12-28",
      readTime: "7 min read",
      category: "Preparation",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: false
    },
    {
      id: 6,
      title: "Exercise and Activity for English Bulldogs",
      excerpt: "Learn how to keep your bulldog active and healthy with appropriate exercises that won't overexert this wonderful breed.",
      author: "Dr. Sarah Mitchell",
      date: "2023-12-25",
      readTime: "9 min read",
      category: "Exercise",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      featured: false
    }
  ];

  const categories = ["All", "Care Tips", "Health", "Nutrition", "Training", "Preparation", "Exercise"];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-warm-gold/20 rounded-full text-primary font-medium text-sm mb-6">
            <Heart className="h-4 w-4 mr-2 text-warm-gold" />
            Expert Advice
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Bulldog Care Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Expert tips, health advice, and care guides to help you provide the best life 
            for your English Bulldog companion.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {blogPosts.filter(post => post.featured).map((post) => (
        <section key={post.id} className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Badge className="bg-primary text-primary-foreground">Featured Article</Badge>
            </div>
            <Card className="overflow-hidden hover:shadow-warm transition-all duration-300">
              <div className="lg:flex">
                <div className="lg:w-1/2">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
                <CardContent className="lg:w-1/2 p-8 lg:p-12">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {post.readTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {post.author}
                    </div>
                  </div>
                  
                  <Badge variant="secondary" className="mb-4">
                    {post.category}
                  </Badge>
                  
                  <h2 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-4">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  
                  <Button size="lg" className="shadow-gentle">
                    Read Full Article
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      ))}

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
              Latest Articles
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay informed with our latest bulldog care tips and advice
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <Card key={post.id} className="group hover:shadow-warm transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                    
                    <Button variant="ghost" size="sm" className="group-hover:text-primary">
                      Read More
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Stay Updated
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Subscribe to our newsletter for the latest bulldog care tips, health advice, and updates about new litters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button size="lg" className="shadow-warm">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
