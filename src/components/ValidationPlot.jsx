export default function ValidationPlot({

  x,
  analytical,
  numerical

}) {

  const width = 500;
  const height = 300;

  const maxY =
    Math.max(
      ...analytical,
      ...numerical,
      1
    );

  return (

    <div>

      <h2>
        Validation
      </h2>

      <svg
        width={width}
        height={height}
        style={{
          border:"1px solid gray"
        }}
      >

        {x.map((v,i)=>{

          if(i===0) return null;

          const x1 =
            x[i-1]*width;

          const y1 =
            height -
            analytical[i-1]/maxY*height;

          const x2 =
            x[i]*width;

          const y2 =
            height -
            analytical[i]/maxY*height;

          return (

            <line
              key={"a"+i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="blue"
            />

          );

        })}

        {x.map((v,i)=>{

          if(i===0) return null;

          const x1 =
            x[i-1]*width;

          const y1 =
            height -
            numerical[i-1]/maxY*height;

          const x2 =
            x[i]*width;

          const y2 =
            height -
            numerical[i]/maxY*height;

          return (

            <line
              key={"n"+i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="red"
            />

          );

        })}

      </svg>

      <p>
        Blue = Analytical
      </p>

      <p>
        Red = Simulator
      </p>

    </div>

  );

}