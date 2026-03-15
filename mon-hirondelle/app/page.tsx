import React from 'react';
import { ShoppingBag, Search, User, Menu, Heart, ArrowRight } from 'lucide-react';

export default function Home() {
  // Données factices pour la démonstration
  const featuredProducts = [
    { id: 1, name: "Robe Fleurie d'Été", brand: "Numph", price: "89€", image: "https://img01.ztat.net/article/spp-media-p1/08f599ceb50841f2bfbe0eb165627484/f19ed8b1d9394f2fa02b5d0253265915.jpg?imwidth=1800" },
    { id: 2, name: "Blouse Fluide en Soie", brand: "Rue Mazarine", price: "115€", image: "https://img01.ztat.net/article/spp-media-p1/13e9b682402742719165450198b1d4b9/9422fa0a82484645ae40c58db12931ce.jpg?imwidth=762" },
    { id: 3, name: "Veste de Tailleur Oversize", brand: "Wild Pony", price: "130€", image: "https://img01.ztat.net/article/spp-media-p1/5a05eca5f7bc4dfe9a438cab38baac36/019fc71cbb7c4d47b421aa724b390704.jpg?imwidth=762" },
    { id: 4, name: "Sac Bandoulière Cuir", brand: "Love By Md", price: "95€", image: "https://img01.ztat.net/article/spp-media-p1/f4e35fb4999640d593b1e1afb3d831a0/767d76f9db3c4a648f1a2629d4702a77.jpg?imwidth=762&filter=packshot" },
  ];

  const brands = ["Rue Mazarine", "Numph", "Love By Md", "Wild Pony"];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 font-sans">
      
      {/* Barre d'annonce */}
      <div className="bg-stone-800 text-stone-100 text-xs text-center py-2 tracking-wider">
        LIVRAISON OFFERTE À PARTIR DE 100€ D'ACHAT
      </div>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 border-b border-stone-200 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4 md:hidden">
          <Menu className="w-6 h-6" />
          <Search className="w-5 h-5" />
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#" className="hover:text-stone-500 transition">NOUVEAUTÉS</a>
          <a href="#" className="hover:text-stone-500 transition">VÊTEMENTS</a>
          <a href="#" className="hover:text-stone-500 transition">ACCESSOIRES</a>
          <a href="#" className="hover:text-stone-500 transition">NOS MARQUES</a>
        </div>

        <div className="text-2xl md:text-3xl font-serif text-center font-bold tracking-tight">
          Mon Hirondelle<span className="block text-xs font-sans font-normal tracking-widest text-stone-500 mt-1">BOUTIQUE</span>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <Search className="w-5 h-5 hidden md:block cursor-pointer hover:text-stone-500" />
          <User className="w-5 h-5 hidden md:block cursor-pointer hover:text-stone-500" />
          <Heart className="w-5 h-5 cursor-pointer hover:text-stone-500" />
          <div className="relative cursor-pointer">
            <ShoppingBag className="w-5 h-5 hover:text-stone-500" />
            <span className="absolute -top-1 -right-2 bg-stone-800 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </div>
        </div>
      </nav>

      {/* Section Hero */}
      <header className="relative w-full h-[70vh] bg-stone-200 flex items-center justify-center overflow-hidden">
        {/* Remplacez par une vraie image d'ambiance de la boutique */}
        <img 
          src="/cover.jpg" 
          alt="Nouvelle Collection Mon Hirondelle" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 text-center flex flex-col items-center bg-white/70 p-8 md:p-12 backdrop-blur-sm shadow-sm">
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-stone-900">Collection Printemps</h1>
          <p className="text-lg md:text-xl font-light mb-8 max-w-md text-stone-700">
            L'élégance au quotidien. Découvrez notre sélection de pièces uniques pour la nouvelle saison.
          </p>
          <button className="bg-stone-900 text-white px-8 py-3 text-sm tracking-widest hover:bg-stone-700 transition flex items-center gap-2">
            DÉCOUVRIR <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Bandeau des Marques */}
      <section className="py-12 bg-white border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-sm tracking-widest text-stone-500 mb-6">NOS MARQUES PARTENAIRES</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale">
            {brands.map((brand, idx) => (
              <span key={idx} className="text-xl md:text-2xl font-serif font-semibold">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Coups de Coeur */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif mb-2">Nos Coups de Cœur</h2>
            <p className="text-stone-500">Les pièces les plus convoitées du moment.</p>
          </div>
          <a href="#" className="hidden md:inline-block text-sm underline underline-offset-4 hover:text-stone-500">Voir tout</a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 bg-stone-100 aspect-[3/4]">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-2 text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  AJOUTER AU PANIER
                </button>
              </div>
              <div className="text-xs text-stone-500 uppercase tracking-wider mb-1">{product.brand}</div>
              <h3 className="text-sm font-medium mb-1">{product.name}</h3>
              <p className="text-sm">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer simplifié */}
      <footer className="bg-stone-900 text-stone-300 py-16 px-6 md:px-12 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="text-2xl font-serif text-white mb-4">Mon Hirondelle</div>
            <p className="font-light mb-4">Votre boutique de prêt-à-porter féminin. L'alliance parfaite entre tendance et intemporalité.</p>
          </div>
          <div>
            <h4 className="text-white tracking-widest mb-4">BOUTIQUE</h4>
            <ul className="space-y-2 font-light">
              <li><a href="#" className="hover:text-white transition">Nouveautés</a></li>
              <li><a href="#" className="hover:text-white transition">Vêtements</a></li>
              <li><a href="#" className="hover:text-white transition">Accessoires</a></li>
              <li><a href="#" className="hover:text-white transition">Cartes Cadeaux</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white tracking-widest mb-4">INFORMATIONS</h4>
            <ul className="space-y-2 font-light">
              <li><a href="#" className="hover:text-white transition">Livraison & Retours</a></li>
              <li><a href="#" className="hover:text-white transition">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-white transition">Contactez-nous</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white tracking-widest mb-4">NEWSLETTER</h4>
            <p className="font-light mb-4">Inscrivez-vous pour recevoir nos offres exclusives.</p>
            <div className="flex">
              <input type="email" placeholder="Votre email" className="bg-stone-800 text-white px-4 py-2 w-full outline-none focus:ring-1 focus:ring-stone-500" />
              <button className="bg-white text-stone-900 px-4 py-2 font-medium">→</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}