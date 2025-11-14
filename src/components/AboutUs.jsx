import React from 'react';
import { Phone, Clock, Award, DollarSign, Truck } from 'lucide-react';

export default function AboutUs() {
  const features = [
    {
      icon: <Clock className="w-12 h-12 text-red-500" />,
      title: "Réactivité",
      description: "Tous nos devis sont rendus dans l'heure qui suit et nos interventions dans la journée."
    },
    {
      icon: <Award className="w-12 h-12 text-red-500" />,
      title: "Qualité",
      description: "Parce que votre sécurité est notre priorité, nous ne travaillons qu'avec des marques de qualité"
    },
    {
      icon: <DollarSign className="w-12 h-12 text-red-500" />,
      title: "Prix Compétitifs",
      description: "Notre rapport qualité/prix est un des meilleurs sur le marché."
    },
    {
      icon: <Truck className="w-12 h-12 text-red-500" />,
      title: "Professionnel",
      description: "Nos camions sont munis de tous les équipements nécessaires."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Hero principale */}
        <div className="  border border-gray-200 shadow-sm rounded-3xl sm:rounded-[3rem] p-6 sm:p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
            {/* Contenu texte à gauche */}
            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-center mb-4 sm:mb-6">
                <span className="text-red-500 text-xl sm:text-2xl mr-3">★</span>
                <h2 className="text-red-500 font-poppins text-sm sm:text-base font-medium uppercase tracking-wide">
                  Les experts du pneu
                </h2>
              </div>
              
              <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl lg:text-3xl font-bold  leading-tight">
                Votre pneu a crevé<br />
                Impossible de vous déplacer ?
              </h1>
              
              <div className="space-y-4 text-black/70 font-poppins text-base sm:text-sm">
                <p>
                  Le plus gros stock de pneus à Paris et dans toute l'Île-de-France, BK PNEUS SERVICES se déplace directement où que vous soyez et remplace votre pneu sur place immédiatement à un tarif compétitif.
                </p>
                
                <p>
                  Besoin d'un dépannage pneu crevé en urgence ? BK Pneus intervient dans toute l'Île-de-France avec ses camions ateliers, pour une réparation de pneu sur place, à domicile ou sur votre lieu de travail. Notre équipe se déplace rapidement, tous les jours, pour vous éviter les contraintes d'un remorquage ou d'un déplacement en garage.
                </p>
              </div>
              
              <a 
                href="tel:+337626466621"
                className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center justify-center space-x-3 transition-all duration-300 font-poppins font-semibold text-base sm:text-lg shadow-2xl hover:scale-105 w-full sm:w-auto inline-flex"
              >
                <Phone size={20} />
                <span>Appel urgence</span>
              </a>
            </div>

            {/* Image à droite */}
            <div className="relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/About.jpg"
                  alt="Camion BK Pneus Service"
                  className="w-full h-48 sm:h-80 md:h-96 lg:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Section des 4 cartes features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="  border border-gray-200 shadow-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8  "
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-500/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                
                <h3 className="font-poppins text-xl sm:text-2xl font-bold ">
                  {feature.title}
                </h3>
                
                <p className="text-black/70 font-poppins text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}