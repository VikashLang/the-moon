

document.addEventListener('DOMContentLoaded',() =>{
    gsap.registerPlugin(ScrollTrigger,SplitText);
    const childSplit = new SplitText('.text-body',{
      type :'lines',
      linesClass :'split-child'
    })
    const parentSplit = new SplitText('.text-body',{
      linesClass:'split-parent'
    })
    gsap.from(childSplit.lines,{
      duration:1.5,
      yPercent:100,
      ease:'power4',
      stagger:0.1,
      scrollTrigger:{
      trigger:'.text-body',
      start:'top center',
      end:'bottom 100px',
      // markers: true,
      scrub:1

    

  // gsap.to('.text-body',{
  //   scrollTrigger:{
  //     trigger:'.text-body',
  //     start:'top center',
  //     end:'bottom 100px',
  //     markers: true,
  //     scrub:1
    }
  })
  gsap.to('.moon',{
    rotate:180,
    x:-120,
    y:120,
    ease:'none',
    scrollTrigger:{
      trigger:'.text-body',
      start:'top center',
      end:'bottom 100px',
      scrub:1,
      // markers: true},
      // x:400,
      // rotation:360,
      // ease:'none',
      // duration:3
}})
  })
