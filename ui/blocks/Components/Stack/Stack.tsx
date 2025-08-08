import React from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Code, Coffee, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Stat {
  icon: React.ElementType;
  label: string;
  value: string;
}

interface CardRotateProps {
  children: React.ReactNode;
  onSendToBack: () => void;
  sensitivity: number;
  isTop: boolean;
  onAnimateOut: () => void;
}

function CardRotate({ children, onSendToBack, sensitivity, isTop, onAnimateOut }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [60, -60]);
  const rotateY = useTransform(x, [-100, 100], [-60, 60]);

  function handleDragEnd(_, info) {
    if (
      Math.abs(info.offset.x) > sensitivity ||
      Math.abs(info.offset.y) > sensitivity
    ) {
      onAnimateOut(); // trigger animation out
    } else {
      x.set(0);
      y.set(0);
    }
  }

  return (
    <motion.div
      className="absolute cursor-grab"
      style={{ x, y, rotateX, rotateY }}
      drag={isTop}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.6}
      whileTap={{ cursor: "grabbing" }}
      onDragEnd={handleDragEnd}
      initial={false}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, y: 100, transition: { duration: 0.3 } }}
    >
      {children}
    </motion.div>
  );
}

interface StackProps {
  stats?: Stat[];
  sensitivity?: number;
  cardDimensions?: { width: number; height: number };
  randomRotation?: boolean;
  sendToBackOnClick?: boolean;
  animationConfig?: { stiffness: number; damping: number };
}

export default function Stack({
  stats = [],
  randomRotation = false,
  sensitivity = 200,
  cardDimensions = { width: 208, height: 208 },
  cardsData = [],
  animationConfig = { stiffness: 260, damping: 20 },
  sendToBackOnClick = false
}) {
  // Use stats if provided, otherwise use default cardsData
  const defaultCards = [
    { id: 1, icon: Code, value: "50+", label: "Projects Completed", bgImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { id: 2, icon: Coffee, value: "1000+", label: "Cups of Coffee", bgImage: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { id: 3, icon: Users, value: "30+", label: "Happy Clients", bgImage: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { id: 4, icon: Award, value: "5+", label: "Years Experience", bgImage: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" }
  ];

  const [cards, setCards] = useState(cardsData.length ? cardsData : 
    stats.length ? stats.map((stat, index) => ({
      id: index + 1,
      icon: stat.icon,
      value: stat.value,
      label: stat.label,
      bgImage: [
        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
      ][index % 4]
    })) : defaultCards
  );
  
  const [animatingId, setAnimatingId] = useState(null);

  const sendToBack = (id) => {
    setAnimatingId(id);
  };

  const handleAnimationComplete = (id) => {
    setCards((prev) => {
      const newCards = [...prev];
      const index = newCards.findIndex((card) => card.id === id);
      const [card] = newCards.splice(index, 1);
      newCards.unshift(card);
      return newCards;
    });
    setAnimatingId(null);
  };

  return (
    <div
      className="relative"
      style={{
        width: cardDimensions.width,
        height: cardDimensions.height,
        perspective: 600,
      }}
    >
      <AnimatePresence>
        {cards.map((card, index) => {
          const isTop = index === cards.length - 1 && animatingId === null;
          const randomRotate = randomRotation ? Math.random() * 10 - 5 : 0;

          // Only render the animating card if it's being sent to back
          if (animatingId === card.id) {
            return (
              <CardRotate
                key={card.id}
                onSendToBack={() => sendToBack(card.id)}
                sensitivity={sensitivity}
                isTop={true}
                onAnimateOut={() => handleAnimationComplete(card.id)}
              >
                <motion.div
                  className="rounded-3xl overflow-hidden shadow-2xl"
                  animate={{
                    rotateZ: (cards.length - index - 1) * 4 + randomRotate,
                    scale: 1 + index * 0.06 - cards.length * 0.06,
                    transformOrigin: "90% 90%",
                  }}
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: animationConfig.stiffness,
                    damping: animationConfig.damping,
                  }}
                  style={{
                    width: cardDimensions.width,
                    height: cardDimensions.height,
                  }}
                  exit={{ opacity: 0, scale: 0.8, y: 100, transition: { duration: 0.3 } }}
                >
                  <div 
                    className="w-full h-full relative group cursor-pointer rounded-3xl"
                    style={{
                      background: card.bgImage,
                    }}
                  >
                    {/* Overlay for better text readability */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-white">
                      <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                        <card.icon className="h-12 w-12 mx-auto drop-shadow-lg" />
                      </div>
                      <div className="text-3xl font-bold mb-2 drop-shadow-lg">
                        {card.value}
                      </div>
                      <div className="text-sm font-medium text-white/90 text-center">
                        {card.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </CardRotate>
            );
          }

          // Render all other cards
          return (
            <CardRotate
              key={card.id}
              onSendToBack={() => sendToBack(card.id)}
              sensitivity={sensitivity}
              isTop={isTop}
              onAnimateOut={() => handleAnimationComplete(card.id)}
            >
              <motion.div
                className="rounded-3xl overflow-hidden shadow-2xl"
                onClick={() => sendToBackOnClick && sendToBack(card.id)}
                animate={{
                  rotateZ: (cards.length - index - 1) * 4 + randomRotate,
                  scale: 1 + index * 0.06 - cards.length * 0.06,
                  transformOrigin: "90% 90%",
                }}
                initial={false}
                transition={{
                  type: "spring",
                  stiffness: animationConfig.stiffness,
                  damping: animationConfig.damping,
                }}
                style={{
                  width: cardDimensions.width,
                  height: cardDimensions.height,
                }}
              >
                <div 
                  className="w-full h-full relative group cursor-pointer rounded-3xl"
                  style={{
                    background: card.bgImage,
                  }}
                >
                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                  
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-white">
                    <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      <card.icon className="h-12 w-12 mx-auto drop-shadow-lg" />
                    </div>
                    <div className="text-3xl font-bold mb-2 drop-shadow-lg">
                      {card.value}
                    </div>
                    <div className="text-sm font-medium text-white/90 text-center">
                      {card.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            </CardRotate>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
