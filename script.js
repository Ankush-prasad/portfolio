const menuBtn = document.querySelector('.menu');
const aboutSection = document.getElementById('about');
const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");

window.addEventListener("mousemove",(e)=>{

    gsap.to(cursor,{
        x:e.clientX,
        y:e.clientY,
        duration:0.1
    });

    gsap.to(blur,{
        x:e.clientX,
        y:e.clientY,
        duration:0.5
    });

});
document.querySelectorAll("a,button,h1").forEach((elem)=>{

    elem.addEventListener("mouseenter",()=>{

        gsap.to(cursor,{
            scale:4,
            background:"#ffffff58",
            border:0.5,
            duration:0.3
        });

    });

    elem.addEventListener("mouseleave",()=>{

        gsap.to(cursor,{
            scale:1,
            background:"#6EFF8C",
            duration:0.3
        });

    });

});
const projects = document.querySelectorAll(".project");

projects.forEach(project=>{

    project.addEventListener("mouseenter",()=>{

        gsap.to(".cursor",{
            scale:1
        });

        gsap.to(".cursor span",{
            opacity:1
        });

    });

    project.addEventListener("mouseleave",()=>{

        gsap.to(".cursor",{
            scale:0
        });

        gsap.to(".cursor span",{
            opacity:0
        });

    });

});





















if (menuBtn && aboutSection) {
    menuBtn.addEventListener('click', () => {
        aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

document.querySelectorAll(".social a").forEach(link=>{

    link.addEventListener("mouseenter",()=>{

        gsap.to(link,{
            y:-8,
            color:"#6EFF8C",
            duration:0.3
        });

    });

    link.addEventListener("mouseleave",()=>{

        gsap.to(link,{
            y:0,
            color:"#fff",
            duration:0.3
        });

    });

});


// Initial states
gsap.set(".logo", {
    y: -60,
    opacity: 0
});

gsap.set(".menu", {
    y: -60,
    opacity: 0
});

gsap.set(".subtitle", {
    y: 80,
    opacity: 0
});

gsap.set(".title", {
    y: 120,
    opacity: 0
});

gsap.set(".contact p", {
    y: 40,
    opacity: 0
});

gsap.set(".about", {
    x: 80,
    opacity: 0
});

gsap.set(".social a", {
    y: 30,
    opacity: 0
});

// Timeline
const tl = gsap.timeline({
    defaults:{
        ease:"power4.out"
    }
});

tl.to(".logo",{
    y:0,
    opacity:1,
    duration:1
})

.to(".menu",{
    y:0,
    opacity:1,
    duration:1
},"<0.2")

.to(".subtitle",{
    y:0,
    opacity:1,
    duration:1
},"-=0.5")

.to(".title",{
    y:0,
    opacity:1,
    duration:1.2
},"-=0.7")

.to(".contact p",{
    y:0,
    opacity:1,
    duration:0.8,
    stagger:0.2
},"-=0.5")

.to(".about",{
    x:0,
    opacity:1,
    duration:1
},"-=0.6")

.to(".social a",{
    y:0,
    opacity:1,
    duration:0.6,
    stagger:0.15
},"-=0.5");









gsap.registerPlugin(ScrollTrigger);

const thirdSection = document.querySelector('.third-section');
const thirdHeading = document.querySelector('.third-section h1');

if (thirdSection && thirdHeading) {
    gsap.fromTo(
        thirdHeading,
        {
            x: 80,
            opacity: 0
        },
        {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: thirdSection,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        }
    );
}

// Left Side
gsap.from(".about-left",{

    x:-200,
    opacity:0,

    duration:1.5,
    ease:"power4.out",

    scrollTrigger:{
        trigger:".about",
        start:"top 75%",
        end:"top 20%",
        scrub:1,
        markers:false
    }

});

// Right Side
gsap.from(".about-right",{

    x:200,
    opacity:0,

    duration:1.5,
    ease:"power4.out",

    scrollTrigger:{
        trigger:".about",
        start:"top 75%",
        end:"top 20%",
        scrub:1,
        markers:false
    }

});

// Heading
gsap.from(".about h2",{

    y:120,
    opacity:0,

    duration:1.3,

    scrollTrigger:{
        trigger:".about",
        start:"top 70%",
        end:"top 30%",
        scrub:1
    }

});
gsap.registerPlugin(ScrollTrigger);

const heading = document.querySelector(".third-section h1");

gsap.to(heading,{

    x: () => -(heading.scrollWidth - window.innerWidth),

    ease:"none",

    scrollTrigger:{
        trigger:".third-section",

        start:"top top",

        end: () => "+=" + heading.scrollWidth,

        pin:true,

        scrub:1,

        invalidateOnRefresh:true,

        anticipatePin:1,

        // markers:true
    }

});










gsap.registerPlugin(ScrollTrigger);

const cards = gsap.utils.toArray(".card");

cards.forEach((card, index) => {

    if(index === cards.length - 1) return;

    gsap.to(card,{
        scale:0.92,
        y:-60,

        scrollTrigger:{
            trigger:cards[index + 1],
            start:"top 80%",
            end:"top 20%",
            scrub:1
        }
    });

});




window.addEventListener("wheel",function(dets){
    if(dets.deltaY>0){
        gsap.to(".marque",{
    transform:'translateX(-200%)',
    duration:5,
    repeat:-1,
    ease:"none"
})

       gsap.to(".marque img",{
        rotate:180
    })
    
    }else{
        gsap.to(".marque",{
    transform:'translateX(100%)',
    duration:5,
    repeat:-1,
    ease:"none"
})
        gsap.to(".marque img",{
        rotate:0
    })
    
    }
})














gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".project").forEach((project)=>{

    gsap.from(project,{

        opacity:0,
        y:150,
        duration:1.2,

        scrollTrigger:{
            trigger:project,
            start:"top 80%",
            end:"top 30%",
            toggleActions:"play none none reverse"
        }

    });

});


gsap.utils.toArray(".project-img img").forEach((img)=>{

    gsap.from(img,{

        scale:1.4,

        scrollTrigger:{
            trigger:img,
            start:"top 80%",
            scrub:true
        }

    });

});

document.querySelectorAll(".project").forEach((card)=>{

    card.addEventListener("mousemove",(e)=>{

        const img=card.querySelector("img");

        let x=(e.clientX-card.offsetLeft-card.offsetWidth/2)/25;
        let y=(e.clientY-card.offsetTop-card.offsetHeight/2)/25;

        gsap.to(img,{
            x:x,
            y:y,
            duration:.4
        });

    });

    card.addEventListener("mouseleave",()=>{

        gsap.to(card.querySelector("img"),{

            x:0,
            y:0,
            duration:.5

        });

    });

});







gsap.from(".footer-top h1",{

    y:120,
    opacity:0,
    stagger:.2,

    scrollTrigger:{
        trigger:".footer",
        start:"top 70%"
    }

});

gsap.from(".footer-top p",{

    opacity:0,
    y:60,

    scrollTrigger:{
        trigger:".footer",
        start:"top 65%"
    }

});

gsap.from(".contact-btn",{

    scale:0,

    scrollTrigger:{
        trigger:".footer",
        start:"top 60%"
    }

});

gsap.from(".footer-middle div",{

    y:80,
    opacity:0,
    stagger:.25,

    scrollTrigger:{
        trigger:".footer-middle",
        start:"top 80%"
    }

});