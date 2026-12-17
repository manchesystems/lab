import { evaluateCompatibility } from '../src/index.mjs';
const scenario={cases:[{id:'read',invariant:'same-return'}]};
const baseline=[{id:'read',ok:true,data:'0x01'}];
console.log(evaluateCompatibility(scenario,baseline,[{id:'read',ok:true,data:'0x02'}]));
