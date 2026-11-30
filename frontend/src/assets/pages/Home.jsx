import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "../components/StarBackground"
import { Navbar } from "../components/Navbar";
import { HereSection } from "../components/lib/HereSection";
import { AboutSection } from "../components/lib/AboutSection";
import { SkillsSection } from "../components/lib/SkillsSection";
import { ProjectsSection } from "../components/lib/ProjectsSection";
import { ContactSection } from "../components/lib/ContactSection";

export const Home = () =>{
    return <div className="min-h-screen bg-bckground text-foreground overflow-x-hidden">

        {/* Theme Toggle */}

            <ThemeToggle> </ThemeToggle>



        {/* Background Effects*/}

        <StarBackground />


      



        {/* Navbar */}
        <Navbar></Navbar>

        <main>
            <HereSection />
            <AboutSection />
            <SkillsSection/>
            <ProjectsSection/>
            <ContactSection/>
        </main>




        {/* Main Content */}





        {/* Footer */}




    </div>;
}