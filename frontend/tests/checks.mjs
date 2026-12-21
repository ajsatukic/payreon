// Jednostavni testovi bez dodatne test biblioteke.
// Pokrenuti: node tests/checks.mjs (nakon npm ci).
import assert from "node:assert/strict";
import { build } from "esbuild";
async function load(file) {
  const result = await build({entryPoints:[file],bundle:true,platform:"node",format:"esm",write:false});
  return import("data:text/javascript;base64," + Buffer.from(result.outputFiles[0].text).toString("base64"));
}
const {validateWorker}=await load("src/features/workers/validation/worker.validation.ts");
const {validatePayment}=await load("src/features/payments/validation/payment.validation.ts");
const {validateCertificate}=await load("src/features/certificates/validation/certificate.validation.ts");
const {validateAccount}=await load("src/features/users/validation/account.validation.ts");
assert.ok(validateWorker({jmbg:"123"}));
assert.equal(validatePayment({radnik_id:1,datum_isplate:"2026-12-20T12:00",iznos:"100"}),"");
assert.ok(validatePayment({radnik_id:1,datum_isplate:"2026-12-20T12:00",iznos:-1}));
assert.ok(validateCertificate({radnik_id:1,jezik_id:1,govori:false,pise:false,cita:false}));
assert.equal(validateCertificate({radnik_id:1,jezik_id:1,govori:true,pise:false,cita:false}),"");
assert.ok(validateAccount({korisnicko_ime:"demo",lozinka:"short",uloga:"RADNIK",radnik_id:1}));
let captured;
globalThis.sessionStorage={getItem:()=>"test-token",removeItem:()=>{},setItem:()=>{}};
globalThis.fetch=async(url,options)=>{captured={url,options};return new Response(JSON.stringify({message:"ok"}),{status:200})};
const {paymentsService}=await load("src/features/payments/services/payments.service.ts");
await paymentsService.create({radnik_id:1,datum_isplate:"2026-12-20T12:00",iznos:"100"});
assert.equal(captured.url,"/api/isplate");
assert.equal(captured.options.method,"POST");
assert.equal(captured.options.headers.Authorization,"Bearer test-token");
assert.equal(JSON.parse(captured.options.body).radnik_id,1);
await paymentsService.generate("2026-11");
assert.equal(captured.url,"/api/isplate/generisi?period=2026-11-01");
const {reportsService}=await load("src/features/reports/services/reports.service.ts");
await reportsService.get({od:"2026-01-01",do:"2026-12-31",radnik_id:"",odjeljenje_id:"1"});
assert.equal(captured.url,"/api/izvjestaji?od=2026-01-01&do=2026-12-31&odjeljenje_id=1");
console.log("PASS: validation, JWT header, payment and report API requests.");
