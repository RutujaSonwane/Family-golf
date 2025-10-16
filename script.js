var crsr = document.querySelector("#cursor");
var blur0 = document.querySelector("#cursor-blur");
document.addEventListener("mousemove",function(dets){
    crsr.style.left = dets.x +30+"px"
    crsr.style.top = dets.y+"px"
    blur0.style.left = dets.x - 200 +"px"
    blur0.style.top = dets.y - 200 + "px"
})

var h4all = document.querySelectorAll("#nav h4")
h4all.forEach(function(elem){
    elem.addEventListener("mouseenter", function(){
        crsr.style.scale = 3
        crsr.style.border = "1px solid #fff"
        crsr.style.backgroundColor = "transparent"
    })
    elem.addEventListener("mouseleave", function(){
        crsr.style.scale = 1
        crsr.style.border = "0px solid #95c11e"
        crsr.style.backgroundColor = "#95c11e"
    })
})



gsap.to("#nav",{
    backgroundColor:"#000",
    height:"110px",
    duration:0.5,
    scrollTrigger:{
        trigger:"#nav",
        sscroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }
})

gsap.to("#main",{
    backgroundColor : "#000",
    scrollTrigger: {
        trigger:"#main",
        scroller:"body",
        // markers:true,
        start: "top -30%",
        end: "top -80%",
        scrub:2,
    },
});


gsap.from("#about-us img, #about-us-in",{
    y:90,
    opacity:0,
    duration:1,
    stagger:0.4,
    scrollTrigger: {
        trigger:"#about-us",
        scroller:"body",
        // marker:true,
        start:"top 60%",
        end:"top 55%",
        scrub:3
    }
})
gsap.from(".card",{
    scale:0.8,
    // y:90,
    opacity:0,
    duration:1,
    // stagger:0.4,
    scrollTrigger: {
        trigger:".card",
        scroller:"body",
        // marker:true,
        start:"top 70%",
        end:"top 65%",
        scrub:1
    }
})

gsap.from("#colon1",{
    y:-70,
    x:-70,
    scrollTrigger: {
        trigger: "#colon1",
        scroller:"body",
        // marker:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#colon2",{
    y:70,
    x:70,
    scrollTrigger: {
        trigger: "#colon1",
        scroller:"body",
        // marker:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#page3 p",{
    // x:50,
    y:-100,
    scrollTrigger:{
        trigger:"#page3 p",
        scroller:"body",
        start:"top 50%",
        end: "top 50%",
        scrub:2
    }
})
gsap.from("#page4 h1",{
    y:50,
    scrollTrigger: {
        trigger: "#page4 h1",
        scroller:"body",
        // marker:true,
        start:"top 75%",
        end:"top 70%",
        scrub:4
    }
})