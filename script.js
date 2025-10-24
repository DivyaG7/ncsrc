$(document).ready(function () {
    // Show or hide the scroll-to-top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) { // Adjust the value as needed
            $('#scrollToTop').addClass('show');
        } else {
            $('#scrollToTop').removeClass('show');
        }
    });

    // Scroll to top functionality
    $('#scrollToTop').click(function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 300); // Adjust the speed as needed
    });
});


$(document).ready(function () {
    $('.dropdown-toggle').click(function (e) {
        e.preventDefault();
        $(this).next('.dropdown-menu').toggle();
    });
});

