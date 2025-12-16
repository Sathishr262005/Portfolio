  // smooth scroll
  document.querySelectorAll('nav a').forEach(link=>{
    link.addEventListener('click',e=>{
      e.preventDefault();
      document.querySelector(link.getAttribute('href'))
        .scrollIntoView({behavior:'smooth'});
    });
  });

  // scroll reveal
  const sections=document.querySelectorAll('section');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('show');}
    });
  },{threshold:0.15});
  sections.forEach(sec=>observer.observe(sec));

  // typing effect

  const text = "Full Stack Developer";
  const typing = document.querySelector(".typing");

  let index = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!isDeleting) {
      typing.textContent = text.substring(0, index + 1);
      index++;

      if (index === text.length) {
        setTimeout(() => isDeleting = true, 1200); // pause after typing
      }
    } else {
      typing.textContent = text.substring(0, index - 1);
      index--;

      if (index === 0) {
        isDeleting = false;
      }
    }

    const speed = isDeleting ? 80 : 120;
    setTimeout(typeEffect, speed);
  }

  typeEffect();