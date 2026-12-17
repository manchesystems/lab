export function evaluateCompatibility(scenario,before,after){
 if(!scenario||!Array.isArray(scenario.cases)||!Array.isArray(before)||!Array.isArray(after))throw new TypeError('Invalid scenario or result sets');
 const index=rows=>{const m=new Map();for(const r of rows){if(!r||typeof r.id!=='string'||!r.id||typeof r.ok!=='boolean'||typeof r.data!=='string'||!/^0x(?:[0-9a-f]{2})*$/i.test(r.data)||m.has(r.id))throw new TypeError('Invalid or duplicate result');m.set(r.id,r)}return m};
 const b=index(before),a=index(after),seen=new Set(),results=[];
 for(const c of scenario.cases){if(!c||typeof c.id!=='string'||!c.id||seen.has(c.id)||!['same-outcome','same-return','must-succeed'].includes(c.invariant))throw new TypeError('Invalid case');seen.add(c.id);
 const x=b.get(c.id),y=a.get(c.id);let status='unknown';if(x&&y){const pass=c.invariant==='must-succeed'?y.ok:c.invariant==='same-outcome'?x.ok===y.ok:x.ok===y.ok&&x.data.toLowerCase()===y.data.toLowerCase();status=pass?'pass':'fail'}
 results.push({id:c.id,invariant:c.invariant,status,before:x??null,after:y??null})}
 return {status:results.some(x=>x.status==='fail')?'fail':!results.length||results.some(x=>x.status==='unknown')?'unknown':'pass',results};
}
