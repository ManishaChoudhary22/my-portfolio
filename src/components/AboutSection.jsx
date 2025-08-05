import { Briefcase, Code, User } from "lucide-react";

export const AboutSection=()=>{
    return <section 
        id="about"
        className="py-10 px-4 relative"
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:4xl font-bold mb-12 text-center">
                About<span className="text-primary"> Me</span>
                </h2>
            </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 ">
                    <h3 className="text-2xl font-semibold">Passiante Web Developer</h3>
                    <p className="text-muted-foreground">I'm Manisha Choudhary, a frontend developer passionate about building beautiful and functional web experiences. I specialize in technologies like React, Java, and Tailwind CSS to craft responsive and user-friendly interfaces. I enjoy turning complex problems into clean, efficient code that delivers real value.</p> 
                    
                    <p className="text-muted-foreground">Always curious and constantly learning, I'm on a journey to grow as a developer and create things that truly make a difference.</p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            Get in Touch
                        </a>
                        <a href="public\projects\Manisha_Choudhary_Resume.pdf"target="_blank" rel="noopener noreferrer"
                         className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 "> Resume </a>
                    </div>
                </div>
                
            <div className="grid grid-cols-1 gap-6">
                <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Code className="h-5 w-5 text-primary"/>
                        </div>
                        <div className="text-left">
                            <h4 className="font-semibold text-lg">Web Development</h4>
                            <p className="text-muted-foreground">
                                Creating and learning
                            </p>
                        </div>
                    </div>
                 </div>
                <div className= "gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <User className="h-5 w-5 text-primary"/>
                        </div>
                        <div className="text-left">
                            <h4 className="font-semibold text-lg">Java</h4>
                            <p className="text-muted-foreground">
                              Core and Advanced
                            </p>
                        </div>
                    </div>
                </div>
                <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Briefcase className="h-5 w-5 text-primary"/>
                        </div>
                        <div className="text-left">
                            <h4 className="font-semibold text-lg">Projects</h4>
                            <p className="text-muted-foreground">
                                Made 3 projects in reactjs yet                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
};