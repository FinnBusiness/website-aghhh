export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-background" id="about">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground" data-testid="text-about-heading">
              Curating History, One Piece at a Time
            </h2>
            <div className="space-y-4 text-base md:text-lg text-muted-foreground">
              <p data-testid="text-about-paragraph-1">
                Welcome to Urban Archaeology, your premier destination for vintage, antique, and one-of-a-kind treasures in downtown Sioux Falls, South Dakota.
              </p>
              <p data-testid="text-about-paragraph-2">
                We specialize in discovering and preserving pieces with character and history. Whether you're a seasoned collector or just beginning your journey into the world of vintage finds, our carefully curated selection offers something special for everyone.
              </p>
              <p data-testid="text-about-paragraph-3">
                From timeless antiques to unique reclaimed pieces, each item in our shop has been hand-selected for its quality, craftsmanship, and story. Stop by our Phillips Avenue location and discover the perfect piece to add character to your home.
              </p>
            </div>
          </div>
          
          <div className="bg-accent/30 rounded-lg p-6 sm:p-8 border border-accent-border">
            <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-foreground/90 italic" data-testid="text-about-quote">
              "Every piece tells a story. Let us help you find yours."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
