export default function SummaryPanel({
  results
}) {

  return (

    <div
      style={{
        padding:"20px",
        border:"1px solid gray",
        marginTop:"20px"
      }}
    >

      <h2>
        Breakup Prediction
      </h2>

      <p>
        λmax :
        {results.lambda.toFixed(3)}
        mm
      </p>

      <p>
        Breakup Time :
        {results.tb.toFixed(3)}
        ms
      </p>

      <p>
        Breakup Distance :
        {results.db.toFixed(3)}
        mm
      </p>

      <p>
      Most unstable k·r₀:
      {results.kmax.toFixed(3)}
      </p>

      <h3>

        {results.safe
          ? "SAFE"
          : "BREAKUP"}

      </h3>

    </div>
  );
}