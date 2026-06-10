export function dispersionRelation(
  kr,
  r0,
  eta,
  gamma,
  rho = 1000
) {
  const omegaInvSq =
    (gamma /
      (rho * Math.pow(r0, 3))) *
    kr *
    0.5 *
    (1 - kr * kr);

  const omegaInv =
    Math.sqrt(Math.max(omegaInvSq, 0));

  const k = kr / r0;

  const visc =
    (3 * eta * k * k) / rho;

  const omega =
    -visc +
    Math.sqrt(
      visc * visc +
      omegaInv * omegaInv
    );

  return kr < 1
    ? Math.max(omega, 0)
    : 0;
}