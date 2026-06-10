export default function DesignExplorer({
  Re,
  We,
  Oh,
  Ca
}) {

  return (

    <div
      style={{
        border:"1px solid gray",
        padding:"20px"
      }}
    >

      <h2>
        Dimensionless Numbers
      </h2>

      <p>Re = {Re.toFixed(2)}</p>

      <p>We = {We.toFixed(2)}</p>

      <p>Oh = {Oh.toFixed(4)}</p>

      <p>Ca = {Ca.toFixed(4)}</p>

    </div>

  );
}