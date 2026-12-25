
$(document).ready(function() {

    // Highlight the current navigation page
    let currentPage = window.location.pathname.split("/").pop();

    $("nav a").each(function() {
        if ($(this).attr("href") === currentPage) {
            $(this).css("color", "#60a5fa");
        }
    });

    // Button hover effect
    $(".btn").hover(
        function() {
            $(this).css("transform", "scale(1.05)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

});
