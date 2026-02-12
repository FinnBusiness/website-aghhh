import { Button } from "@/components/ui/button";
import storefrontImage from "@assets/305208232_495566542573691_1624711743443834745_n_1764181495173.jpg";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${storefrontImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4" data-testid="text-hero-title">
          Urban Archaeology
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-tagline">
          Vintage, Antique & Unique Finds in Sioux Falls
        </p>
        <Button 
          size="lg"
          variant="outline"
          onClick={scrollToContact}
          className="bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20"
          data-testid="button-visit-us"
        >
          Visit Us
        </Button>
      </div>
    </section>
  );
}
