import { ArrowUp } from "lucide-react";

export const FooterSection=()=>{
    return <footer className="py-8 px-4 bg-card relative border-1 border-border pt-8 flex flex-wrap justify-center items-center">
        <p className="text-sm text-muted-foreground">&copy;{new Date().getFullYear()} All rights reserved</p>
        {/* <a href="#hero" className=" flex flex-wrap justify-between items-center"><ArrowUp/></a> */}
    </footer>
};