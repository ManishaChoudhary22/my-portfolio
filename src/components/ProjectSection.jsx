import { ArrowRight, ExternalLink, Github} from "lucide-react";

const projects=[
    {
        id:1,
        title:"Expense-Tracker",
        description: "A website that can Tracker your Expence and Income built using React.js and Bootstrap" , 
        Image:"/projects/expenseTracker.png",
        tags:["ReactJs","tailwindCss"],
        demoUrl:"#",
        GithubUrl:"https://github.com/ManishaChoudhary22/Expense-tracker",

    },  
      {
        id:2,
        title:"Amazon Clone App",
        description: "A Amazon Clone WebSite built with HTML and CSS " , 
        Image:"/projects/AmezonClone.png",
        tags:["HTML","CSS"],
        demoUrl:"#",
        GithubUrl:"#",

    }, 
    {
        id:3,
        title: "safety_App",
        description: "A basic Frontend app that helps spreading awerness among women and provides safety tools",
        Image:"/projects/safetyapp.png",
        tags:["HTML","CSS","JS"],
        demoUrl:"#",
        GithubUrl:"#",
    }
]
export const ProjectSection=()=>{
    return <section id="projects" className="py-10 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:4xl font-bold mb-4 text-center">
                Featured <span className="text-primary">Projects</span></h2>

            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Here are some of my recent projects 
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {projects.map((project,key)=>(
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                        <div className="h-48 overflow-hidden">
                            <img src={project.Image} alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                        </div> 
                        <div className="p-6">
                            <div className="flex felx-wrap gap-2 mb-4">
                                {project.tags.map((tag)=>(
                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary border text-secondary-foreground">{tag}</span>
                                ))}
                            </div>
                        
                        <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        <div className="flex justify-between items-center">
                            <div className="flex space-x-3">
                                <a href={project.demoUrl}
                                target="_blank"
                                className="text-foreground/80 hover:text-primary transitiion-colors duration-300"> 
                                <ExternalLink  size={20}/>
                                </a>
                                <a href={project.GithubUrl} 
                                target="_blank"
                                className="text-foreground/80 hover:text-primary transitiion-colors duration-300">
                                <Github size={20}/>
                                </a>
                            </div>
                        </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-12">
                <a className="cosmic-button w-fit flex items-center mx-auto gap-2" href="https://github.com/ManishaChoudhary22" target="_blank">
                    GitHub<ArrowRight size={16}/>
                </a>
            </div>
        </div>

    </section>
};