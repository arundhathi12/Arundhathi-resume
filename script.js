// Wait for the entire document (including the HTML structure) to be fully loaded.
// This is the standard way to ensure all elements are available before trying to manipulate them.
$(document).ready(function() {
    
    // 1. Interactive Project Details (jQuery)
    // Select all buttons with the class 'toggle-details'
    $('.toggle-details').on('click', function() {
        
        // 'this' refers to the button that was clicked.
        // .closest('.project-entry') finds the nearest parent with this class (the project container).
        // .find('.project-details') looks inside that container for the details div.
        var $details = $(this).closest('.project-entry').find('.project-details');
        
        // SlideToggle animates the hiding/showing of the element.
        $details.slideToggle(400, function() {
            
            // This is a callback function that runs after the animation is complete.
            // Update the button text based on the new visibility state.
            if ($details.is(':visible')) {
                $(this).closest('.project-entry').find('.toggle-details').text('Hide Details');
            } else {
                $(this).closest('.project-entry').find('.toggle-details').text('Show Details');
            }
        });
        
    });


    // 2. Simple CSS Class Toggle (Vanilla JavaScript - Example)
    // This is a basic vanilla JS example for comparison, just changing a class.
    document.getElementById('summary').addEventListener('mouseover', function() {
        this.style.backgroundColor = '#ecf0f1'; // Lighten background on hover
    });

    document.getElementById('summary').addEventListener('mouseout', function() {
        this.style.backgroundColor = 'white'; // Reset background
    });
});