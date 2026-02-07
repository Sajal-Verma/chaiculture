import React from "react";

export default function Contact() {
    return (
        <main className="bg-luxury-cream min-h-screen flex items-center justify-center px-6 py-24">

            <div className="max-w-md w-full bg-luxury-brown/5 p-10 rounded-xl shadow-lg">
                <h1 className="font-heading text-3xl text-luxury-brown mb-6 text-center">
                    Get in Touch
                </h1>

                <form className="flex flex-col gap-6">
                    
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="
              px-4 py-3
              rounded-lg
              border border-luxury-brown/30
              focus:outline-none focus:ring-2 focus:ring-luxury-gold
              font-body
              text-luxury-brown
            "
                    />

                   
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="
              px-4 py-3
              rounded-lg
              border border-luxury-brown/30
              focus:outline-none focus:ring-2 focus:ring-luxury-gold
              font-body
              text-luxury-brown
            "
                    />

                  
                    <textarea
                        placeholder="Your Message"
                        rows={5}
                        className="
              px-4 py-3
              rounded-lg
              border border-luxury-brown/30
              focus:outline-none focus:ring-2 focus:ring-luxury-gold
              font-body
              text-luxury-brown
              resize-none
            "
                    />

                    <button
                        type="submit"
                        className="
              bg-luxury-gold
              text-luxury-brown
              font-medium
              px-6 py-3
              rounded-full
              hover:bg-opacity-90
              transition
            "
                    >
                        Send Message
                    </button>
                </form>
            </div>

        </main>
    );
}
