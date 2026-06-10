export default function ControlPanel({
  params,
  setParams,
}) {

  const update = (key,value)=>{

    setParams({
      ...params,
      [key]:Number(value)
    });

  };

  return (

    <div
      style={{
        border:"1px solid gray",
        padding:"20px",
        marginBottom:"20px"
      }}
    >

      <h2>Inputs</h2>

      <p>
        r₀ = {params.r0} μm
      </p>

      <input
        type="range"
        min="50"
        max="500"
        value={params.r0}
        onChange={(e)=>
          update("r0",e.target.value)
        }
      />

      <p>
        U = {params.U} m/s
      </p>

      <input
        type="range"
        min="0.1"
        max="3"
        step="0.1"
        value={params.U}
        onChange={(e)=>
          update("U",e.target.value)
        }
      />

      <p>
        η = {params.eta} mPa·s
      </p>

      <input
        type="range"
        min="0.5"
        max="50"
        step="0.5"
        value={params.eta}
        onChange={(e)=>
          update("eta",e.target.value)
        }
      />

      <p>
        γ = {params.gamma} mN/m
      </p>

      <input
        type="range"
        min="10"
        max="80"
        step="1"
        value={params.gamma}
        onChange={(e)=>
          update("gamma",e.target.value)
        }
      />

      <p>
        L = {params.L} mm
      </p>

      <input
        type="range"
        min="5"
        max="200"
        step="1"
        value={params.L}
        onChange={(e)=>
          update("L",e.target.value)
        }
      />

    </div>
  );
}