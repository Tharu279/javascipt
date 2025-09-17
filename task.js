

let r=document.getElementById("bdy");
let is_white=true
function red(){
  if(is_white){
is_white=false;
r.style.backgroundColor="red";
  }
else{
  is_white=true;
  r.style.backgroundColor="white";

}
  }
  function blue(){
  if(is_white){

r.style.backgroundColor="blue";

  }
else{
  is_white=true;
  r.style.backgroundColor="white";

}
  }
  function green(){
  if(is_white){
is_white=false;
r.style.backgroundColor="green";
  }
  
else{
  is_white=true;
  r.style.backgroundColor="white";

}
  }
  function yellow(){
  if(is_white){
is_white=false;
r.style.backgroundColor="yellow";
  }
else{
  is_white=true;
  r.style.backgroundColor="white";

}
  }

  




  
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

  
