document.addEventListener('DOMContentLoaded', function() {
    // Setup Scroll Reveal
    function reveal() {
        var reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            var windowHeight = window.innerHeight;
            var elementTop = el.getBoundingClientRect().top;
            var elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add("active");
            }
        });
    }

    // Initialize
    window.addEventListener("scroll", reveal);
    reveal(); // Initial check
    
    // Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    console.log("Romantic page script ready (using inline handlers for cards)!");
});
