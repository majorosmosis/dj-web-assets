// Function to run the main logic, requiring the jQuery object ($)
function runCustomScripts($) {
    
    // --- TYPED.JS INITIALIZATION LOGIC ---
    if ($('#rotating-text').length) {
        const phrases = [
            'to elevate your special event?',
            'for a pro DJ who caters to YOUR vibe?',
            'to add event lighting or cold sparks?',
            'to record memories with an retro audio guestbook?',
            'to book a photo booth?',
            'for live musicians too?',
            'for a bilingual MC?'
        ];

        new Typed('#rotating-text', {
            strings: phrases,
            typeSpeed: 60, backSpeed: 40, backDelay: 3000, startDelay: 0,
            loop: true, showCursor: true, cursorChar: '🎵',
        });
    }

    // --- STICKY HEADER & SMOOTH SCROLL LOGIC ---
    var $win = $(window);
    var $nav = $('.navbar-fixed-top');
    var scrollThreshold = 500;

    function checkStickyHeader() {
        if ($win.scrollTop() > scrollThreshold) {
            $nav.addClass('navbar-visible');
        } else {
            $nav.removeClass('navbar-visible');
        }
    }

    // Run once on load and bind to scroll/resize events
    checkStickyHeader(); 
    $win.on('scroll resize', checkStickyHeader);
    
    // Smooth Scroll Logic
    $('a[href*="#"]:not([href="#"])').click(function(e) {
        // ... (Smooth scroll logic here) ...
    });
    
    // --- NAVBAR TOGGLE LOGIC ---
    $(".navbar-toggle").click(function(){
        $(".navbar-collapse").toggle();
    });

}

// Start checking for jQuery/DOMContentLoaded. 
// This is the safety net that ensures the code doesn't run until jQuery is ready.
if (typeof jQuery !== 'undefined' && typeof Typed !== 'undefined') {
    // If both are already loaded, execute immediately
    jQuery(document).ready(function($) {
        runCustomScripts($);
    });
} else {
    // Fallback if the dependencies are loaded late: wait for the window load event.
    window.onload = function() {
        if (typeof jQuery !== 'undefined' && typeof Typed !== 'undefined') {
            jQuery(document).ready(function($) {
                runCustomScripts($);
            });
        }
    };
}
