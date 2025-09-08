//chargement des informations 
let joueurActif = "" ; 

document.querySelector("#playertwo").addEventListener("click",choix2);
let p2 = document.querySelector("#playertwo");
let p1 =  document.querySelector("#playerone");
let premier = document.querySelector(".premier"); 


function choix2(){
	joueurActif = "O" ; 
	statut.innerHTML = tourJoueur() ; 
	p2.innerHTML = ""; 
	p1.innerHTML = "" ; 
	p2.style.width = "0px" ;
	p2.style.height=  "0px" ; 	
	p1.style.width = "0px" ;
	p1.style.height=  "0px" ; 
	premier.innerHTML = "";
	statut.style.color = "#f30aec"; 
	
}
document.querySelector("#playerone").addEventListener("click",choix1);
function choix1(){
	joueurActif = "X" ; 
	statut.innerHTML = tourJoueur() ; 
	p2.innerHTML = ""; 
	p1.innerHTML = "" ;  
	p1.style.width = "0px" ;
	p1.style.height=  "0px" ; 
	p2.style.width = "0px" ;
	p2.style.height=  "0px" ; 	
	premier.innerHTML = "" ; 
	statut.style.color = "red";
	
}
const statut =  document.querySelector("h2");
	statut.style.color = "red";
let jeuActif = true ; 

let etatJeu = [
				"","","",
				"","","",
				"","",""
			   ] ;  

//conditionVictoire
const conditionsVictoire = [
	[0,1,2],
	[3,4,5],
	[6,7,8],
	[0,3,6],
	[1,4,7],
	[2,5,8],
	[0,4,8],
	[2,4,6]
];
  


//messages 
 const  gagne = () => ` Le joueur a ${joueurActif} gagné `  ; 
 const egalite = () => "egalité"
 const  tourJoueur = () => ` C'est au tour de ${joueurActif} ` ; 


	

document.querySelectorAll(".case").forEach(cell => cell.addEventListener("click",gestionClicCase));
document.querySelector("#recommencer").addEventListener("click",recommencer);

function gestionClicCase(){		
	const indexCase = parseInt(this.dataset.index);
	p2.innerHTML = ""; 
	p1.innerHTML = "" ; 
	p2.style.width = "0px" ;
	p2.style.height=  "0px" ; 	
	p1.style.width = "0px" ;
	p1.style.height=  "0px" ; 
	if(etatJeu[indexCase] != "" || !jeuActif ){
		return 
	}
		
    etatJeu[indexCase] = joueurActif ; 
	if(joueurActif == 'X'){
		let div = document.querySelectorAll("div") ;
		div[indexCase].style.color = "red" ; 
			statut.style.color = "#f30aec";
	}
	if(joueurActif == 'O'){
		let div = document.querySelectorAll("div") ;
		div[indexCase].style.color = "#f30aec" ; 
		statut.style.color = "red";
	}
	
	this.innerHTML = joueurActif ; 
	verifGagne() ; 
	
}	

function verifGagne(){
	let tourGagnant = false ; 
	for(let conditionVictoire of conditionsVictoire){
		let val1 = etatJeu[conditionVictoire[0]];
		let val2 = etatJeu[conditionVictoire[1]];
		let val3 = etatJeu[conditionVictoire[2]];
		if(val1 == "" || val2 == "" || val3 == ""){
		
			continue; 
		}
		if(val1 == val2 && val2 == val3 ){
			tourGagnant= true ; 
			break  ; 
		}
		
	}
	
	if(tourGagnant){
	
		if(joueurActif == "X"){
			statut.style.color = "red" ; 
		}else{
			statut.style.color = "#f30aec" ; 
		}
		
		statut.innerHTML = gagne() ; 
		jeuActif = false ; 
		return ; 
	}
	
	if(!etatJeu.includes("")){
		statut.style.color = "#47dc53c4" ; 
		statut.innerHTML = egalite() ; 
		jeuActif = false ; 
		return  ; 
	}

	joueurActif = joueurActif == "X" ? "O"  : "X" ; 
	statut.innerHTML = tourJoueur() ; 
}

function recommencer(){
	p2.innerHTML = "O" ;
	p1.innerHTML = "X" ; 
	p2.style.width = "35px" ;
	p2.style.height=  "35px" ; 
	p1.style.width = "35px" ;
	p1.style.height=  "35px" ; 
	premier.innerHTML = "premier à jouer?" ; 
	statut.innerHTML = "" ; 	

	jeuActif = true ; 
	statut.style.color = "red" ; 
    etatJeu = ["","","","","","","","",""]; 
	document.querySelectorAll(".case").forEach(cell => cell.innerHTML="") ; 
	
	
}

















