import { Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter} from "lucide-react";
import { cn } from "../lib/utils";

export const ContactSection=()=>{
    return <section id="contact" className="py-10 px-4 relattive bg-secondary/30">
        <div className="container mx-auto max-w-5xl ">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Get in<span className="text-primary">Touch</span> </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Have project in mind or want to collaborate ? feel free to contact 
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Mail className="h-5 w-5"/>
                        </div>
                        <div className="p-2 rounded-full border bg-secondary/80">
                        <a href="mail:manishachoudhary9028@gmail.com" className="hover:text-primary">
                        <h5>mainshachoudhary9028@gmail.com</h5>
                        </a>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <Phone className="h-5 w-5"/>
                        </div>
                        <div className="p-2 rounded-full border bg-secondary/80">
                        <a href="tel:+91 9028950596" className="hover:text-primary">
                        <h5>+91-9028950596</h5>
                        </a>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-full bg-primary/10">
                        <MapPin className="h-5 w-5"/>
                        </div>
                        <div className="p-2 rounded-full border bg-secondary/10">
                        <a className="hover:text-primary">
                        <h5>Aundh Road , Khadki, Pune 411020</h5>
                        </a>
                        </div>
                    </div>
                </div>
                <div className="pt-8">
                    <h5 className="font-medium mb-4">Connect With Me</h5>
                    <div className="flex space-x-4 justify-center">
                        <a><Linkedin href="https://www.linkedin.com/in/manisha-choudhary-53bb28293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"/></a>
                        <a><Twitter/></a>
                        <a><Instagram/></a>
                    </div>
                </div>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-xs">
                <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                        <input type="text" id="name" name="name" required 
                        className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outlin-hidden focus:ring-2 focus:ring-primary"
                         placeholder="John..."></input> 
                    </div>

                     <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                        <input type="email" id="email" name="email" required 
                        className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outlin-hidden focus:ring-2 focus:ring-primary"
                         placeholder="john@gmail.com"></input> 
                    </div>

                     <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                        <textarea type="textarea" id="mwssage" name="message" required 
                        className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outlin-hidden focus:ring-2 focus:ring-primary resize-none"
                         placeholder="Message..."></textarea> 
                    </div>
                    <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>Send Message <Send size="16"/></button>
                </form>
            </div>
        </div>
        </div>
    </section>
};