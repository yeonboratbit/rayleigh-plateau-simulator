import Heatmap from "./components/Heatmap";
import ValidationPlot from "./components/ValidationPlot";
import { useMemo, useState } from "react";

import ControlPanel from "./components/ControlPanel";
import SpectrumPlot from "./components/SpectrumPlot";
import JetAnimation from "./components/JetAnimation";

import SummaryPanel from "./components/SummaryPanel";
import DesignExplorer from "./components/DesignExplorer";


import {
  dispersionRelation
} from "./physics/rayleigh";

function App() {

  const [params,setParams] =
    useState({

      r0:150,
      U:0.5,
      eta:2,
      gamma:30,
      L:50

    });

  const results =
    useMemo(()=>{

      const rho = 1000;

      const r0 =
        params.r0*1e-6;

      const U =
        params.U;

      const eta =
        params.eta*1e-3;

      const gamma =
        params.gamma*1e-3;

      const x=[];
      const y=[];

      let omegaMax=0;
      let krMax=0;

      for(let i=1;i<100;i++){

        const kr=i/100;

        const omega=
          dispersionRelation(
            kr,
            r0,
            eta,
            gamma
          );

        x.push(kr);
        y.push(omega);

        if(omega>omegaMax){

          omegaMax=omega;
          krMax=kr;

        }
      }

      const lambda =
        (2*Math.PI*r0)/krMax;

      const tb =
        Math.log(100)/
        omegaMax;

      const db =
        U*tb;

      const Re =
        rho*U*r0/eta;

      const We =
        rho*U*U*r0/gamma;

      const Oh =
        eta/
        Math.sqrt(
          rho*gamma*r0
        );

      const Ca =
        eta*U/gamma;

      return {

        x,
        y,

        kmax: krMax,

        lambda:
          lambda*1000,

        tb:
          tb*1000,

        db:
          db*1000,

        safe:
          db*1000 >
          params.L,

        Re,
        We,
        Oh,
        Ca

      };

    },[params]);

  return (

    <div
      style={{
        padding:"20px"
      }}
    >

      <h1>
        Rayleigh–Plateau
        Instability Simulator
      </h1>

      <ControlPanel
        params={params}
        setParams={setParams}
      />

      <SpectrumPlot
        x={results.x}
        y={results.y}
      />

      <JetAnimation
        omega={Math.max(...results.y)}
        kmax={results.kmax}
      />

      <SummaryPanel
        results={results}
      />

      <DesignExplorer
        Re={results.Re}
        We={results.We}
        Oh={results.Oh}
        Ca={results.Ca}
      />

      <ValidationPlot

        x={results.x}

        analytical={
          results.x.map(
            kr => {

              const r0 =
                params.r0*1e-6;

              const gamma =
                params.gamma*1e-3;

              const rho =
                1000;

              const omegaInvSq =
                (gamma /
                (rho*Math.pow(r0,3)))
                *
                kr
                *
                0.5
                *
                (1-kr*kr);

              return Math.sqrt(
                Math.max(
                  omegaInvSq,
                  0
                )
              );

            }
          )
        }

        numerical={
          results.y
        }

      />

      <Heatmap

        gamma={params.gamma}
        eta={params.eta}

      />

    </div>
  );
}

export default App;