import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonials = [
  { quote: "The perfect blend of style and power. Highly recommend!", author: "Auto Expert" },
  { quote: "Their attention to detail is unmatched.", author: "Satisfied Owner" },
  { quote: "A car experience unlike any other - smooth and reliable.", author: "Happy Customer" },
  { quote: "Excellent customer support and performance.", author: "Longtime Fan" },
  { quote: "Innovation at its finest, unmatched quality.", author: "Industry Insider" },
  { quote: "Luxe feel with everyday usability.", author: "Car Reviewer" },
];

const newspaperAppreciations = [
  "Featured in AutoWorld Magazine for Best Design 2024",
  "Awarded Top Safety Pick by Safety Institute",
  "Spotlight in Global Car Awards - Best Innovation",
  "Praised in MotorWay Journal’s annual review",
  "Recognized by Automotive Express for luxury and performance",
  "Rated Best SUV of the Year by Auto Trends Magazine",
  "Praised for Outstanding Fuel Efficiency by Green Drive Journal",
  "Spotlight Feature in Motor Enthusiast Weekly",
  "Winner of the Innovation in Automotive Design Award 2025",
  "Featured in Roadster Reviews as a Game-Changer",
];

const TestimonialsAndAppreciations = () => {
  // Calculate how many slides to show max (capped at 4)
  const maxSlides = Math.min(newspaperAppreciations.length, 4);

  return (
    <section id='testimonials' className="w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 py-16 text-white">

      <div className="flex justify-center items-center h-64 w-full bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <img src="imgs/test.jpeg" alt="Logo" className="max-w-full max-h-full"/>
      </div>


      <div className="max-w-7xl mx-auto px-6">

        {/* Testimonials Sliding Carousel */}
        <h2 className="text-4xl mt-10 font-semibold mb-10 text-center font-['Racing Sans One']">
          Testimonials
        </h2>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="mb-16"
        >
          {testimonials.map(({ quote, author }, i) => (
            <SwiperSlide key={i}>
              <div className="bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col h-full">
                <p className="mb-6 italic text-2xl text-yellow-400">&quot;{quote}&quot;</p>
                <p className="mt-auto text-xl font-semibold text-right">- {author}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Newspaper Appreciations Sliding Carousel */}
        <h2 className="text-4xl mt-10 font-semibold mb-10 text-center font-['Racing Sans One']">
          Featured Recognitions
        </h2>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={50}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          speed={4000}
          grabCursor={true}
          pagination={{ clickable: true }}
          navigation
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: Math.min(2, maxSlides) },
            1024: { slidesPerView: Math.min(3, maxSlides) },
            1280: { slidesPerView: maxSlides }
          }}
          className="bg-gray-800 rounded-lg p-6 text-center text-2xl italic font-semibold tracking-wide mb-10"
        >
          {newspaperAppreciations.map((appreciation, i) => (
            <SwiperSlide key={i}>
              <p className="px-4">{appreciation}</p>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default TestimonialsAndAppreciations;
