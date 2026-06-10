export default function SpectrumPlot({ x, y }) {

  const width = 500;
  const height = 300;

  const maxY = Math.max(...y, 1);

  return (

    <svg
      width={width}
      height={height}
      style={{
        border: "1px solid gray"
      }}
    >

      {x.map((v, i) => {

        if(i === 0) return null;

        const x1 =
          (x[i-1] * width);

        const y1 =
          height -
          (y[i-1]/maxY)*height;

        const x2 =
          (x[i] * width);

        const y2 =
          height -
          (y[i]/maxY)*height;

        return (

          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="blue"
          />

        );

      })}

    </svg>

  );
}