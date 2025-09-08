const statut = document.querySelector(".stat") ;
document.querySelector("#playertwo").addEventListener("click",choix2);
let p2 = document.querySelector("#playertwo");
let p1 =  document.querySelector("#playerone");
let premier = document.querySelector(".premier"); 


function choix2(){
	joueurActif = "O" ; 
	statut.innerHTML = tourJoueur() ; 
	p2.innerHTML = ""; 
	p1.innerHTML = "" ; 
	premier.innerHTML = "";
	p2.style.width = "0px" ;
	p2.style.height=  "0px" ; 	
	p1.style.width = "0px" ;
	p1.style.height=  "0px" ; 
	statut.style.color = "#e9f70f"; 

	
}
document.querySelector("#playerone").addEventListener("click",choix1);
function choix1(){
	joueurActif = "X" ; 
	statut.innerHTML = tourJoueur() ; 
	p2.innerHTML = ""; 
	p1.innerHTML = "" ;  
	premier.innerHTML = "" ; 
	p2.style.width = "0px" ;
	p2.style.height=  "0px" ; 	
	p1.style.width = "0px" ;
	p1.style.height=  "0px" ; 
	statut.style.color = "#1ef325e8"; 

	
}
let jeuActif = true ; 
let active_cell0 = true ; 
const gagne = () => `le joueur ${joueurActif} à gagné` ;
const egalite = () => "égalité" ; 
const tourJoueur = () => `c'est au tour  du joueur ${joueurActif}` ;
let etatJeu = [
	"X","X","X",
	"","","",
	"O","O","O"
];   
const conditionsVictoirehoanleX = [
	[3,4,5],
	[6,7,8],
	[0,3,6],
	[1,4,7],
	[2,5,8],
	[0,4,8],
	[2,4,6]
];
const conditionsVictoireO = [
	[3,4,5],
	[0,1,2],
	[0,3,6],
	[1,4,7],
	[2,5,8],
	[0,4,8],
	[2,4,6]
];




let cellule = document.querySelectorAll(".case") ; 
let cage = document.querySelectorAll(".case");
 
for(let i = 0 ; i<= 2 ; i++ ){
	cellule[i].innerHTML = 'X' ; 
}
for(let i = 6 ; i<= 8 ; i++ ){
	cellule[i].innerHTML = 'O' ; 
}
for(let i = 0 ; i<= 2 ; i++ ){
	cellule[i].style.color = '#1ef325e8' ; 
}
for(let i = 6 ; i<= 8 ; i++ ){
	cellule[i].style.color = '#e9f70f' ; 
}

document.querySelector("#recommencer").addEventListener("click",recommencer);
	
//CELLULE 0  amis 1,3,4
const boutton_0_1 = document.querySelector(".btn_0_1");
const boutton_0_3 = document.querySelector(".btn_0_3");
const boutton_0_4 = document.querySelector(".btn_0_4");
cellule[0].addEventListener("click",cell0);
function cell0(){
	  if(etatJeu[0] == "" || !jeuActif || etatJeu[0]!= joueurActif ){
		return ; 
	  }
	  // #cac415
	  boutton_0_1.style.color = 'black' ;
	  boutton_0_1.style.backgroundColor = '#9d87a9' ;
	  boutton_0_3.style.color = 'black' ;
	  boutton_0_3.style.backgroundColor = '#9d87a9' ;
	  boutton_0_4.style.color = 'black' ;
	  boutton_0_4.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X'){
		cellule[0].style.backgroundColor = '#91f734';
		cellule[1].style.backgroundColor = '#91f734';
		cellule[3].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
	  	
	  }
	  if(joueurActif == 'O'){
	  cellule[0].style.backgroundColor = ' #cac415';
	  cellule[1].style.backgroundColor = ' #cac415';
	  cellule[3].style.backgroundColor = ' #cac415';
      cellule[4].style.backgroundColor = ' #cac415';
	  }	
	  boutton_0_1.addEventListener("click",cell0_1);
	  function cell0_1(){
		if(etatJeu[1] != "" || !jeuActif){
			return
		}
		if(etatJeu[1] == "" && jeuActif){
			etatJeu[1] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[1].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[1].style.color = "#cac415"  ; 
			}
			cellule[1].innerHTML = joueurActif ; 
			etatJeu[0] = "" ; 
			cellule[0].innerHTML = "" ;
			console.log(etatJeu);
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
			
		}
		
	}
	
	boutton_0_3.addEventListener("click",cell0_3);
	function cell0_3(){
		if(etatJeu[3] != "" || !jeuActif){
			return;
		}
		if(etatJeu[3] == "" && jeuActif){
			etatJeu[3] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[3].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[3].style.color = "#cac415"  ; 
			}
			cellule[3].innerHTML = joueurActif ; 
			etatJeu[0] = "" ; 
			cellule[0].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			console.log(etatJeu);
			verifGagne();
			
		}
		
	}	
	
	boutton_0_4.addEventListener("click",cell0_4)
	function cell0_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif ){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[0] = "" ; 
			cellule[0].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			console.log(etatJeu);
			verifGagne();
		}
		
		
	}	
}

//pour cellule 1 amis 0 4 2
const boutton_1_0 = document.querySelector(".btn_1_0");
const boutton_1_4 = document.querySelector(".btn_1_4");
const boutton_1_2 = document.querySelector(".btn_1_2");
cellule[1].addEventListener("click",cell1);
function cell1(){
	  if(etatJeu[1] == "" || !jeuActif || etatJeu[1]!= joueurActif){
		return ; 
	  }
	  boutton_1_0.style.color = 'black' ;
	  boutton_1_0.style.backgroundColor = '#9d87a9' ;
	  boutton_1_4.style.color = 'black' ;
	  boutton_1_4.style.backgroundColor = '#9d87a9' ;
	  boutton_1_2.style.color = 'black' ;
	  boutton_1_2.style.backgroundColor = '#9d87a9' ;
	 if(joueurActif == 'X'){
		cellule[0].style.backgroundColor = '#91f734';
		cellule[1].style.backgroundColor = '#91f734';	
		cellule[2].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
	 }
	 if(joueurActif == 'O'){
		cellule[0].style.backgroundColor = '#cac415';
		cellule[1].style.backgroundColor = '#cac415';
		cellule[2].style.backgroundColor = '#cac415';
		cellule[4].style.backgroundColor = '#cac415';
	 }
	boutton_1_0.addEventListener("click",cell1_0);
	  function cell1_0(){
		if(etatJeu[0] != "" || !jeuActif){
			return;
		}
		if(etatJeu[0] == "" && jeuActif){
			etatJeu[0] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[0].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[0].style.color = "#cac415"  ; 
			}
			cellule[0].innerHTML = joueurActif ; 
			etatJeu[1] = "" ; 
			cellule[1].innerHTML = "" ;
			console.log(etatJeu);
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	
	boutton_1_4.addEventListener("click",cell1_4);
	function cell1_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[1] = "" ; 
			cellule[1].innerHTML = "" ;
			console.log(etatJeu);
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	boutton_1_2.addEventListener("click",cell1_2);
	function cell1_2(){
		if(etatJeu[2] != "" || !jeuActif){
			return;
		}
		if(etatJeu[2] == "" && jeuActif){
			etatJeu[2] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[2].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[2].style.color = "#cac415"  ; 
			}
			cellule[2].innerHTML = joueurActif ; 
			etatJeu[1] = "" ; 
			cellule[1].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	  
}	  


//pour cellule 2 amis 1 4 5 
const boutton_2_1 = document.querySelector(".btn_2_1");
const boutton_2_4 = document.querySelector(".btn_2_4");
const boutton_2_5 = document.querySelector(".btn_2_5");
cellule[2].addEventListener("click",cell2);
function cell2(){
	  if(etatJeu[2] == "" || !jeuActif || etatJeu[2]!= joueurActif){
		return ; 
	  }
	  boutton_2_1.style.color = 'black' ;
	  boutton_2_1.style.backgroundColor = '#9d87a9' ;
	  boutton_2_5.style.color = 'black' ;
	  boutton_2_5.style.backgroundColor = '#9d87a9' ;
	  boutton_2_4.style.color = 'black' ;
	  boutton_2_4.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X' ){
		cellule[1].style.backgroundColor = '#91f734';
		cellule[2].style.backgroundColor = '#91f734';
		cellule[5].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
	  }
	  if(joueurActif == 'O' ){
		cellule[1].style.backgroundColor = '#cac415';
		cellule[2].style.backgroundColor = '#cac415';
		cellule[5].style.backgroundColor = '#cac415';
		cellule[4].style.backgroundColor = '#cac415';
	  }
	  boutton_2_1.addEventListener("click",cell2_1);
	  function cell2_1(){
		if(etatJeu[1] != "" || !jeuActif){
			return;
		}
		if(etatJeu[1] == "" && jeuActif){
			etatJeu[1] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[1].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[1].style.color = "#cac415"  ; 
			}
			cellule[1].innerHTML = joueurActif ; 
			etatJeu[2] = "" ; 
			cellule[2].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	
	 boutton_2_4.addEventListener("click",cell2_4);
	 function cell2_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[2] = "" ; 
			cellule[2].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
    boutton_2_5.addEventListener("click",cell2_5);
	 function cell2_5(){
		if(etatJeu[5] != "" || !jeuActif){
			return;
		}
		if(etatJeu[5] == "" && jeuActif){
			etatJeu[5] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[5].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[5].style.color = "#cac415"  ; 
			}
			cellule[5].innerHTML = joueurActif ; 
			etatJeu[2] = "" ; 
			cellule[2].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	  
	  
	  
}	  

//pour cellule 3 amis 0  4  6 
const boutton_3_0 = document.querySelector(".btn_3_0");
const boutton_3_4 = document.querySelector(".btn_3_4");
const boutton_3_6 = document.querySelector(".btn_3_6");
cellule[3].addEventListener("click",cell3);
function cell3(){
	  if(etatJeu[3] == "" || !jeuActif || etatJeu[3]!= joueurActif){
		return ; 
	  }
	  boutton_3_0.style.color = 'black' ;
	  boutton_3_0.style.backgroundColor = '#9d87a9' ;
	  boutton_3_4.style.color = 'black' ;
	  boutton_3_4.style.backgroundColor = '#9d87a9' ;
	  boutton_3_6.style.color = 'black' ;
	  boutton_3_6.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X'){
		cellule[0].style.backgroundColor = '#91f734';
		cellule[3].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
		cellule[6].style.backgroundColor = '#91f734';
	  }
	  if(joueurActif == 'O'){
		cellule[0].style.backgroundColor = '#cac415';
		cellule[3].style.backgroundColor = '#cac415';
		cellule[4].style.backgroundColor = '#cac415';
		cellule[6].style.backgroundColor = '#cac415';
	  }
	 boutton_3_0.addEventListener("click",cell3_0);
	 function cell3_0(){
		if(etatJeu[0] != "" || !jeuActif){
			return;
		}
		if(etatJeu[0] == "" && jeuActif){
			etatJeu[0] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[0].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[0].style.color = "#cac415"  ; 
			}
			cellule[0].innerHTML = joueurActif ; 
			etatJeu[3] = "" ; 
			cellule[3].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	
	 boutton_3_4.addEventListener("click",cell3_4);
	 function cell3_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[3] = "" ; 
			cellule[3].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	
	boutton_3_6.addEventListener("click",cell3_6);
	 function cell3_6(){
		if(etatJeu[6] != "" || !jeuActif){
			return;
		}
		if(etatJeu[6] == "" && jeuActif){
			etatJeu[6] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[6].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[6].style.color = "#cac415"  ; 
			}
			cellule[6].innerHTML = joueurActif ; 
			etatJeu[3] = "" ; 
			cellule[3].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	  
}	  

//pour cellule 4 amis 0  1 2 3 5 6 7 8   
const boutton_4_0 = document.querySelector(".btn_4_0");
const boutton_4_1 = document.querySelector(".btn_4_1");
const boutton_4_2 = document.querySelector(".btn_4_2");
const boutton_4_3 = document.querySelector(".btn_4_3");
const boutton_4_5 = document.querySelector(".btn_4_5");
const boutton_4_6 = document.querySelector(".btn_4_6");
const boutton_4_7 = document.querySelector(".btn_4_7");
const boutton_4_8 = document.querySelector(".btn_4_8");
cellule[4].addEventListener("click",cell4);
function cell4(){
	  if(etatJeu[4] == "" || !jeuActif || etatJeu[4]!= joueurActif){
		return ; 
	  }
	  //change la couleur des boutton losqu on click sur la case correspondant
	  boutton_4_1.style.color = 'black' ;
	  boutton_4_1.style.backgroundColor = '#9d87a9' ;
	  boutton_4_3.style.color = 'black' ;
	  boutton_4_3.style.backgroundColor = '#9d87a9' ;
	  boutton_4_2.style.color = 'black' ;
	  boutton_4_2.style.backgroundColor = '#9d87a9' ;
	  boutton_4_0.style.color = 'black' ;
	  boutton_4_0.style.backgroundColor = '#9d87a9' ;
	  boutton_4_5.style.color = 'black' ;
	  boutton_4_5.style.backgroundColor = '#9d87a9' ;
	  boutton_4_6.style.color = 'black' ;
	  boutton_4_6.style.backgroundColor = '#9d87a9' ;
	  boutton_4_7.style.color = 'black' ;
	  boutton_4_7.style.backgroundColor = '#9d87a9' ;
	  boutton_4_8.style.color = 'black' ;
	  boutton_4_8.style.backgroundColor = '#9d87a9' ;

	 
	  if(joueurActif == 'X' ){
		for(let i = 0 ; i<= 8 ; i++ ){
			cellule[i].style.backgroundColor = " #91f734"; 
		}
	  }
	   if(joueurActif == 'O' ){
		for(let i = 0 ; i<= 8 ; i++ ){
			cellule[i].style.backgroundColor = " #cac415"; 
		}
	  }
	  
	
	  boutton_4_0.addEventListener("click",cell4_0);
	  function cell4_0(){
		if(etatJeu[0] != "" || !jeuActif){
			return;
		}
		if(etatJeu[0] == "" && jeuActif){
			etatJeu[0] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[0].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[0].style.color = "#cac415"  ; 
			}
			cellule[0].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	  boutton_4_1.addEventListener("click",cell4_1);
	  function cell4_1(){
		if(etatJeu[1] != "" || !jeuActif){
			return;
		}
		if(etatJeu[1] == "" && jeuActif){
			etatJeu[1] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[1].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[1].style.color = "#cac415"  ; 
			}
			cellule[1].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_4_2.addEventListener("click",cell4_2);
	  function cell4_2(){
		if(etatJeu[2] != "" || !jeuActif){
			return;
		}
		if(etatJeu[2] == "" && jeuActif){
			etatJeu[2] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[2].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[2].style.color = "#cac415"  ; 
			}
			cellule[2].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_4_3.addEventListener("click",cell4_3);
	  function cell4_3(){
		if(etatJeu[3] != "" || !jeuActif){
			return;
		}
		if(etatJeu[3] == "" && jeuActif){
			etatJeu[3] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[3].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[3].style.color = "#cac415"  ; 
			}
			cellule[3].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_4_5.addEventListener("click",cell4_5);
	  function cell4_5(){
		if(etatJeu[5] != "" || !jeuActif){
			return;
		}
		if(etatJeu[5] == "" && jeuActif){
			etatJeu[5] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[5].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[5].style.color = "#cac415"  ; 
			}
			cellule[5].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_4_6.addEventListener("click",cell4_6);
	  function cell4_6(){
		if(etatJeu[6] != "" || !jeuActif){
			return;
		}
		if(etatJeu[6] == "" && jeuActif){
			etatJeu[6] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[6].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[6].style.color = "#cac415"  ; 
			}
			cellule[6].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_4_7.addEventListener("click",cell4_7);
	  function cell4_7(){
		if(etatJeu[7] != "" || !jeuActif){
			return;
		}
		if(etatJeu[7] == "" && jeuActif){
			etatJeu[7] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[7].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[7].style.color = "#cac415"  ; 
			}
			cellule[7].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	boutton_4_8.addEventListener("click",cell4_8);
	  function cell4_8(){
		if(etatJeu[8] != "" || !jeuActif){
			return;
		}
		if(etatJeu[8] == "" && jeuActif){
			etatJeu[8] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[8].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[8].style.color = "#cac415"  ; 
			}
			cellule[8].innerHTML = joueurActif ; 
			etatJeu[4] = "" ; 
			cellule[4].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
		
		
}

//pour cellule 5 amis 2 4 8  
const boutton_5_2 = document.querySelector(".btn_5_2");
const boutton_5_4 = document.querySelector(".btn_5_4");
const boutton_5_8 = document.querySelector(".btn_5_8");
cellule[5].addEventListener("click",cell5);
function cell5(){
	  if(etatJeu[5] == "" || !jeuActif || etatJeu[5]!= joueurActif){
		return ; 
	  }
	  boutton_5_2.style.color = 'black' ;
	  boutton_5_2.style.backgroundColor = '#9d87a9' ;
	  boutton_5_4.style.color = 'black' ;
	  boutton_5_4.style.backgroundColor = '#9d87a9' ;
	  boutton_5_8.style.color = 'black' ;
	  boutton_5_8.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X'){
	  cellule[5].style.backgroundColor = '#91f734';
	  cellule[2].style.backgroundColor = '#91f734';
	  cellule[4].style.backgroundColor = '#91f734';
	  cellule[8].style.backgroundColor = '#91f734';
	  }
	  if(joueurActif == 'O'){
	  cellule[5].style.backgroundColor = '#cac415';
	  cellule[2].style.backgroundColor = '#cac415';
	  cellule[4].style.backgroundColor = '#cac415';
	  cellule[8].style.backgroundColor = '#cac415';
	  }
	  boutton_5_2.addEventListener("click",cell5_2);
	  function cell5_2(){
		if(etatJeu[2] != "" || !jeuActif){
			return;
		}
		if(etatJeu[2] == "" && jeuActif){
			etatJeu[2] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[2].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[2].style.color = "#cac415"  ; 
			}
			cellule[2].innerHTML = joueurActif ; 
			etatJeu[5] = "" ; 
			cellule[5].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	boutton_5_4.addEventListener("click",cell5_4);
	  function cell5_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[5] = "" ; 
			cellule[5].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	boutton_5_8.addEventListener("click",cell5_8);
	  function cell5_8(){
		if(etatJeu[8] != "" || !jeuActif){
			return;
		}
		if(etatJeu[8] == "" && jeuActif){
			etatJeu[8] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[8].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[8].style.color = "#cac415"  ; 
			}
			cellule[8].innerHTML = joueurActif ; 
			etatJeu[5] = "" ; 
			cellule[5].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	  
}
//pour cellule 6 amis 3 4 7  
const boutton_6_3 = document.querySelector(".btn_6_3");
const boutton_6_4 = document.querySelector(".btn_6_4");
const boutton_6_7 = document.querySelector(".btn_6_7");
cellule[6].addEventListener("click",cell6);
function cell6(){
	  if(etatJeu[6] == "" || !jeuActif || etatJeu[6]!= joueurActif){
		return ; 
	  }
	  boutton_6_3.style.color = 'black' ;
	  boutton_6_3.style.backgroundColor = '#9d87a9' ;
	  boutton_6_4.style.color = 'black' ;
	  boutton_6_4.style.backgroundColor = '#9d87a9' ;
	  boutton_6_7.style.color = 'black' ;
	  boutton_6_7.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X'){
	  cellule[3].style.backgroundColor = '#91f734';
	  cellule[4].style.backgroundColor = '#91f734';
	  cellule[7].style.backgroundColor = '#91f734';
	  cellule[6].style.backgroundColor = '#91f734';
	  }
	  if(joueurActif == 'O'){
	  cellule[3].style.backgroundColor = '#cac415';
	  cellule[4].style.backgroundColor = '#cac415';
	  cellule[7].style.backgroundColor = '#cac415';
	  cellule[6].style.backgroundColor = '#cac415';
	  }
	  boutton_6_3.addEventListener("click",cell6_3);
	  function cell6_3(){
		if(etatJeu[3] != "" || !jeuActif){
			return;
		}
		if(etatJeu[3] == "" && jeuActif){
			etatJeu[3] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[3].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[3].style.color = "#cac415"  ; 
			}
			cellule[3].innerHTML = joueurActif ; 
			etatJeu[6] = "" ; 
			cellule[6].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_6_4.addEventListener("click",cell6_4);
	  function cell6_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[6] = "" ; 
			cellule[6].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_6_7.addEventListener("click",cell6_7);
	  function cell6_7(){
		if(etatJeu[7] != "" || !jeuActif){
			return;
		}
		if(etatJeu[7] == "" && jeuActif){
			etatJeu[7] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[7].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[7].style.color = "#cac415"  ; 
			}
			cellule[7].innerHTML = joueurActif ; 
			etatJeu[6] = "" ; 
			cellule[6].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
}

//pour cellule 7 amis 6 4 8  
const boutton_7_6 = document.querySelector(".btn_7_6");
const boutton_7_4 = document.querySelector(".btn_7_4");
const boutton_7_8 = document.querySelector(".btn_7_8");
cellule[7].addEventListener("click",cell7);
function cell7(){
	  if(etatJeu[7] == "" || !jeuActif || etatJeu[7]!= joueurActif){
		return ; 
	  }
	  boutton_7_6.style.color = 'black' ;
	  boutton_7_6.style.backgroundColor = '#9d87a9' ;
	  boutton_7_4.style.color = 'black' ;
	  boutton_7_4.style.backgroundColor = '#9d87a9' ;
	  boutton_7_8.style.color = 'black' ;
	  boutton_7_8.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == 'X' ){
		cellule[7].style.backgroundColor = '#91f734';
		cellule[6].style.backgroundColor = '#91f734';
		cellule[8].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
	  }
	   if(joueurActif == 'O' ){
	  cellule[7].style.backgroundColor = '#cac415';
	  cellule[6].style.backgroundColor = '#cac415';
	  cellule[8].style.backgroundColor = '#cac415';
	  cellule[4].style.backgroundColor = '#cac415';
	  }
	  boutton_7_6.addEventListener("click",cell7_6);
	   function cell7_6(){
		if(etatJeu[6] != "" || !jeuActif){
			return;
		}
		if(etatJeu[6] == "" && jeuActif){
			etatJeu[6] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[6].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[6].style.color = "#cac415"  ; 
			}
			cellule[6].innerHTML = joueurActif ; 
			etatJeu[7] = "" ; 
			cellule[7].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
	  boutton_7_4.addEventListener("click",cell7_4);
	   function cell7_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[7] = "" ; 
			cellule[7].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	  boutton_7_8.addEventListener("click",cell7_8);
	   function cell7_8(){
		if(etatJeu[8] != "" || !jeuActif){
			return;
		}
		if(etatJeu[8] == "" && jeuActif){
			etatJeu[8] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[8].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[8].style.color = "#cac415"  ; 
			}
			cellule[8].innerHTML = joueurActif ; 
			etatJeu[7] = "" ; 
			cellule[7].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
}
//pour cellule 8 amis 4 5 7  
const boutton_8_4 = document.querySelector(".btn_8_4");
const boutton_8_5 = document.querySelector(".btn_8_5");
const boutton_8_7 = document.querySelector(".btn_8_7");
cellule[8].addEventListener("click",cell8);
function cell8(){
	  if(etatJeu[8] == "" || !jeuActif || etatJeu[8]!= joueurActif){
		return ; 
	  }
	  boutton_8_5.style.color = 'black' ;
	  boutton_8_5.style.backgroundColor = '#9d87a9' ;
	  boutton_8_4.style.color = 'black' ;
	  boutton_8_4.style.backgroundColor = '#9d87a9' ;
	  boutton_8_7.style.color = 'black' ;
	  boutton_8_7.style.backgroundColor = '#9d87a9' ;
	  if(joueurActif == "X"){
		cellule[8].style.backgroundColor = '#91f734';
		cellule[4].style.backgroundColor = '#91f734';
		cellule[5].style.backgroundColor = '#91f734';
		cellule[7].style.backgroundColor = '#91f734';
	  }
	  if(joueurActif == "O"){
		cellule[8].style.backgroundColor = '#cac415';
		cellule[4].style.backgroundColor = '#cac415';
		cellule[5].style.backgroundColor = '#cac415';
		cellule[7].style.backgroundColor = '#cac415';
	  }
	  boutton_8_4.addEventListener("click",cell8_4);
	   function cell8_4(){
		if(etatJeu[4] != "" || !jeuActif){
			return;
		}
		if(etatJeu[4] == "" && jeuActif){
			etatJeu[4] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[4].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[4].style.color = "#cac415"  ; 
			}
			cellule[4].innerHTML = joueurActif ; 
			etatJeu[8] = "" ; 
			cellule[8].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_8_5.addEventListener("click",cell8_5);
	   function cell8_5(){
		if(etatJeu[5] != "" || !jeuActif){
			return;
		}
		if(etatJeu[5] == "" && jeuActif){
			etatJeu[5] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[5].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[5].style.color = "#cac415"  ; 
			}
			cellule[5].innerHTML = joueurActif ; 
			etatJeu[8] = "" ; 
			cellule[8].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921"; 
			}
			verifGagne();
			
		}
		
	}
	 boutton_8_7.addEventListener("click",cell8_7);
	   function cell8_7(){
		if(etatJeu[7] != "" || !jeuActif){
			return;
		}
		if(etatJeu[7] == "" && jeuActif){
			etatJeu[7] = joueurActif ; 
			if(joueurActif == 'X'){
				cellule[7].style.color = "#1ef325e8"  ; 
			}
			if(joueurActif == 'O'){
				cellule[7].style.color = "#cac415"  ; 
			}
			cellule[7].innerHTML = joueurActif ; 
			etatJeu[8] = "" ; 
			cellule[8].innerHTML = "" ;
			for(let i = 0 ; i<= 8 ; i++ ){
				cellule[i].style.backgroundColor = " #091921 "; 
			}
			verifGagne();
			
		}
		
	}
}




function verifGagne(){
	let tourGagnant = false ; 
		for(let conditionVictoireX of conditionsVictoirehoanleX){
			let val1 = etatJeu[conditionVictoireX[0]];
			let val2 = etatJeu[conditionVictoireX[1]];
			let val3 = etatJeu[conditionVictoireX[2]];
			if(val1 == "" || val2 == "" || val3 == ""){
				continue;
			}
			if(val1 == "X" && val2 == "X" && val3 == "X"  ){
				tourGagnant = true ; 
				break ; 
			}
		}
		for(let conditionVictoireO of conditionsVictoireO){
			let val4 = etatJeu[conditionVictoireO[0]];
			let val5 = etatJeu[conditionVictoireO[1]];
			let val6 = etatJeu[conditionVictoireO[2]];
			if(val4 == "" || val5 == "" || val6 == ""){
				continue;
			}
			if(val4 == "O" && val5 == "O" && val6 == "O"  ){
				tourGagnant = true ; 
				break ; 
			}
		}
		
		
		if(tourGagnant){
			statut.innerHTML = gagne();
			jeuActif = false ; 
			return ; 
		}
		//repeindre tout les bouttons commandes en couleur initiale
		boutton_0_1.style.color = '#03e9f4' ;
		boutton_0_1.style.backgroundColor = '#091921' ;
		boutton_0_3.style.color = '#03e9f4' ;
		boutton_0_3.style.backgroundColor = '#091921' ;
		boutton_0_4.style.color = '#03e9f4' ;
		boutton_0_4.style.backgroundColor = '#091921' ;
		boutton_1_0.style.color = '#03e9f4' ;
		boutton_1_0.style.backgroundColor = '#091921' ;
		boutton_1_4.style.color = '#03e9f4' ;	
		boutton_1_4.style.backgroundColor = '#091921' ;
		boutton_1_2.style.color = '#03e9f4' ;
		boutton_1_2.style.backgroundColor = '#091921' ;
		boutton_2_1.style.color = '#03e9f4' ;
		boutton_2_1.style.backgroundColor = '#091921' ;
		boutton_2_5.style.color = '#03e9f4' ;
		boutton_2_5.style.backgroundColor = '#091921' ;
		boutton_2_4.style.color = '#03e9f4' ;
		boutton_2_4.style.backgroundColor = '#091921' ;
		boutton_3_0.style.color = '#03e9f4' ;
		boutton_3_0.style.backgroundColor = '#091921' ;
		boutton_3_4.style.color = '#03e9f4' ;
		boutton_3_4.style.backgroundColor = '#091921' ;
		boutton_3_6.style.color = '#03e9f4' ;
		boutton_3_6.style.backgroundColor = '#091921' ;
		boutton_4_1.style.color = '#03e9f4' ;
		boutton_4_1.style.backgroundColor = '#091921' ;
		boutton_4_3.style.color = '#03e9f4' ;
		boutton_4_3.style.backgroundColor = '#091921' ;
		boutton_4_2.style.color = '#03e9f4' ;
		boutton_4_2.style.backgroundColor = '#091921' ;
		boutton_4_0.style.color = '#03e9f4' ;
		boutton_4_0.style.backgroundColor = '#091921' ;
		boutton_4_5.style.color = '#03e9f4' ;
		boutton_4_5.style.backgroundColor = '#091921' ;
		boutton_4_6.style.color = '#03e9f4' ;
		boutton_4_6.style.backgroundColor = '#091921' ;
		boutton_4_7.style.color = '#03e9f4' ;
		boutton_4_7.style.backgroundColor = '#091921' ;
		boutton_4_8.style.color = '#03e9f4' ;
		boutton_4_8.style.backgroundColor = '#091921' ;
		boutton_5_2.style.color = '#03e9f4' ;
		boutton_5_2.style.backgroundColor = '#091921' ;
		boutton_5_4.style.color = '#03e9f4' ;
		boutton_5_4.style.backgroundColor = '#091921' ;
		boutton_5_8.style.color = '#03e9f4' ;
		boutton_5_8.style.backgroundColor = '#091921' ;
		boutton_6_3.style.color = '#03e9f4' ;
		boutton_6_3.style.backgroundColor = '#091921' ;
		boutton_6_4.style.color = '#03e9f4' ;
		boutton_6_4.style.backgroundColor = '#091921' ;
		boutton_6_7.style.color = '#03e9f4' ;
		boutton_6_7.style.backgroundColor = '#091921' ;
		boutton_7_6.style.color = '#03e9f4' ;
		boutton_7_6.style.backgroundColor = '#091921' ;
		boutton_7_4.style.color = '#03e9f4' ;
		boutton_7_4.style.backgroundColor = '#091921' ;
		boutton_7_8.style.color = '#03e9f4' ;
		boutton_7_8.style.backgroundColor = '#091921' ;
		boutton_8_5.style.color = '#03e9f4' ;
		boutton_8_5.style.backgroundColor = '#091921' ;
		boutton_8_4.style.color = '#03e9f4' ;
		boutton_8_4.style.backgroundColor = '#091921' ;
		boutton_8_7.style.color = '#03e9f4' ;
		boutton_8_7.style.backgroundColor = '#091921' ;
		
		
		joueurActif = joueurActif == 'X' ? "O" : 'X' ;   
		if(joueurActif == 'X'){
			statut.style.color = "#1ef325e8"; 
		}
		if(joueurActif == 'O'){
			statut.style.color = "#e9f70f"; 
		}
			
		
		statut.innerHTML = tourJoueur() ; 
		console.log(joueurActif);	
}	
function recommencer(){	
	//retour au position initiale et couleur de chaque case deja occupé initiale ainsi que les dimmension des bouttons
	p2.innerHTML = "O" ;
	p1.innerHTML = "X" ; 
	p2.style.width = "35px" ;
	p2.style.height=  "35px" ; 
	p1.style.width = "35px" ;
	p1.style.height=  "35px" ; 
	premier.innerHTML = "premier à jouer?" ; 
	statut.innerHTML = "" ; 	
	joueurActif = '' ; 
	jeuActif = true ; 
    etatJeu = ["X","X","X","","","","O","O","O"]; 
	for(let i = 0 ; i<= 2 ; i++ ){
		cellule[i].innerHTML = 'X' ; 
	}
	for(let i = 3 ; i<= 5 ; i++ ){
		cellule[i].innerHTML = '' ; 
	}
	
	for(let i = 6 ; i<= 8 ; i++ ){
		cellule[i].innerHTML = 'O' ; 
	}
	for(let i = 0 ; i<= 2 ; i++ ){
	cellule[i].style.color = '#1ef325e8' ; 
	}
	for(let i = 6 ; i<= 8 ; i++ ){
		cellule[i].style.color = '#e9f70f' ; 
	}

	//mitovy aminy le eo ambony fa recommencer de tsy maintsy averina lava be lele
		boutton_0_1.style.color = '#03e9f4' ;
		boutton_0_1.style.backgroundColor = '#091921' ;
		boutton_0_3.style.color = '#03e9f4' ;
		boutton_0_3.style.backgroundColor = '#091921' ;
		boutton_0_4.style.color = '#03e9f4' ;
		boutton_0_4.style.backgroundColor = '#091921' ;
		boutton_1_0.style.color = '#03e9f4' ;
		boutton_1_0.style.backgroundColor = '#091921' ;
		boutton_1_4.style.color = '#03e9f4' ;	
		boutton_1_4.style.backgroundColor = '#091921' ;
		boutton_1_2.style.color = '#03e9f4' ;
		boutton_1_2.style.backgroundColor = '#091921' ;
		boutton_2_1.style.color = '#03e9f4' ;
		boutton_2_1.style.backgroundColor = '#091921' ;
		boutton_2_5.style.color = '#03e9f4' ;
		boutton_2_5.style.backgroundColor = '#091921' ;
		boutton_2_4.style.color = '#03e9f4' ;
		boutton_2_4.style.backgroundColor = '#091921' ;
		boutton_3_0.style.color = '#03e9f4' ;
		boutton_3_0.style.backgroundColor = '#091921' ;
		boutton_3_4.style.color = '#03e9f4' ;
		boutton_3_4.style.backgroundColor = '#091921' ;
		boutton_3_6.style.color = '#03e9f4' ;
		boutton_3_6.style.backgroundColor = '#091921' ;
		boutton_4_1.style.color = '#03e9f4' ;
		boutton_4_1.style.backgroundColor = '#091921' ;
		boutton_4_3.style.color = '#03e9f4' ;
		boutton_4_3.style.backgroundColor = '#091921' ;
		boutton_4_2.style.color = '#03e9f4' ;
		boutton_4_2.style.backgroundColor = '#091921' ;
		boutton_4_0.style.color = '#03e9f4' ;
		boutton_4_0.style.backgroundColor = '#091921' ;
		boutton_4_5.style.color = '#03e9f4' ;
		boutton_4_5.style.backgroundColor = '#091921' ;
		boutton_4_6.style.color = '#03e9f4' ;
		boutton_4_6.style.backgroundColor = '#091921' ;
		boutton_4_7.style.color = '#03e9f4' ;
		boutton_4_7.style.backgroundColor = '#091921' ;
		boutton_4_8.style.color = '#03e9f4' ;
		boutton_4_8.style.backgroundColor = '#091921' ;
		boutton_5_2.style.color = '#03e9f4' ;
		boutton_5_2.style.backgroundColor = '#091921' ;
		boutton_5_4.style.color = '#03e9f4' ;
		boutton_5_4.style.backgroundColor = '#091921' ;
		boutton_5_8.style.color = '#03e9f4' ;
		boutton_5_8.style.backgroundColor = '#091921' ;
		boutton_6_3.style.color = '#03e9f4' ;
		boutton_6_3.style.backgroundColor = '#091921' ;
		boutton_6_4.style.color = '#03e9f4' ;
		boutton_6_4.style.backgroundColor = '#091921' ;
		boutton_6_7.style.color = '#03e9f4' ;
		boutton_6_7.style.backgroundColor = '#091921' ;
		boutton_7_6.style.color = '#03e9f4' ;
		boutton_7_6.style.backgroundColor = '#091921' ;
		boutton_7_4.style.color = '#03e9f4' ;
		boutton_7_4.style.backgroundColor = '#091921' ;
		boutton_7_8.style.color = '#03e9f4' ;
		boutton_7_8.style.backgroundColor = '#091921' ;
		boutton_8_5.style.color = '#03e9f4' ;
		boutton_8_5.style.backgroundColor = '#091921' ;
		boutton_8_4.style.color = '#03e9f4' ;
		boutton_8_4.style.backgroundColor = '#091921' ;
		boutton_8_7.style.color = '#03e9f4' ;
		boutton_8_7.style.backgroundColor = '#091921' ;
	
}
    
		
   



	


