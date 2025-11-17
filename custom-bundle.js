// Ensure the script runs safely after the entire DOM and jQuery are ready.
// This structure eliminates the need for separate $(document).ready wrappers.
$(document).ready(function() {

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
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 3000,
            startDelay: 0,
            loop: true,
            showCursor: true,
            cursorChar: '🎵',
        });
    }

    // --- STICKY HEADER & SMOOTH SCROLL LOGIC ---
    var $win = $(window);
    var $nav = $('.navbar-fixed-top');
    var scrollThreshold = 500;

    // Sticky Header Visibility Logic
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
        if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') || location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');

            if (target.length) {
                e.preventDefault();
                $('html, body').animate({
                    // Scrolls to target minus 50px offset for fixed header
                    scrollTop: target.offset().top - 50 
                }, 750);
            }
        }
    });
    
    // --- NAVBAR TOGGLE LOGIC ---
    $(".navbar-toggle").click(function(){
        // Uses jQuery's toggle() method for visibility
        $(".navbar-collapse").toggle();
    });

});