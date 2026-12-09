const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const sdk='https://wiapy.com/sell/1.0.0/sell.min.js';
assert.equal(html.split(sdk).length-1,1);
assert(html.match(/<head[^>]*>[\s\S]*?sell\.min\.js[^>]*defer[\s\S]*?<\/head>/));
assert.equal((html.match(/id="wiapy_upsell"/g)||[]).length,1);
const code=html.match(/<script>\s*(document\.addEventListener[\s\S]*?)<\/script>/)[1];
function check(source,sdkAvailable=true){
 let callback,config,children;
 const context={URL,URLSearchParams,location:{search:'?wiapy_sell=TEST'},document:{
  addEventListener:(name,fn,opts)=>{assert.equal(name,'DOMContentLoaded');assert.equal(opts.once,true);callback=fn;},
  getElementById:()=>({replaceChildren:(...items)=>children=items}),
  createElement:tag=>({tag,setAttribute(){}})
 }};
 context.window=context;if(sdkAvailable)context.initWiapyUpsell=value=>config=value;
 vm.runInNewContext(source,context);callback();return{config,children};
}
const pending=check(code);assert(!pending.config);assert(pending.children[0].disabled);
assert.equal(pending.children[1].href,'https://wiapy.com/login?wiapy_sell=TEST');
const active=check(code.replace('/checkout/undefined','/checkout/test-offer'));
assert.equal(active.config.linkUrl,'https://pay.wiapy.com/checkout/test-offer');
assert.equal(active.config.refusalLinkUrl,'https://wiapy.com/login');
assert.equal(active.config.styles.backgroundColor,'#285c46');
const unavailable=check(code.replace('/checkout/undefined','/checkout/test-offer'),false);
assert(unavailable.children[0].disabled);
console.log('Wiapy: deferred dependency, original destinations, guarded incomplete checkout, personalized styles and SDK failure fallback verified.');
