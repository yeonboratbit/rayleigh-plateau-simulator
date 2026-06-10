export default function Heatmap({

  gamma,
  eta

}) {

  const rows = 10;
  const cols = 10;

  const cells = [];

  for(let i=0;i<rows;i++){

    for(let j=0;j<cols;j++){

      const g = 10 + j*7;
      const e = 0.5 + i*5;

      const score = g/e;

      let color;

      if(score > 20){
        color = "green";
      }
      else if(score > 5){
        color = "orange";
      }
      else{
        color = "red";
      }

      cells.push(

        <rect
          key={`${i}-${j}`}
          x={j*30}
          y={i*30}
          width="30"
          height="30"
          fill={color}
          stroke="white"
        />

      );

    }

  }

  return (

    <div>

      <h2>
        Design Explorer
      </h2>

      <svg
        width="300"
        height="300"
        style={{
          border:"1px solid gray"
        }}
      >

        {cells}

        <circle
          cx={
            ((gamma-10)/70)*300
          }
          cy={
            ((eta-0.5)/50)*300
          }
          r="6"
          fill="white"
        />

      </svg>

      <p>Green = Stable</p>
      <p>Red = Breakup Risk</p>

    </div>

  );

}