import React from "react";
import maslachai from "../assets/maslachai.png";
import KesarElaichiChai from "../assets/KesarElaichiChai.png";
import ClassicAssamChai from "../assets/ClassicAssamChai.png"
import Hero from "../assets/Hero.png";

export default function Home() {
    return (
        <main className="bg-luxury-cream min-h-screen">

            <div className="bg-luxury-brown text-luxury-cream text-center py-2 text-sm font-body tracking-wide">
                Brew the Royal Tradition – Coming Soon
                <div className="h-px bg-luxury-gold mt-2 opacity-60" />
            </div>

            <section className="relative max-w-7xl mx-auto px-6 py-24 overflow-hidden">


                <img
                    src={Hero}
                    alt="Royal Chai Watermark"
                    className="
      absolute
      top-1/2
      left-1/2
      -translate-x-1/2
      -translate-y-1/2
      w-[520px]
      opacity-10
      blur-[1px]
      pointer-events-none
      select-none
    "
                />


                <div className="relative z-10 max-w-2xl mx-auto text-center">
                    <h1 className="font-heading text-5xl md:text-6xl text-luxury-brown mb-6 leading-tight">
                        Brew the Royal Tradition
                    </h1>

                    <p className="font-body text-lg text-luxury-brown/80 max-w-xl mx-auto mb-10 leading-relaxed">
                        A premium Indian chai experience inspired by royal heritage.
                    </p>

                    <button
                        className="
        bg-luxury-gold
        text-luxury-brown
        px-8 py-3
        rounded-full
        font-medium
        tracking-wide
        hover:bg-opacity-90
        transition
      "
                    >
                        Explore Collection
                    </button>
                </div>

            </section>



            <section className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="font-heading text-3xl md:text-4xl text-luxury-brown text-center mb-14">
                    Our Signature Teas
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

              
                    <div className="text-center">
                        <img
                            src={maslachai}
                            alt="Royal Masala Chai"
                            className="w-full h-[420px] object-cover rounded-lg mb-6"
                        />
                        <h3 className="font-heading text-xl text-luxury-brown">
                            Royal Masala Chai
                        </h3>
                    </div>

                    <div className="text-center">
                        <img
                            src={KesarElaichiChai}
                            alt="Kesar Elaichi Chai"
                            className="w-full h-[420px] object-cover rounded-lg mb-6"
                        />
                        <h3 className="font-heading text-xl text-luxury-brown">
                            Kesar Elaichi Chai
                        </h3>
                    </div>

                  
                    <div className="text-center">
                        <img
                            src={ClassicAssamChai}
                            alt="Classic Assam Chai"
                            className="w-full h-[420px] object-cover rounded-lg mb-6"
                        />
                        <h3 className="font-heading text-xl text-luxury-brown">
                            Classic Assam Chai
                        </h3>
                    </div>

                </div>
            </section>
           
            <section className="bg-luxury-brown py-24">
                <div className="max-w-3xl mx-auto px-6 text-center">

                    <h2 className="font-heading text-3xl md:text-4xl text-luxury-cream mb-6">
                        The Chai Culture Legacy
                    </h2>

                    <p className="font-body text-luxury-cream/85 text-lg leading-relaxed">
                        Inspired by India’s royal kitchens and timeless traditions, Chai Culture
                        brings warmth, elegance, and authenticity to every brew.
                    </p>

                
                    <div className="w-24 h-px bg-luxury-gold mx-auto mt-10 opacity-70" />

                </div>
            </section>




        </main>
    );
}
