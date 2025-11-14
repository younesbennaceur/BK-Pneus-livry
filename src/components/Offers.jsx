import React from 'react';
import { Phone } from 'lucide-react';

export default function TarifsSection() {
  const pricingCards = [
    {
      size: '14 à 16"',
      price: '17.95€',
      features: ['Valve', 'Montage', 'Equilibrage']
    },
    {
      size: '14 à 16"',
      price: '17.95€',
      features: ['Valve', 'Montage', 'Equilibrage']
    }
  ];

  return (
    <div className="min-h-screen  py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-20 relative overflow-hidden">
      
      {/* Forme diagonale rouge en haut à gauche */}
      <div 
        className="absolute top-0 left-0 w-2/3 h-64 sm:h-80 md:h-60 bg-red-600"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
          zIndex: 0
        }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* En-tête */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <span className="text-red-600 text-xl sm:text-2xl mr-3">★</span>
            <h2 className="text-red-600 font-poppins text-sm sm:text-base font-medium uppercase tracking-wide">
              Nos Tarifs
            </h2>
          </div>
          
          <h1 className="font-poppins text-4xl sm:text-5xl md:text-6xl lg:text-5xl font-bold text-black mb-6 sm:mb-8">
            Montage Pneus
          </h1>
          
          <p className="text-gray-700 font-poppins text-base sm:text-lg md:text-xl max-w-4xl mx-auto">
            Tous nos pneumatiques proviennent des meilleures marques sur le marché. Nos partenaires nous permettent de répondre à votre demande rapidement.
          </p>
        </div>

        {/* Cartes de tarifs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-5xl mx-auto">
          {pricingCards.map((card, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-10 md:p-12 shadow-lg  border border-gray-200"
            >
              {/* Taille du pneu */}
              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-red-600 font-poppins text-3xl sm:text-4xl md:text-5xl font-bold">
                  {card.size}
                </h3>
              </div>

              {/* Prix */}
              <div className="text-center mb-8 sm:mb-10">
                <p className="text-black font-poppins text-lg sm:text-xl mb-2">
                  A partir de
                </p>
                <p className="text-black font-poppins text-4xl sm:text-5xl md:text-6xl font-bold">
                  {card.price}
                </p>
              </div>

              {/* Liste des services inclus */}
              <div className="space-y-4 sm:space-y-5 mb-8 sm:mb-10">
                {card.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-4">
                    <span className="text-red-600 text-xl sm:text-2xl">★</span>
                    <span className="text-gray-800 font-poppins text-lg sm:text-xl md:text-2xl font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bouton d'appel */}
              <a 
                href="tel+33764466621"
                className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-300 font-poppins font-bold text-base sm:text-lg shadow-lg hover:scale-105 w-full"
              >
                <Phone size={20} />
                <span>Appel urgence</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}