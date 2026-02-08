const testimonials = [
  {
    name: "James Wilson",
    text: "Great espresso blend! Smooth and bold flavor, fast shipping too!",
    img: "https://i.pravatar.cc/150?img=3"
  },
  {
    name: "Sarah Johnson",
    text: "Amazing coffee quality. Fresh taste and beautiful packaging.",
    img: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Michael Brown",
    text: "Best coffee I’ve tried in a long time. Highly recommended!",
    img: "https://i.pravatar.cc/150?img=8"
  }
];

let index = 0;

function showTestimonial() {
  document.getElementById("name").textContent = testimonials[index].name;
  document.getElementById("text").textContent = testimonials[index].text;
  document.getElementById("avatar").src = testimonials[index].img;
}

function nextTestimonial() {
  index = (index + 1) % testimonials.length;
  showTestimonial();
}

function prevTestimonial() {
  index = (index - 1 + testimonials.length) % testimonials.length;
  showTestimonial();
}