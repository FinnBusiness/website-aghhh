import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Home, Gem, Hammer } from "lucide-react";

const categories = [
  {
    icon: Clock,
    title: "Antiques",
    description: "Timeless pieces with authentic historical value and craftsmanship from bygone eras.",
  },
  {
    icon: Home,
    title: "Vintage Décor",
    description: "Distinctive home furnishings and decorative items that bring character to any space.",
  },
  {
    icon: Gem,
    title: "Collectibles",
    description: "Rare finds and treasured items perfect for collectors and enthusiasts alike.",
  },
  {
    icon: Hammer,
    title: "Reclaimed Pieces",
    description: "Salvaged architectural elements and repurposed materials with renewed purpose.",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-card" id="categories">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-card-foreground mb-4" data-testid="text-categories-heading">
            Explore Our Collection
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-categories-subheading">
            Discover carefully curated treasures across our specialty categories
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={index} 
                className="hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-category-${index}`}
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-xl" data-testid={`text-category-title-${index}`}>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base" data-testid={`text-category-description-${index}`}>
                    {category.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
