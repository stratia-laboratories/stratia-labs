// STRAT.IA Technologies - Main JavaScript

// Copy email to clipboard functionality
document.addEventListener('DOMContentLoaded', function() {
    const emailLink = document.getElementById('email-link');
    const copyTooltip = document.getElementById('copy-tooltip');

    if (emailLink && copyTooltip) {
        emailLink.addEventListener('click', function(e) {
            // Don't prevent default for mailto: link, just copy on click
            const emailText = this.textContent.trim();

            // Use the Clipboard API if available
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(emailText).then(function() {
                    showCopyTooltip();
                }).catch(function(err) {
                    console.error('Failed to copy: ', err);
                    fallbackCopyTextToClipboard(emailText);
                });
            } else {
                // Fallback for older browsers or non-HTTPS
                fallbackCopyTextToClipboard(emailText);
            }
        });
    }

    function showCopyTooltip() {
        copyTooltip.classList.add('show');
        setTimeout(function() {
            copyTooltip.classList.remove('show');
        }, 2000); // Hide after 2 seconds
    }

    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed'; // Avoid scrolling to bottom
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            showCopyTooltip();
        } catch (err) {
            console.error('Fallback copy failed: ', err);
        }

        document.body.removeChild(textArea);
    }

    // Intersection Observer for fade-in animations (if needed in future)
    // const observerOptions = {
    //     threshold: 0.1,
    //     rootMargin: '0px 0px -50px 0px'
    // };

    // const observer = new IntersectionObserver(function(entries) {
    //     entries.forEach(entry => {
    //         if (entry.isIntersecting) {
    //             entry.target.classList.add('fade-in');
    //         }
    //     });
    // }, observerOptions);

    // // Observe sections for animations
    // document.querySelectorAll('.section').forEach(section => {
    //     observer.observe(section);
    // });
});

// Security: Prevent common XSS attacks (additional layer)
document.addEventListener('DOMContentLoaded', function() {
    // Disable context menu on production (optional, for demo purposes commented out)
    // document.addEventListener('contextmenu', function(e) {
    //     e.preventDefault();
    // });

    // Prevent drag and drop of external content
    document.addEventListener('dragover', function(e) {
        e.preventDefault();
    });

    document.addEventListener('drop', function(e) {
        e.preventDefault();
    });
});