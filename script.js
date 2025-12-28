let infoarr = [{
    id: 1,
    image: 'https://images.unsplash.com/photo-1542359649-31e03cd4d909?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    heading: 'first story',
    story: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure porro inventore doloribussimilique mollitia amet itaque quod quasi rem eum perspiciatis distinctio delectus doloresconsectetur, dolorum harum quia dignissimos eligendi nam veniam vitae exercitationem!Doloremque, numquam similique consequuntur cumque itaque quis minus nemo? Consequatur officiaprovident fugiat eum ',

},
{
    id: 2,
    image: 'https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?q=80&w=1199&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    heading: 'story 2',
    story: 'story 2 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure porro inventore doloribussimilique mollitia amet itaque quod quasi rem eum perspiciatis distinctio delectus doloresconsectetur, dolorum harum quia dignissimos eligendi nam veniam vitae exercitationem!Doloremque, numquam similique consequuntur cumque itaque quis minus nemo? Consequatur officiaprovident fugiat eum ',

},
{
    id: 3,
    image: 'https://plus.unsplash.com/premium_photo-1686836993098-46f9ddbcaf86?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    heading: 'third story 3',
    story: 'story 3 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure porro inventore doloribussimilique mollitia amet itaque quod quasi rem eum perspiciatis distinctio delectus doloresconsectetur, dolorum harum quia dignissimos eligendi nam veniam vitae exercitationem!Doloremque, numquam similique consequuntur cumque itaque quis minus nemo? Consequatur officiaprovident fugiat eum ',

}]

let imgbox = document.querySelector('.image')
let img = document.querySelector('.img1')
let img2 = document.querySelector('.img2')
let story = document.querySelector('.story1')
let story2 = document.querySelector('.story2')
let prev = document.querySelector('.prev')
let next = document.querySelector('.next')

let heading = document.querySelector('.heading1')
let heading2 = document.querySelector('.heading2')
let index = 0;

img.src = infoarr[index].image;
story.textContent = infoarr[index].story;
heading.textContent = infoarr[index].heading;


next.addEventListener('mousedown', () => {
    index++;
    if (index === infoarr.length) {
        index = 0
    }

    gsap.to(img, {
        x: 600,
        opacity: 0,
        duration: 0.4,


    })
    gsap.to(img, {
        x: 0,

        duration: 0,
        delay: 0.4,
        onComplete: () => {
            img.src = infoarr[index].image;
            img.style.opacity = 1;
        }

    })
    img2.src = infoarr[index].image;








    gsap.to(story,{
        y:-20,
        opacity:0,
        duration:0.3,
        delay:0.2,
        onComplete:()=>{
            story.textContent=infoarr[index].story;
        ;
        }
    
    })
    
    
    gsap.to(story,{
        y:20,
        opacity:0,
        duration:0,
        delay:0.5,
    })
    gsap.to(story,{
        y:0,
        opacity:1,
        duration:0.3,
        delay:0.5,
    })





    gsap.to(heading,{
        y:40,
        opacity:0,
        duration:0.2,
        delay:0.3,
        onComplete:()=>{
            heading.textContent=infoarr[index].heading;
        
        }
    
    })
    
    gsap.to(heading,{
        y:-40,
        opacity:0,
        duration:0,
        delay:0.5,
    })
    gsap.to(heading,{
        y:0,
        opacity:1,
        duration:0.2,
        delay:0.5,
    })


})












prev.addEventListener('mousedown',()=>{

    let ind2 = index;
index--;
if(index===-1){
    index=infoarr.length-1;
}


img2.src=infoarr[ind2].image;
img.style.opacity=0;




gsap.to(img,{
    x:-600,
    opacity:0,
    duration:0,
    onComplete:()=>{
        img.src=infoarr[index].image;
        // img.style.opacity = 1;
    }

})

gsap.to(img,{
    x:0,
    opacity:1,
    duration:0.3,
})







gsap.to(story,{
    y:20,
    opacity:0,
    duration:0.3,
    delay:0.2,
    onComplete:()=>{
        story.textContent=infoarr[index].story;
    ;
    }

})


gsap.to(story,{
    y:-20,
    opacity:0,
    duration:0,
    delay:0.5,
})
gsap.to(story,{
    y:0,
    opacity:1,
    duration:0.3,
    delay:0.5,
})
// story2.textContent = infoarr[index].story;









gsap.to(heading,{
    y:-40,
    opacity:0,
    duration:0.2,
    delay:0.3,
    onComplete:()=>{
        heading.textContent=infoarr[index].heading;
    
    }

})

gsap.to(heading,{
    y:40,
    opacity:0,
    duration:0,
    delay:0.5,
})
gsap.to(heading,{
    y:0,
    opacity:1,
    duration:0.2,
    delay:0.5,
})
// heading2.textContent = infoarr[index].heading;




})
