import { useEffect, useState } from "react";
import { motion, useAnimate } from "motion/react";

interface SlotSpinnerProps {
  names: string[];
  targetIndex: number | null;
  height?: number;
  itemHeight?: number;
  spinKey?: number;
}

export default function SlotSpinner({
  names,
  targetIndex,
  height = 100,
  itemHeight = 40,
  spinKey = 0,
}: SlotSpinnerProps) {
  const [scope, animate] = useAnimate();
  const REPEAT_COUNT = 50; // Number of times to repeat the list for the scrolling effect
  const [displayList, setDisplayList] = useState<string[]>([]);

  useEffect(() => {
    // Create a long list of names to simulate the reel
    const list = [];
    for (let i = 0; i < REPEAT_COUNT; i++) {
      list.push(...names);
    }
    setDisplayList(list);
    console.log("SlotSpinner: displayList created with length", list.length);
  }, [names]);

  useEffect(() => {
    if (
      targetIndex !== null &&
      targetIndex >= 0 &&
      targetIndex < names.length
    ) {
      const totalItems = names.length;
      // Target the 8th repetition to ensure enough spinning time
      const targetRepetition = REPEAT_COUNT - 3;
      const finalIndex = targetRepetition * totalItems + targetIndex;

      // Calculate the Y position to scroll to.
      // We want the target item to be centered.
      // The container height is `height`. The item height is `itemHeight`.
      // Center of container is height / 2.
      // Center of item is itemHeight / 2.
      // Position of item top is finalIndex * itemHeight.
      // We want: (finalIndex * itemHeight) + (itemHeight / 2) to be at (height / 2) relative to the container top.
      // So the translateY should be:
      // y = (height / 2) - (finalIndex * itemHeight) - (itemHeight / 2)

      const yPosition = height / 2 - finalIndex * itemHeight - itemHeight / 2;

      const spin = async () => {
        // Animate to the target
        await animate(
          scope.current,
          { y: [0, yPosition] },
          {
            duration: 5,
            ease: [0.1, 0.9, 0.2, 1.0], // Custom easing for "spin and slow down"
          }
        );
      };

      spin();
    }
  }, [targetIndex, spinKey, names, itemHeight, height, animate, scope]);

  return (
    <div
      style={{
        height: height,
        overflow: "hidden",
        border: "2px solid #333",
        borderRadius: "12px",
        position: "relative",
        width: "240px",
        margin: "20px auto",
        background: "#f9f9f9",
        boxShadow: "inset 0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <motion.div
        ref={scope}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          position: "relative", // Ensure z-index works
          zIndex: 1, // Ensure it's above the background but below overlays if needed
        }}
      >
        {displayList.map((name, i) => (
          <div
            key={i}
            style={{
              height: itemHeight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "#333",
              background: i % 2 === 0 ? "#fff" : "#fafafa", // Alternating background for visibility
              borderBottom: "1px solid #eee",
              boxSizing: "border-box",
            }}
          >
            {name}
          </div>
        ))}
      </motion.div>

      {/* Center Indicator / Highlight */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: itemHeight,
          marginTop: -itemHeight / 2,
          borderTop: "2px solid rgba(255, 0, 0, 0.5)",
          borderBottom: "2px solid rgba(255, 0, 0, 0.5)",
          background: "rgba(255, 255, 0, 0.1)",
          pointerEvents: "none",
          zIndex: 10,
        }}
      />

      {/* Gradient Overlays for depth */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "30px",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "30px",
          background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    </div>
  );
}
