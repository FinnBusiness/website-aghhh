import { SiFacebook } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4" data-testid="text-footer-business-name">
              Urban Archaeology
            </h3>
            <p className="text-muted-foreground text-sm" data-testid="text-footer-tagline">
              Curating history, one piece at a time
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-location-heading">Location</h4>
            <p className="text-muted-foreground text-sm" data-testid="text-footer-address">
              126 S Phillips Ave<br />
              Sioux Falls, SD
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-contact-heading">Contact</h4>
            <div className="space-y-2">
              <a 
                href="mailto:urbanarchaeology605@gmail.com" 
                className="text-muted-foreground text-sm hover:text-foreground transition-colors block break-all"
                data-testid="link-footer-email"
              >
                urbanarchaeology605@gmail.com
              </a>
              <a 
                href="https://www.facebook.com/Urban.Archaeology.605" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors"
                data-testid="link-footer-facebook"
              >
                <SiFacebook className="w-4 h-4" />
                Facebook
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Urban Archaeology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
