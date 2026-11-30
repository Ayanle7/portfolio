
import { MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Interested in discussing a software engineering opportunity?
          Feel free to get in touch. I'm always open to new opportunities.
        </p>

        {/* Contact details */}
        <div className="flex flex-col items-center gap-8">
          {/* Location */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>

            <div>
              <h4 className="font-medium">Location</h4>
              <p className="text-muted-foreground">
                Bristol, United Kingdom
              </p>
            </div>
          </div>

          {/* Social links */}
          <div className="pt-4">
            <h4 className="font-medium text-center mb-4">
              Connect With Me
            </h4>

            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/ayanle7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaGithub size={26} />
              </a>

              <a
                href="https://www.linkedin.com/in/ayanle-a-bab954316/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FaLinkedin size={26} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
