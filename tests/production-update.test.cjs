const {test}=require("node:test"),assert=require("node:assert/strict");
const {frontend}=require('./support.cjs');
test('partly cloudy descriptions and polling lower bound are retained across starts',()=>{
 const m=frontend({updateInterval:0});m.fetchAll=()=>{};m.start();assert.equal(m.config.updateInterval,900000);m.suspend();
 const n=frontend({updateInterval:1});n.fetchAll=()=>{};n.start();assert.equal(n.config.updateInterval,60000);
 assert.equal(n.dayDescription(2,1),'Partly Cloudy');assert.equal(n.dayDescription(2,0),'Partly Cloudy');n.suspend();
});
