import React from "react";
import MasalaHeritageFusion from "../assets/MasalaHeritageFusion.png";
import ZestyGingerElixir from "../assets/ZestyGingerElixir.png";
import RoyalCardamomBloom from "../assets/RoyalCardamomBloom.png";
 
export default function Shop() {

  const products = [
    {
      name: "Royal Cardamom Bloom",
      price: "$48",
      description:
        "A luxurious blend infused with aromatic cardamom, crafted for moments of regal indulgence.",
      image: RoyalCardamomBloom,
    },
    {
      name: "Masala Heritage Fusion",
      price: "$48",
      description:
        "A bold, spiced chai inspired by generations of Indian heritage and tradition.",
      image: MasalaHeritageFusion,
    },
    {
      name: "Zesty Ginger Elixir",
      price: "$48",
      description:
        "A vibrant ginger-forward chai that awakens the senses with warmth and vitality.",
      image: ZestyGingerElixir,
    },
  ];

  return (
    <main className="bg-luxury-cream min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">

        
        <h1 className="font-heading text-4xl md:text-5xl text-luxury-brown text-center mb-16">
          Shop Our Collection
        </h1>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product, index) => (
            <div key={index} className="text-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[460px] object-cover rounded-lg mb-6"
              />

              <div className="flex justify-between items-center mb-3">
                <h3 className="font-heading text-xl text-luxury-brown">
                  {product.name}
                </h3>
                <span className="font-body text-luxury-brown text-lg">
                  {product.price}
                </span>
              </div>

              <p className="font-body text-luxury-brown/75 leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
