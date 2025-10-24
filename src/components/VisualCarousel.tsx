import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CarouselSlide {
  image: string;
  tagline: string;
  description: string;
}

const slides: CarouselSlide[] = [
  {
    image: "https://images.unsplash.com/photo-1748256622734-92241ae7b43f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBjb2xsYWJvcmF0aW9uJTIwdGVhbXxlbnwxfHx8fDE3NjEyMzQ1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tagline: "Collaborate seamlessly",
    description: "Work together with your team in real-time, no matter where you are"
  },
  {
    image: "https://images.unsplash.com/photo-1626828236991-5d6e6b5e97ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbW9kZXJuJTIwZGVzaWdufGVufDF8fHx8MTc2MTEzMjY0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    tagline: "Simple and elegant",
    description: "An intuitive interface designed for modern productivity"
  },
  {
    image: "https://images.unsplash.com/photo-1708519428320-2966405aa6d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByb2R1Y3Rpdml0eXxlbnwxfHx8fDE3NjExNDIwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tagline: "Boost your creativity",
    description: "Unlock your full potential with powerful tools at your fingertips"
  }
];

export function VisualCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Auto-advance every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col justify-end p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-white text-4xl">{slides[currentSlide].tagline}</h2>
            <p className="text-white/90 max-w-md">{slides[currentSlide].description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
