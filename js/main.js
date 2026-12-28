const bgbtn=document.getElementById('bg_col');
const body =document.querySelector('body');

bgbtn.addEventListener("click, function(evt") {

    let code = Math.floor(Math.random)( ) * 1000) + 1;
    document.querySelector("body"). style.backgroud = `#${code}`;


}