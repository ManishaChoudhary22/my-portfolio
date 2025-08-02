import { useState } from "react";
import { cn } from "../lib/utils";

const skills=[
    {name:"HTML", level:80, catogory:"frontend"},
    {name:"CSS", level:96, catogory:"frontend"},
    {name:"JavaScript", level:70, catogory:"frontend"},
    {name:"ReactJs", level:90, catogory:"frontend"},
    {name:"TailWindCss", level:50, catogory:"frontend"},


    {name:"MySql", level:70, catogory:"backend"},
    {name:"PSql", level:30, catogory:"backend"},
    {name:"MongoDB", level:10, catogory:"backend"},

    {name:"Java", level:98, catogory:"languages"},
    {name:"Python", level:89, catogory:"languages"},
    {name:"C", level:90,
    catogory:"languages"},

    {name:"VS Code", level:80, catogory:"tools"},
    {name:"GitHub", level:40, catogory:"tools"},
];

const catogoies=["all","frontend","backend","tools","languages"]
export const SkillsSection = () =>{

    const[activeCatogory,setActiveCatogory]=useState("all");

    const filteredSkills=skills.filter((skill)=> activeCatogory === "all" || skill.catogory === activeCatogory);

    return <section id="skills" className="py-10 px-4 relative bg-secondary">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">My
            <span className="text-primary">Skills</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {catogoies.map((cat,key)=>(
                    <button 
                    className={cn("px-2 py-2 rounded-full transition-colors duration-300 capitalize",
                    activeCatogory===cat ? "bg-primary text-primary-foreground":"bg-secondary/70 text-foreground hover:bg-secondary")}
                    onClick={()=>setActiveCatogory(cat)}
                    key={key}>{cat}</button>
                ))}
            </div>

            <div className="grid grid-col-2 sm:grid-cols-1 md:grid-cols-3 gap-6">
                {filteredSkills.map((skill,key)=>(
                <div key={key} 
                    className="bg-card p-6 rounded-lg shadow-xs card-hover">
                        <div className="text-left mb-4">
                            <h3 className="font-semibold text-lg">{skill.name}</h3>
                        </div>
                        <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hdden">
                            <div className="bg-primary h-2 rounded-full origin-left animate-[glow_1.5s_ease-out"
                            style={{width:skill.level+ "%"}}
                            />
                        </div>
                        <div className="text-right mt-1">
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                    </div>
                ))}

                </div>
            </div>
    </section>
};