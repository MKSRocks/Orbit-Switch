function flight(random=Math.random){
  return {r:136,target:136,angle:0,score:0,dead:false,gates:[],
    swap(){if(!this.dead)this.target=346-this.target},
    tick(){
      if(this.dead)return;
      this.r+=Math.sign(this.target-this.r)*Math.min(4,Math.abs(this.target-this.r));
      this.angle+=Math.min(2.4,1.1+this.score*.035)/120;
      while(this.gates.length<5){
        const prev=this.gates.at(-1);
        this.gates.push({angle:prev?prev.angle+1.25:1.7,r:random()<.5?136:210});
      }
      const gate=this.gates[0],delta=gate.angle-this.angle;
      // Polar law of cosines, with combined ship and mine radius 20.
      const distance2=this.r**2+gate.r**2-2*this.r*gate.r*Math.cos(delta);
      if(distance2<=400)this.dead=true;
      else if(delta<-.16){this.score++;this.gates.shift()}
    }
  };
}
if(typeof module!=='undefined')module.exports=flight;
