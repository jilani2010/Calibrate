// Run with node test.cjs. Simulate controls without a browser.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync('index.html','utf8')
const code = html.split('<script>')[1].split('</script>')[0]
const localStorage = {}, nodes = {}
class Option {}
function element(){
 return {value:-1,children:[],innerHTML:'',add(){},append(x){this.children.push(x)},
 replaceChildren(){this.children=[]},setAttribute(){},getTotalLength(){return 1},
 getPointAtLength(){return {x:1,y:1}}}
}
const document={createElement:element,addEventListener(){},getElementById(id){return nodes[id]??=element()}}
const game=new Function('document','Option','localStorage',code+
 ';return {make,answer,ask,get q(){return q},get db(){return db}}')
const g=game(document,Option,localStorage)
for(let t=0;t<5;t++)for(let d=1;d<=4;d++)for(let i=0;i<500;i++){
 const {p,v,choices}=g.make(t,d)
 assert.equal(new Set(choices).size,4)
 assert(choices.includes(v))
 const [a,b,c]=p.match(/\d+/g).map(Number)
 if(t===0)assert.equal(v,p.includes('+')?a+b:a-b)
 if(t===1)assert.equal(v,p.includes('×')?a*b:a/b)
 if(t===2)assert.equal(v,a*b/100)
 if(t===3)assert.equal(v,d===1?b-a:(c-b)/a)
 if(t===4)assert.equal(v,c+c-b+(d>2?2:0))
}
for(let i=0;i<10;i++){
 const j=g.q.choices.indexOf(g.q.v)
 if(i===1)nodes.hint.onclick()
 nodes.choices.children[i?j:(j+1)%4].onclick()
 g.answer(j)
 assert.equal(g.db.daily,i+1)
 if(i===1)assert.equal(g.db.xp,5)
 nodes.next.onclick()
}
assert.match(nodes.results.innerHTML,/9 \/ 10 correct/)
nodes.again.onclick()
assert.equal(nodes.points.textContent,0)
assert.equal(game(document,Option,localStorage).db.missions,1)
console.log('10,000 problems and mission flow passed')
