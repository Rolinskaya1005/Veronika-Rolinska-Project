let heading1 = document.getElementById("h1");
let season = document.getElementById("season");


        function spring () {
            heading1.innerHTML = "Весна";
            season.innerHTML = "Весна — це перехідна пора року між зимою та літом, <br><br> що символізує пробудження природи, відродження та оновлення життя. <br><br> Вона характеризується поступовим підвищенням температури повітря, <br><br> збільшенням світлового дня, цвітінням рослин та поверненням перелітних птахів.";
            heading1.style.color = "purple";
            season.style.color = "darkmagenta";
            document.body.style.backgroundColor = "peachpuff";
            document.getElementById("myImage").src = "spring.jpg";
}

        function summer () {
            heading1.innerHTML = "Літо";
             season.innerHTML = "Літо — це найтепліша пора року, яка настає після весни та передує осені. <br><br> У Північній півкулі(де розташована Україна) календарне літо триває з 1 червня до кінця серпня. <br><br> Вона характеризується довгими днями, високими температурами та активним життям природи.";
             heading1.style.color = "blue";
             season.style.color = "blue";
             document.body.style.backgroundColor = "lightblue";
             document.getElementById("myImage").src = "summer.jpg";
        }

        function autumn () {
            heading1.innerHTML = "Осінь";
            season.innerHTML = "Осінь — це пора року, що настає після літа та передує зимі. <br><br> Вона характеризується поступовим зниженням температури повітря, <br><br> скороченням світлового дня та зміною кольору листя на деревах.Осінь приносить прохолодні дні, <br><br> дощі та підготовку природи до зимового періоду.";
        heading1.style.color = "brown";
            season.style.color = "brown";
            document.body.style.backgroundColor = "lightsalmon";
            document.getElementById("myImage").src = "autumn.jpg";
        }

        function winter () {
            heading1.innerHTML = "Зима";
            season.innerHTML = "Зима — найхолодніша пора року, яка настає після осені та передує весні. <br><br> У Північній півкулі(де розташована Україна) календарна зима триває з 1 грудня до кінця лютого. <br><br> Вона характеризується короткими днями, низькими температурами та часто випаданням снігу.";
            heading1.style.color = "gray";
            season.style.color = "gray";
            document.body.style.backgroundColor = "lightsteelblue";
            document.getElementById("myImage").src = "winter.jpg";
        }