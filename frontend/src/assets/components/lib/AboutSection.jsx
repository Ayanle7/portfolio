import { Briefcase, Code, User } from "lucide-react";


export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="cotainer mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary"> Me</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                        Passionate Backend Developer
                    </h3>
                    <p className="text-muted-foreground">
                       I'm a Computer Science graduate from UWE Bristol with an interest in backend development and problem-solving. I have experience building REST APIs and database-driven applications using Python, Django REST Framework and PostgreSQL.
                       
                       Through personal and university projects, I've also explored full-stack development and machine learning, and enjoy building practical solutions to real-world problems.
                    </p>

                    <p className="text-muted-foreground">
                        Through personal and university projects, I've also explored full-stack development and machine learning, and enjoy building practical solutions to real-world problems.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            {" "}
                            Get in touch
                        </a>
                        <a href="/cv/Ayanle_CV.pdf"
                            download="Ayanle_CV.pdf" 
                            className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download CV
                        </a>
                        
                    </div>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary"/>
                            </div>
                             <div className="text-left">
                                <h4 className="font-semibold text-lg"> Backend Development</h4>
                                <p className="text-muted-foreground">
                                    Building REST APIs, managing databases and developing server-side applications using Python, Django and PostgreSQL.
                                    
                                </p>
                             </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">AI & Machine Learning</h4>
                                <p className="text-muted-foreground">
                                   Developing web applications using React, TypeScript and Tailwind CSS alongside backend technologies.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                                <p className="text-muted-foreground">
                                    Leading projects from conception to completion with agile
                                    methodologies.
                                </p>
                            </div>
                        </div>
                    </div>   
                </div>
                </div>
            </div>
        </section>
    );

}
