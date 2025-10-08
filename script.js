// Wait for the document to be fully loaded before running the script
$(document).ready(function() {

    // Function to calculate and display the GST details
    function calculateGST() {
        // .val() - Get the current value of the amount input
        // Use parseFloat to convert the string value to a number
        // If the input is empty, default to 0
        let amount = parseFloat($('#amount').val()) || 0;
        
        // .val() - Get the selected value from the dropdown
        let gstRate = parseFloat($('#gst-rate').val()) || 0;

        // Calculations
        let gstAmount = amount * (gstRate / 100);
        let totalAmount = amount + gstAmount;

        // .text() - Set the text content of the result spans
        // .toFixed(2) ensures the result is always formatted to two decimal places
        $('#actual-amount').text(amount.toFixed(2));
        $('#gst-amount').text(gstAmount.toFixed(2));
        $('#total-amount').text(totalAmount.toFixed(2));
    }

    // --- JQUERY ACTIONS ---

    // 1. .on('input change', ...) - Event handler
    // This action triggers the calculateGST function whenever the user
    // types in the number box ('input') or selects a new value ('change') from the dropdown.
    $('#amount, #gst-rate').on('input change', calculateGST);

    // 2. .on('click', ...) - Event handler
    // This action runs when the 'Reset' button is clicked.
    $('#reset-btn').on('click', function() {
        // .val('') - Set the value of the amount input to empty
        $('#amount').val('20000');
        
        // .val('3') - Set the dropdown back to its default value (3%)
        $('#gst-rate').val('3');
        
        // Re-run the calculation to update the display
        calculateGST();
    });

    // Initial calculation on page load
    calculateGST();
});