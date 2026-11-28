import { ArrowRight, ExternalLink} from "lucide-react";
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
    images: [],
    tags: [
      "Python",
      "Hugging Face",
      "SpeechT5",
      "Machine Learning",
      "Audio Processing",
    ],
  },
];


export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                {" "}
                Featured <span className="text-primary"> Projects </span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    A selection of projects showcasing my experience in backend development, full-stack applications, and machine learning.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, key) => (
                    <div
                    key={key}
                    className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                    >
                    {project.images.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2 p-2">
                        {project.images.map((image, index) => (
                            <div key={index} className="h-36 overflow-hidden rounded-md">
                                <img
                                    src={image}
                                    alt={`${project.title} screenshot ${index + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
                    ) : (
                        <div className="h-48 bg-secondary/50 flex items-center justify-center">
                            <span className="text-muted-foreground font-medium">
                                Final Year Project
                            </span>
                        </div>
                    )}
                    <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                            <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                            {tag}
                            </span>
                        ))}
                        </div>

                        <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">
                        {project.description}
                        </p>
                        <div className="flex justify-between items-center">
                        <div className="flex space-x-3">
                            <a
                            href={project.demoUrl}
                            target="_blank"
                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            >
                            <ExternalLink size={20} />
                            </a>
                            <a
                            href={project.githubUrl}
                            target="_blank"
                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            >
                            <FaGithub size={20} />
                            </a>
                        </div>
                        </div>
                    </div>
                    </div>
                ))}
                </div>

                <div className="text-center mt-12">
                <a
                    className="cosmic-button w-fit flex items-center mx-auto gap-2"
                    target="_blank"
                    href="https://github.com/ayanle7"
                >
                    Check My Github <ArrowRight size={16} />
                </a>
                </div>
            </div>
        </section>
        
    );
}