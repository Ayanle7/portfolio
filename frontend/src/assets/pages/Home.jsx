import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "../components/StarBackground"
import { Navbar } from "../components/Navbar";
import { HereSection } from "../components/lib/HereSection";
import { AboutSection } from "../components/lib/AboutSection";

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
        </main>




        {/* Main Content */}





        {/* Footer */}




    </div>;
}