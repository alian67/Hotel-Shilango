/* menu.js Hamburger menu toggle for mobile navigation */

document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('hamburger-btn');
    var navList = document.querySelector('#nav-list');

    if (btn && navList) {
        btn.addEventListener('click', function () {
            var isOpen = navList.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

            /*Animate hamburger to X*/
            var spans = btn.querySelectorAll('span');
            if (isOpen) {
                spans[0].style.transform = 'translateY(8px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });

        // Close menu when a link is clicked (for better mobile UX)
        navList.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navList.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
                var spans = btn.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            });
        });
    }
});