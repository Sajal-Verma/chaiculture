import React from "react";
import OurStory from "../assets/OurStory.jpg";
import InspiredbyRoyalHeritage from "../assets/InspiredbyRoyalHeritage.png";
import WarmthinEveryBrew from "../assets/WarmthinEveryBrew.png";
 
export default function About() {
    return (
        <main className="bg-luxury-cream min-h-screen">

            
            <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

               
                <div>
                    <h1 className="font-heading text-5xl md:text-6xl text-luxury-brown mb-6">
                        Our Story
                    </h1>

                    <p className="font-body text-luxury-brown/80 text-lg leading-relaxed">
                        Chai Culture was born from a deep respect for India’s timeless tea
                        traditions and the quiet elegance of royal kitchens, where chai was
                        brewed slowly, intentionally, and with purpose.
                    </p>
                </div>

              
                <div className="h-[420px] bg-luxury-goldLight rounded-lg" >
                    <img
                        src={OurStory}
                        alt="Chai Culture Heritage"
                        className="w-full h-[420px] object-cover rounded-lg"
                    />

                </div>
            </section>

           
            <section className="bg-luxury-brown py-24">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    
                    <div className="h-[420px] bg-luxury-goldLight rounded-lg">
                        <img
                            src={InspiredbyRoyalHeritage}
                            alt="Inspired by Royal Heritage"
                            className="w-full h-[420px] object-cover rounded-lg"
                        />
                    </div>

                   
                    <div>
                        <h2 className="font-heading text-4xl text-luxury-cream mb-6">
                            Inspired by Royal Heritage
                        </h2>

                        <p className="font-body text-luxury-cream/85 text-lg leading-relaxed">
                            For centuries, chai was more than a beverage — it was a ritual of
                            hospitality and refinement. From royal courts to family homes,
                            these traditions continue to shape the spirit of Chai Culture.
                        </p>

                        <div className="w-24 h-px bg-luxury-gold mt-8 opacity-70" />
                    </div>

                </div>
            </section>

          
            <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

             
                <div>
                    <h2 className="font-heading text-4xl text-luxury-brown mb-6">
                        Warmth in Every Brew
                    </h2>

                    <p className="font-body text-luxury-brown/80 text-lg leading-relaxed">
                        Every blend is crafted with care — carefully balanced spices,
                        authentic ingredients, and flavors meant to be savored. Our chai is
                        an invitation to pause, connect, and experience warmth in its
                        truest form.
                    </p>
                </div>

               
                <div className="h-[420px] bg-luxury-goldLight rounded-lg">
                    <img
                        src={WarmthinEveryBrew}
                        alt="Warmth in Every Brew"
                        className="w-full h-[420px] object-cover rounded-lg"
                    />
                </div>
            </section>

        </main>
    );
}
