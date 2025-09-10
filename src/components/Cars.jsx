import React from 'react';
import clsx from 'clsx';


const carsData = [
  {
    id: 1,
    model: 'Mahindra Thar',
    price: '$25,000',
    mileage: '15 km/l',
    features: ['4x4 Drive', 'Touchscreen Navigation', 'LED Headlamps'],
    image: '/cars/thar2.jpeg',
    badge: 'POPULAR',
  },
  {
    id: 2,
    model: 'Mahindra XUV700',
    price: '$32,000',
    mileage: '17 km/l',
    features: ['Advanced Safety', 'Panoramic Sunroof', 'Cruise Control'],
    image: '/cars/x700.jpeg',
    badge: null,
  },
  {
    id: 3,
    model: 'Mahindra Scorpio-N',
    price: '$28,000',
    mileage: '14 km/l',
    features: ['Powerful Diesel Engine', 'SmartPlay Studio', '7 Airbags'],
    image: '/cars/scorpio.jpeg',
    badge: 'NEW',
  },
  {
    id: 4,
    model: 'Mahindra Bolero Neo',
    price: '$18,500',
    mileage: '16 km/l',
    features: ['Durable Build', 'Touchscreen Media', 'ABS and EBD'],
    image: '/cars/bolero.jpeg',
    badge: null,
  },
  {
    id: 5,
    model: 'Mahindra Alturas G4',
    price: '$35,000',
    mileage: '12 km/l',
    features: ['Luxury SUV', 'Leather Upholstery', '7 Airbags'],
    image: '/cars/alturas.jpeg',
    badge: null,
  },
  {
    id: 6,
    model: 'Mahindra KUV100 NXT',
    price: '$13,000',
    mileage: '18 km/l',
    features: ['Compact SUV', 'AMI Infotainment', 'ABS and EBD'],
    image: '/cars/kuv.jpeg',
    badge: 'ELECTRIC',
  },
  {
    id: 7,
    model: 'Mahindra Marazzo',
    price: '$27,500',
    mileage: '16 km/l',
    features: ['Spacious Cabin', 'Cruise Control', 'LED Lights'],
    image: '/cars/mar.jpeg',
    badge: null,
  },
  {
    id: 8,
    model: 'Mahindra Verito Vibe',
    price: '$11,500',
    mileage: '19 km/l',
    features: ['Comfortable Interior', 'Air Conditioning', 'Power Steering'],
    image: '/cars/ver.jpeg',
    badge: null,
  },
  {
    id: 9,
    model: 'Mahindra XUV300',
    price: '$23,500',
    mileage: '17 km/l',
    features: ['Turbo Petrol Engine', '7 Airbags', 'Sunroof'],
    image: '/cars/xuv300.jpeg',
    badge: 'POPULAR',
  },
  {
    id: 10,
    model: 'Mahindra eKUV100',
    price: '$20,000',
    mileage: 'Electric Vehicle',
    features: ['Zero Emission', 'Touchscreen Display', 'Fast Charging'],
    image: '/cars/ekv.jpeg',
    badge: 'ELECTRIC',
  },
  {
    id: 11,
    model: 'Mahindra Thar ROXX',
    price: '$9,000',
    mileage: '22 km/l',
    features: ['Level 2 ADAS', '360 degree camera', 'Panoramic Sunroof'],
    image: '/cars/roxx.jpeg',
    badge: 'NEW',
  },
  {
    id: 12,
    model: 'Mahindra TUV300',
    price: '$20,000',
    mileage: '17 km/l',
    features: ['Aggressive Styling', 'Hill Hold Control', 'Airbags'],
    image: '/cars/tuv.jpeg',
    badge: null,
  },
];

const FeatureIcon = ({ type, className }) => {
  switch(type) {
    case 'mileage':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12a9 9 0 1118 0" />
          <line x1="12" y1="12" x2="16" y2="8" />
        </svg>
      );
    case 'safety':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case 'sunroof':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="7" width="18" height="10" rx="2" ry="2" />
          <line x1="3" y1="7" x2="21" y2="17" />
        </svg>
      );
    case 'electric':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return null;
  }
};



const ExploreCarsFlip = () => {
  return (
    <section id='cars' className="p-8 bg-black">
      <h1 className="racing-header mb-10" style={{ fontFamily: "'Racing Sans One', sans-serif" }}>
        Drive the future with Mahindra,<br></br> Outshine the ordinary
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {carsData.map(car => (
          <div
            key={car.id}
            className="group perspective cursor-pointer"
          >
            <div className="relative w-full h-96 transform-style-preserve-3d transition-transform duration-700 group-hover:rotate-y-180 transition-shadow duration-300 hover:shadow-[0_12px_20px_rgba(230,77,60,0.4),0_6px_12px_rgba(230,77,60,0.25)]">
              
              {/* Front side */}
              <div className="absolute inset-0 backface-hidden bg-gray-300 rounded-lg shadow-md overflow-hidden flex flex-col">
                {car.badge && (
                  <span
                    className={clsx(
                      "absolute top-3 right-3 z-50 px-3 py-1 rounded-full text-xs font-bold text-white",
                      {
                        "bg-red-600": car.badge === "POPULAR",
                        "bg-green-600": car.badge === "ELECTRIC",
                        "bg-blue-600": car.badge === "NEW",
                      }
                    )}
                  >
                    {car.badge}
                  </span>
                  )}
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-72 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold">{car.model}</h3>
                  <p className="text-gray-700 font-medium">{car.price}</p>
                </div>
              </div>

              {/* Back side */}
        <div className="absolute inset-0 backface-hidden bg-blue-300 rounded-lg shadow-md p-6 text-center rotate-y-180 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-2">Mileage</h3>
          <p className="mb-4 text-black text-xl flex items-center justify-center gap-2">
            <FeatureIcon type="mileage" className="w-6 h-6 text-green-700" />
            {car.mileage}
          </p>

          <h3 className="text-2xl font-semibold mb-2">Features</h3>
          <ul className="list-none mt-2 text-left space-y-2 max-h-48 overflow-auto px-4">
          {car.features.map((feature, idx) => {
            let iconType = null;
            const lowerFeature = feature.toLowerCase();
            
            if (lowerFeature.includes('mileage')) iconType = 'mileage';
            else if (lowerFeature.includes('airbag') || lowerFeature.includes('safety')) iconType = 'safety';
            else if (lowerFeature.includes('sunroof')) iconType = 'sunroof';
            else if (lowerFeature.includes('electric')) iconType = 'electric';

            return (
              <li key={idx} className="flex items-center gap-2 text-black text-lg">
                {iconType && <FeatureIcon type={iconType} className="w-5 h-5 text-green-700" />}
                <span>{feature}</span>
              </li>
            );
          })}
        </ul>
      </div>

            </div>
          </div>
        ))}
      </div>

      {/* Custom CSS */}
      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  );
};

export default ExploreCarsFlip;
