let filmler = [
    "Yüzüklerin Efendisi",
    "Harry Potter",
    "Ben 10",
    "Star Wars",
    "Ölümlü Dünya",
    "Interstellar",
    "Joker",
    "Batman",
    "Spiderman No Way Home"
];

        let filmList = document.getElementById("filmList");
        let filmInput = document.getElementById("filmInput");
        let filmForm = document.getElementById("filmForm");

        //sayfa ilk açıldığı zaman filmleri ekranda gösteriyoruz
        listeyiGuncelle(filmler);

        //form gönderildiğinde arama yapıyoruz
        filmForm.addEventListener("submit", function(e){
            e.preventDefault();
            let aranan = filmInput.value.trim().toLowerCase();

            let sonuc = filmler.filter(film => film.toLowerCase().includes(aranan));

            //liste güncellemesi
            listeyiGuncelle(sonuc);
        });
         

        function listeyiGuncelle(liste){
            filmList.innerHTML = ""; //öncekileri temizle

            if(liste.length === 0){
                let li = document.createElement("li");
                li.className = "list-group-item text-danger";
                li.textContent = "Film bulunamadı !!";
                filmList.appendChild(li);
                return;
            }

            liste.forEach(film => {
                let li = document.createElement("li");
                li.className = "list-group-item";
                li.textContent = film;
                filmList.appendChild(li);
            });

        }




