const button = document.getElementById('nutbam') ;
const paragraph = document.getElementById('doanvan') ;
const body = document.body ;

button.addEventListener('click',hamgido) ;

function hamgido(){
    paragraph.textContent = "Nội dung đã được thay đổi!" ;
    paragraph.style.color = 'red' ;
    body.style.backgroundColor = 'green' ;
}
//




