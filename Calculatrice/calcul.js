
function insertion(num){
    document.form.textview.value = document.form.textview.value + num ; 

}

function equal(){
	var doc = document.form.textview.value ; 
	if(doc){
		document.form.textview.value =  eval(doc);
	}
}

function clean(){
	document.form.textview.value = ""; 
}

function supp(){
	var doc = document.form.textview.value ; 
	document.form.textview.value = doc.substring(0,doc.length-1); 
}


