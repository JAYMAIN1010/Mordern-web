const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

var timeout;

var xscale = 1;
var yscale = 1;

xprev = 0;
yprev = 0;

function circleflat() {



    window.addEventListener("mousemove", function (dets) {

        clearTimeout(timeout)

        xdiff = dets.clientX - xprev
        ydiff = dets.clientY - yprev

        xscale = gsap.utils.clamp(.8, 1.2, xdiff)
        yscale = gsap.utils.clamp(.8, 1.2, ydiff)

        xprev = dets.clientX
        yprev = dets.clientY


        circlemousefollower(xscale, yscale)

        timeout = setTimeout(function () {
            document.querySelector("#minicircle").style.transform =
                `translate(${dets.clientX}px ,${dets.clientY}px) scale(1,1)`
        }, 100)

    });
}

function firstPageAnime() {
    var tl = gsap.timeline();

    tl.from("#nav", {

        y: -10,
        opacity: 0,
        duration: 0.9,
        ease: Expo.easInOut
    })


        .to(".boundingelem", {

            y: 0,
            duration: 0.9,
            ease: Expo.easInOut,
            delay: -1,
            stagger: .1
        })

        .from("#homefooter", {

            y: -10,
            opacity: 0,
            duration: 1.5,
            delay: -1,
            ease: Expo.easInOut
        })

}

function circlemousefollower() {

    window.addEventListener("mousemove", function (dets) {
        document.querySelector("#minicircle").style.transform =
            `translate(${dets.clientX}px ,${dets.clientY}px) scale(${xscale},${yscale})`;

    })
}
circlemousefollower();
firstPageAnime()
circleflat();

document.querySelectorAll(".elem").forEach(function(elem) {
    const img = elem.querySelector("img");
    const h1 = elem.querySelector("h1");
    const h5 = elem.querySelector("h5");

    elem.addEventListener("mousemove", function(dets) {
        const rect = elem.getBoundingClientRect();
        const offsetX = dets.clientX - rect.left;
        const offsetY = dets.clientY - rect.top;

        // Image float
        gsap.to(img, {
            opacity: 1,
            top: offsetY,
            left: offsetX,
            duration: 0.3
        });

        // Text fade and move slightly backward
        gsap.to([h1, h5], {
            opacity: 0.3,
            x: -20,       // moves left slightly
            y: -5,        // moves up slightly
            duration: 0.3
        });
    });

    elem.addEventListener("mouseleave", function() {
        // Hide image
        gsap.to(img, {
            opacity: 0,
            duration: 0.5
        });

        // Restore text
        gsap.to([h1, h5], {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.5
        });
    });
});
