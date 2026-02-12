import { useEffect } from "react";

export default function ProductsSection() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).FB) {
      (window as any).FB.XFBML.parse();
    }
  }, []);

  return (
    <section className="py-16 md:py-24 bg-card" id="products">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-card-foreground mb-4" data-testid="text-products-heading">
            Latest Finds
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-products-subheading">
            Check out our newest arrivals and treasures straight from our Facebook page
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="w-full max-w-2xl bg-background rounded-lg p-2 sm:p-4 border border-border overflow-hidden">
            <div 
              className="fb-page w-full" 
              data-href="https://www.facebook.com/Urban.Archaeology.605"
              data-tabs="timeline"
              data-width=""
              data-height="500"
              data-small-header="true"
              data-adapt-container-width="true"
              data-hide-cover="false"
              data-show-facepile="false"
            >
              <blockquote 
                cite="https://www.facebook.com/Urban.Archaeology.605" 
                className="fb-xfbml-parse-ignore"
              >
                <a href="https://www.facebook.com/Urban.Archaeology.605" data-testid="link-facebook-fallback">
                  Visit our Facebook page to see the latest products
                </a>
              </blockquote>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <a 
            href="https://www.facebook.com/Urban.Archaeology.605"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
            data-testid="link-view-all-facebook"
          >
            View all posts on Facebook →
          </a>
        </div>
      </div>
    </section>
  );
}
