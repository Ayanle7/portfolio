import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "4th & a Mile",
    description:
      "An NFL-focused web application featuring player statistics, team rosters, schedules and other football-related content.",
    images: [
      "/projects/img1.png",
      "/projects/img2.png",
      "/projects/img3.png",
      "/projects/img4.png",
    ],
    tags: [
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
    ],
    demoUrl: "https://4thandamile.com",
  },
  {
    id: 2,
    title: "Voice Synthesis Project",
    description:
      "My final-year university project exploring AI-powered voice synthesis to support people who have lost or have impaired speech. Developed using Hugging Face SpeechT5, with audio preprocessing and transcript alignment.",
    images: ["/projects/img5.png"],
    tags: [
      "Python",
      "Hugging Face",
      "SpeechT5",
      "Machine Learning",
      "Audio Processing",
    ],
    audioUrl: "/audio/generated_speech.wav",
  },
];

export const ProjectsSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            A selection of projects showcasing my experience in backend
            development, full-stack applications, and machine learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const hasMultipleImages = project.images.length > 1;

            return (
              <article
                key={project.id}
                className="group flex flex-col bg-card border border-border/60 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 card-hover"
              >
                {/* Screenshots */}
                {project.images.length > 0 && (
                  <div
                    className={`grid gap-2 p-2.5 bg-muted/30 ${
                      hasMultipleImages ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {project.images.slice(0, 4).map((image, index) => {
                      const altText = `${project.title} screenshot ${index + 1}`;

                      return (
                        <button
                          key={image}
                          type="button"
                          onClick={() =>
                            setSelectedImage({
                              src: image,
                              alt: altText,
                              title: project.title,
                            })
                          }
                          aria-label={`Expand ${altText}`}
                          className={`${
                            hasMultipleImages ? "h-32 sm:h-36" : "h-48 sm:h-52"
                          } w-full cursor-pointer overflow-hidden rounded-lg bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                        >
                          <img
                            src={image}
                            alt={altText}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Audio Demo */}
                {project.audioUrl && (
                  <div className="mx-2.5 mt-2 rounded-lg border border-border/60 bg-secondary/40 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Generated Speech Demo
                    </p>
                    <audio controls className="w-full h-9">
                      <source src={project.audioUrl} type="audio/wav" />
                      Your browser does not support audio playback.
                    </audio>
                  </div>
                )}

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-xs font-medium border border-border/70 rounded-full bg-secondary/70 text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Action Links */}
                  <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                        >
                          <FaGithub size={16} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit inline-flex items-center justify-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/ayanle7"
          >
            Check out my Github <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Image Pop-up Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-xl bg-card border border-border p-3 sm:p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
              <p className="text-sm font-medium text-foreground truncate pr-4">
                {selectedImage.alt}
              </p>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image preview"
                className="cursor-pointer rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-auto flex items-center justify-center rounded-lg bg-muted/40">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-md"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};