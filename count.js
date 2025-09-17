
    let count=document.getElementById("count");
    let x=document.getElementById("output");
  let text = true;
  let num=0
    function inc(){
      if(text){
      x.textContent++
  }
}
function dec(){
      if(text){
      x.textContent--;
      if(x.textContent<0){
        x.textContent="0";
      }
      }
    }
    function reset(){
      if(text){
      x.textContent=0
  }
}
