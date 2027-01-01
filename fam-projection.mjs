// Descriptive edge only; invoked after PAN has independently resolved consent.
// No membership registry, credentials, authorization decision or inheritance.
export function projectFellowshipMembership({viewer, mesh}) {
  const ref = x => typeof x === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(x);
  if (!ref(viewer) || !ref(mesh)) throw new TypeError('scoped references required');
  return {relationship:'participates-in', subject:viewer, mesh, grantsAuthority:false};
}
