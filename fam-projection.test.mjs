import test from 'node:test';
import assert from 'node:assert/strict';
import {projectFellowshipMembership} from './fam-projection.mjs';
test('descriptive relationship does not carry authority',()=>{
  assert.deepEqual(projectFellowshipMembership({viewer:'pan-one',mesh:'fellowship-one',grantsAuthority:true}),{relationship:'participates-in',subject:'pan-one',mesh:'fellowship-one',grantsAuthority:false});
});
test('invalid or raw identifiers rejected',()=>{
  for(const viewer of ['','/private/file','email@example.test','*',null]) assert.throws(()=>projectFellowshipMembership({viewer,mesh:'fellowship-one'}));
});
test('independent meshes do not project any inherited scope',()=>{
  const a=projectFellowshipMembership({viewer:'pan-one',mesh:'fellowship-one'});
  const b=projectFellowshipMembership({viewer:'pan-one',mesh:'fellowship-two'});
  assert.notEqual(a.mesh,b.mesh); assert.equal(a.grantsAuthority,false); assert.equal(b.grantsAuthority,false);
});
