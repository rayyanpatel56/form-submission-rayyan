const progress = document.getElementById('progress');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const circles = document.querySelectorAll('.circle');
const formSteps = document.querySelectorAll('.form-step');

let currentStep = 1;

next.addEventListener('click', () => {
  currentStep++;
  if (currentStep > circles.length) currentStep = circles.length;
  updateForm();
});

prev.addEventListener('click', () => {
  currentStep--;
  if (currentStep < 1) currentStep = 1;
  updateForm();
});

function updateForm() {
  circles.forEach((circle, idx) => {
    if (idx < currentStep) {
      circle.classList.add('active');
    } else {
      circle.classList.remove('active');
    }
  });

  const activeCircles = document.querySelectorAll('.circle.active');
  progress.style.width = ((activeCircles.length - 1) / (circles.length - 1)) * 100 + '%';

  formSteps.forEach((step, index) => {
    step.classList.remove('active');
    if (index === currentStep - 1) step.classList.add('active');
  });

  prev.disabled = currentStep === 1;
  next.innerText = currentStep === circles.length ? 'Submit' : 'Next';

  if (currentStep === circles.length) {
    next.onclick = () => alert('Form Submitted Successfully!');
  } else {
    next.onclick = () => {
      currentStep++;
      if (currentStep > circles.length) currentStep = circles.length;
      updateForm();
    };
  }
}
