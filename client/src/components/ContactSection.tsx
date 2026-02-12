import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Mail } from "lucide-react";
import { SiFacebook } from "react-icons/si";

export default function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-background" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-contact-heading">
            Find Us in Downtown Sioux Falls
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground" data-testid="text-contact-subheading">
            Visit our shop and discover your next treasure
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-4 sm:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2" data-testid="text-address-label">Address</h3>
                  <p className="text-muted-foreground" data-testid="text-address-value">
                    126 S Phillips Ave<br />
                    Sioux Falls, SD
                  </p>
                  <Button 
                    variant="ghost" 
                    className="px-0 mt-2 justify-start"
                    asChild
                    data-testid="link-get-directions"
                  >
                    <a 
                      href="https://maps.google.com/?q=126+S+Phillips+Ave,+Sioux+Falls,+SD" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Get Directions →
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2" data-testid="text-email-label">Email</h3>
                  <a 
                    href="mailto:urbanarchaeology605@gmail.com"
                    className="text-muted-foreground hover:text-foreground transition-colors break-all text-sm sm:text-base"
                    data-testid="link-email"
                  >
                    urbanarchaeology605@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <SiFacebook className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2" data-testid="text-facebook-label">Facebook</h3>
                  <Button 
                    variant="ghost" 
                    className="px-0 text-muted-foreground justify-start"
                    asChild
                    data-testid="link-facebook"
                  >
                    <a 
                      href="https://www.facebook.com/Urban.Archaeology.605" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Follow us on Facebook →
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden">
            <div className="w-full h-full min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.3!2d-96.7311!3d43.5460!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x878eb5a0e7a1e7e5%3A0x0!2s126%20S%20Phillips%20Ave%2C%20Sioux%20Falls%2C%20SD%2057104!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Urban Archaeology Location"
                data-testid="map-location"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
