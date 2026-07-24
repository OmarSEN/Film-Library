/*
 NOM : SENSAOUI Omar
 GROUPE : 45
*/

var createFilm = function (index) {
	/*
	createFilm : cree un film
	Parametres:
		index (entier) : Le nombre qui represente l'indice de l'élément a creer dont filmData
	Résultats :
       	l'élément DOM div.film correspondant au film d'indice index
	*/
	
    var parent = document.getElementById("films")

    var div_film = document.createElement("div");
    div_film.className = 'film';
    div_film.id = index  +'-film';

    var imgFilm = document.createElement("img");
    imgFilm.src = filmData[index]['image'];
    imgFilm.alt = filmData[index]['title'];

    var titreFilm = document.createElement("h3");
    titreFilm.innerHTML = filmData[index]['title'];

    div_film.appendChild(imgFilm);
    div_film.appendChild(titreFilm);
    parent.appendChild(div_film);

}

var rechercheFilms = function () {
	/*
	rechercheFilms : Affiche Les films dont le title contient le texte présent dans #filter dans le catalogue #films. 
	
	Résultats :
       	
	*/

    var input = document.getElementById('filter');
    var listeFilms = document.getElementsByClassName('film');

    for ( var i = 0; i<listeFilms.length; i++) {
      var h3 = listeFilms[i].querySelector('h3');
      var txt = h3.textContent.toLowerCase();
      if (txt.includes(input.value.toLowerCase())) {
        listeFilms[i].style.display = '';
      }
      else {
        listeFilms[i].style.display = 'none';
      }
    }
}

var display_infos = function() {

    var details = document.getElementById("details");
    if (this.checked === false) {
       details.style.display = 'none';
    }
    else {
       details.style.display = '';
    }

}

var affiche_txt = function () {
    var details = document.getElementById("details");
    var ind = parseInt(this.id[0]) ;
    details.innerHTML = filmData[ind]['text'];

}

var masquer_txt = function () {
  var details = document.getElementById("details");
  details.innerHTML = '';

}

var ajout_favori = function() {

    var zone = document.getElementById('select1');
    if (zone.innerHTML === '<span>1</span>') {
      var span = document.querySelector('#select1 span');
      this.removeEventListener('click',ajout_favori);
      this.addEventListener("click",supprime_favori);
      zone.insertBefore(this,span);
    }

    else  {
      var zone2 = document.getElementById('select2');
      if (zone2.innerHTML === '<span>2</span>') {
        var span = document.querySelector('#select2 span');
        this.removeEventListener('click',ajout_favori);
        this.addEventListener("click",supprime_favori);
        zone2.insertBefore(this,span);
      }
      else {
        window.alert('Vous avez déja sélectionné deux films ');
      }
    }
}

var supprime_favori = function() {
    var parent = document.getElementById("films");
    var zone = this.parentNode;
    this.addEventListener('click',ajout_favori);
    parent.appendChild(this);


}

var setupListeners = function() {

    for (var index=0; index<filmData.length; index++) {
      createFilm(index);
    }

    var  input = document.getElementById('filter');
    input.addEventListener('keyup',rechercheFilms);

    var caseDetails = document.getElementById("showDetails");
    caseDetails.addEventListener("change",display_infos);

    var films = document.querySelectorAll('div.film');
    for (var i=0; i<films.length; i++) {
      films[i].addEventListener('mouseover',affiche_txt);
      films[i].addEventListener('mouseout',masquer_txt);
      films[i].addEventListener('click',ajout_favori);
    }


}

window.addEventListener("load",setupListeners);
