const step = document.querySelectorAll('.step');

const btn = document.querySelector('#button');
const next = document.querySelector('#next');
const back = document.querySelector('#back');
const title = document.getElementById('title')
let count = 0;

function update(){
  step.forEach((item, index )=> {
    const number = item.querySelector(' span');
    item.classList.toggle('active', index <= count)
    number.classList.toggle('numactive', index <= count)

 
item.addEventListener('mouseenter', () =>{
      item.classList.add('hover')
    })
    item.addEventListener('mouseleave', () =>{
      item.classList.remove('hover')
    });
 
});
   

  if (count === 0) {
    title.textContent = "Choose title content";
    button.innerHTML = `<button id="next">Submit title </button>`;
  }
  if (count === 1) {
    title.textContent = "Choose description content";
    button.innerHTML = `
    <button id="back">Back</button>
    <button id="next">Submit description</button>`;
  }
  if (count === 2) {
    title.textContent = "Are you happy now?";
    button.innerHTML = `
    <button id="back">No, go back</button>
    <button id="next">Yes, go ahead</button>`;
  }
  if (count === 3) {
    title.textContent = "Ok, we're done. Thanks for sending us your data!";
    button.innerHTML = '';
}
}
function goToStep(step) {

  if (step < 0 || step > 3) return;

  if (step > count + 1) return;

  count = step;
  update();
}


btn.addEventListener("click", (e) => {
  if (e.target.id === "next") {
    goToStep(count + 1);
  }

  if (e.target.id === "back") {
    goToStep(count - 1);
  }
});


step.forEach((step, index) => {
  step.addEventListener("click", () => {
    goToStep(index);
  });
});

   update();