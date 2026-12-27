// Shared pure derivation for the derived-value benchmark.
export function derive(x) {
  return (Math.imul(x | 0, 2654435761) >>> 0) % 1000003;
}
