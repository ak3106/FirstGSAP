function homeanimation() {
    var tl = gsap.timeline();

    var nav = document.querySelector("nav");

    tl.from("nav h2 , nav h4 , nav button", {
        y: -30,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        stagger: 0.15,
    })
    tl.from(" .home1 h1 , .home1 p ", {
        x: 350,
        opacity: 0,
        duration: 0.6,
        // delay:0.8,
        stagger: 0.2,
    })
    tl.from(".home1 button", {
        duration: 0.4,
        opacity: 0,
    })
    tl.from(".home2 img", {
        opacity: 0,
        duration: 0.5,
        x: 250,
    }, "-=0.3")

    tl.from(".bottom1 img", {
        opacity: 0,
        y: 30,
        duration: 0.3,
        stagger: 0.19,
    })
    tl.from(".services h3", {
        opacity: 0,
        duration: 0.4,
        x: -100,
    })
}

homeanimation();

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".sec2",
        // markers:true,
        scroller: "body",
        start: "top 50%",
        end: "top 0",
        scrub: 1,
    }
});

tl2.from(".services", {
    y: 30,
    opacity: 0,
    duration: 0.5,
})
tl2.from(".learnmore1.left", {
    x: -300,
    opacity: 0,
    duration: 1,

}, "ak")
tl2.from(".learnmore2.right", {
    x: 300,
    opacity: 0,
    duration: 1,

}, "ak")
tl2.from(".learnmore2.left", {
    x: -300,
    opacity: 0,
    duration: 1,

}, "akk")
tl2.from(".learnmore1.right", {
    x: 300,
    opacity: 0,
    duration: 1,

}, "akk")