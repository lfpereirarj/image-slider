$(document).ready(function() {

    var $slides  = $('.slide');
    var $dots    = $('.dot');
    var total    = $slides.length;
    var current  = 0;
    var timer    = null;
    var speed    = 500;
    var delay    = 4000;

    function goTo(n) {
        if (n === current) return;
        $slides.eq(current).stop(true, true).fadeOut(speed);
        $dots.eq(current).removeClass('active');
        current = (n + total) % total;
        $slides.eq(current).stop(true, true).fadeIn(speed);
        $dots.eq(current).addClass('active');
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAuto() {
        timer = setInterval(next, delay);
    }

    function stopAuto() {
        clearInterval(timer);
        timer = null;
    }

    $slides.eq(0).show();
    $dots.eq(0).addClass('active');

    $('.btn-next').click(function(e) {
        e.preventDefault();
        stopAuto();
        next();
        startAuto();
    });

    $('.btn-prev').click(function(e) {
        e.preventDefault();
        stopAuto();
        prev();
        startAuto();
    });

    $dots.click(function(e) {
        e.preventDefault();
        stopAuto();
        goTo($dots.index(this));
        startAuto();
    });

    $('#slider').hover(
        function() { stopAuto(); },
        function() { startAuto(); }
    );

    startAuto();

});
