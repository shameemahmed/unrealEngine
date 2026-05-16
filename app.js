// =====================================
// PLAYER STATE
// =====================================

const player = {
  gender: null
}

// =====================================
// ELEMENTS
// =====================================

const buttons = document.querySelectorAll('.option-btn')
const continueBtn = document.getElementById('continue-btn')

const hoverSound = document.getElementById('hover-sound')
const selectSound = document.getElementById('select-sound')

// =====================================
// INTRO ANIMATION
// =====================================

gsap.from('.system-text', {
  opacity: 0,
  y: 30,
  duration: 1
})

gsap.from('.title', {
  opacity: 0,
  y: 80,
  duration: 1.4,
  ease: 'power4.out'
})

gsap.from('.subtitle', {
  opacity: 0,
  y: 20,
  delay: 0.3,
  duration: 1
})