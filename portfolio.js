// Portfolio Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterPills = document.querySelectorAll('.filter-pill');
    const caseStudyCards = document.querySelectorAll('.case-study-card');

    // Filter functionality
    filterPills.forEach(pill => {
        pill.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active pill
            filterPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            
            // Filter cards
            caseStudyCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.remove('hidden');
                        card.classList.add('visible');
                    }, 50);
                } else {
                    card.classList.remove('visible');
                    card.classList.add('hidden');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Animate stats on scroll
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                const finalNumber = statNumber.textContent;
                animateNumber(statNumber, finalNumber);
            }
        });
    }, observerOptions);

    // Observe all impact stats
    document.querySelectorAll('.impact-stat').forEach(stat => {
        statsObserver.observe(stat);
    });

    // Number animation function
    function animateNumber(element, finalNumber) {
        const isPercentage = finalNumber.includes('%');
        const isPlus = finalNumber.includes('+');
        const numericValue = parseInt(finalNumber.replace(/[^0-9]/g, ''));
        
        let currentNumber = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= numericValue) {
                currentNumber = numericValue;
                clearInterval(timer);
            }
            
            let displayNumber = Math.floor(currentNumber);
            if (isPercentage) displayNumber += '%';
            if (isPlus) displayNumber += '+';
            
            element.textContent = displayNumber;
        }, 30);
    }
});