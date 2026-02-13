// Scroll Animation
const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
},{ threshold:0.2 });

cards.forEach(card => {
    observer.observe(card);
});

// Counter Animation
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = target / 100;

            const updateCounter = () => {
                if(count < target){
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
            counterObserver.unobserve(counter);
        }
    });
},{threshold:0.5});

counters.forEach(counter => counterObserver.observe(counter));


// Loader Hide
window.addEventListener('load',()=>{
    document.getElementById('loader').style.display='none';
});

// Dark Light Toggle
const toggle=document.getElementById('themeToggle');
toggle.addEventListener('click',()=>{
    document.body.classList.toggle('light');
    toggle.textContent=document.body.classList.contains('light')?'🌙':'☀️';
});

// Pricing Toggle
const monthlyBtn=document.getElementById('monthlyBtn');
const yearlyBtn=document.getElementById('yearlyBtn');
const prices=document.querySelectorAll('.price');

monthlyBtn.onclick=()=>{
    prices.forEach(p=>p.textContent='$'+p.dataset.month);
};

yearlyBtn.onclick=()=>{
    prices.forEach(p=>p.textContent='$'+p.dataset.year);
};

// Custom Cursor
const cursor=document.querySelector('.cursor');
const follower=document.querySelector('.cursor-follower');

document.addEventListener('mousemove',e=>{
    cursor.style.top=e.clientY+'px';
    cursor.style.left=e.clientX+'px';

    follower.style.top=e.clientY+'px';
    follower.style.left=e.clientX+'px';
});
