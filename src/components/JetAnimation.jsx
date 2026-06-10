import { useEffect, useState } from "react";

export default function JetAnimation({
  omega,
  kmax
}) {
  const [time, setTime] = useState(0);

  useEffect(() => {

    let frame;

    const animate = () => {

      setTime((t) => t + 0.03);

      frame =
        requestAnimationFrame(
          animate
        );

    };

    animate();

    return () =>
      cancelAnimationFrame(frame);

  }, []);

  const N = 120;

  const r0 = 20;

  const eps0 = 0.01;

  const growthRate =
    Math.max(
      omega / 500,
      0.05
    );
  
  const k =
    Math.max(
        kmax * 8,
        0.1
    );

  const amplitude =
    Math.min(
      eps0 *
      Math.exp(
      growthRate * time
      ),
      0.9
    );

    useEffect(() => {

      if (amplitude > 0.85) {

        const timer =
          setTimeout(() => {

            setTime(0);

          }, 1000);

        return () =>
          clearTimeout(timer);

      }

    }, [amplitude]);

  return (

    <div
      style={{
        marginTop: "20px"
      }}
    >

      <h2>
        Liquid Column Animation
      </h2>

      <svg
        width="600"
        height="450"
      >

        {[...Array(N)].map((_, i) => {

          const z = i;

          const radius =
            r0 *
            (
              1 +
              amplitude *
              Math.cos(k * z)
            );

          return (

            <circle
              key={i}
              cx={300}
              cy={z * 3}
              r={Math.max(radius,1)}
              fill="#4ea8ff"
            />

          );

        })}

        <text
          x="20"
          y="30"
          fill="white"
        >
          t = {time.toFixed(2)}
        </text>

        <text
          x="20"
          y="60"
          fill="white"
        >
          ε/r₀ = {amplitude.toFixed(3)}
        </text>

      </svg>

    </div>

  );

}