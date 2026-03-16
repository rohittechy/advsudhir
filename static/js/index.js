document.addEventListener("DOMContentLoaded", function () {

    console.log("Vakil-Desk Website Loaded Successfully");

    // Smooth scroll for navigation
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function(e){
            const target = document.querySelector(this.getAttribute("href"));

            if(target){
                e.preventDefault();
                target.scrollIntoView({
                    behavior:"smooth"
                });
            }
        });
    });

});