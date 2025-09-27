// Advanced animations and effects
document.addEventListener("DOMContentLoaded", () => {
  initAdvancedAnimations()
  initParticleEffects()
  initTypingEffect()
  initScrollProgress()
})

// Advanced scroll animations
function initAdvancedAnimations() {
  // Stagger animation for cards
  const cardGroups = document.querySelectorAll(".categories-grid, .employers-grid, .testimonials-grid")

  cardGroups.forEach((group) => {
    const cards = group.children
    Array.from(cards).forEach((card, index) => {
      card.style.setProperty("--index", index)
      card.classList.add("animate-on-scroll")
    })
  })

  // Advanced intersection observer
  const advancedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated")

          // Add stagger delay for grouped elements
          if (entry.target.parentElement.classList.contains("stagger-children")) {
            const index = Array.from(entry.target.parentElement.children).indexOf(entry.target)
            entry.target.style.animationDelay = `${index * 0.1}s`
          }
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    },
  )

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    advancedObserver.observe(el)
  })
}

// Particle effects for hero section
function initParticleEffects() {
  const hero = document.querySelector(".hero")
  if (!hero) return

  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")
  canvas.style.position = "absolute"
  canvas.style.top = "0"
  canvas.style.left = "0"
  canvas.style.width = "100%"
  canvas.style.height = "100%"
  canvas.style.pointerEvents = "none"
  canvas.style.zIndex = "1"

  hero.appendChild(canvas)

  let particles = []
  let animationId

  function resizeCanvas() {
    canvas.width = hero.offsetWidth
    canvas.height = hero.offsetHeight
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.2,
    }
  }

  function initParticles() {
    particles = []
    for (let i = 0; i < 50; i++) {
      particles.push(createParticle())
    }
  }

  function updateParticles() {
    particles.forEach((particle) => {
      particle.x += particle.speedX
      particle.y += particle.speedY

      // Wrap around edges
      if (particle.x < 0) particle.x = canvas.width
      if (particle.x > canvas.width) particle.x = 0
      if (particle.y < 0) particle.y = canvas.height
      if (particle.y > canvas.height) particle.y = 0
    })
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach((particle) => {
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(14, 165, 233, ${particle.opacity})`
      ctx.fill()
    })

    // Draw connections
    particles.forEach((particle, i) => {
      particles.slice(i + 1).forEach((otherParticle) => {
        const distance = Math.sqrt(
          Math.pow(particle.x - otherParticle.x, 2) + Math.pow(particle.y - otherParticle.y, 2),
        )

        if (distance < 100) {
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(otherParticle.x, otherParticle.y)
          ctx.strokeStyle = `rgba(14, 165, 233, ${0.1 * (1 - distance / 100)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })
    })
  }

  function animate() {
    updateParticles()
    drawParticles()
    animationId = requestAnimationFrame(animate)
  }

  // Initialize
  resizeCanvas()
  initParticles()
  animate()

  // Handle resize
  window.addEventListener(
    "resize",
    debounce(() => {
      resizeCanvas()
      initParticles()
    }, 250),
  )

  // Pause animation when not visible
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate()
      } else {
        cancelAnimationFrame(animationId)
      }
    })
  })

  heroObserver.observe(hero)
}

// Typing effect for hero text
function initTypingEffect() {
  const typingElements = document.querySelectorAll("[data-typing]")

  typingElements.forEach((element) => {
    const text = element.getAttribute("data-typing") || element.textContent
    const speed = Number.parseInt(element.getAttribute("data-typing-speed")) || 50

    element.textContent = ""
    element.style.borderRight = "2px solid var(--primary-color)"

    let i = 0
    function typeWriter() {
      if (i < text.length) {
        element.textContent += text.charAt(i)
        i++
        setTimeout(typeWriter, speed)
      } else {
        // Blinking cursor effect
        setInterval(() => {
          element.style.borderRight = element.style.borderRight === "none" ? "2px solid var(--primary-color)" : "none"
        }, 500)
      }
    }

    // Start typing when element is visible
    const typingObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !element.classList.contains("typed")) {
          element.classList.add("typed")
          setTimeout(typeWriter, 500)
        }
      })
    })

    typingObserver.observe(element)
  })
}

// Scroll progress indicator
function initScrollProgress() {
  const progressBar = document.createElement("div")
  progressBar.className = "scroll-progress"
  progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--gradient);
        z-index: 9999;
        transition: width 0.1s ease;
    `

  document.body.appendChild(progressBar)

  window.addEventListener(
    "scroll",
    throttle(() => {
      const scrollTop = window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100

      progressBar.style.width = scrollPercent + "%"
    }, 10),
  )
}

// Smooth reveal animations
function initSmoothReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]")

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target
          const revealType = element.getAttribute("data-reveal")
          const delay = Number.parseInt(element.getAttribute("data-reveal-delay")) || 0

          setTimeout(() => {
            element.classList.add("revealed")

            switch (revealType) {
              case "fade":
                element.style.opacity = "1"
                element.style.transform = "translateY(0)"
                break
              case "slide-left":
                element.style.opacity = "1"
                element.style.transform = "translateX(0)"
                break
              case "slide-right":
                element.style.opacity = "1"
                element.style.transform = "translateX(0)"
                break
              case "scale":
                element.style.opacity = "1"
                element.style.transform = "scale(1)"
                break
            }
          }, delay)
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  revealElements.forEach((element) => {
    const revealType = element.getAttribute("data-reveal")
    element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)"
    element.style.opacity = "0"

    switch (revealType) {
      case "fade":
        element.style.transform = "translateY(30px)"
        break
      case "slide-left":
        element.style.transform = "translateX(-30px)"
        break
      case "slide-right":
        element.style.transform = "translateX(30px)"
        break
      case "scale":
        element.style.transform = "scale(0.8)"
        break
    }

    revealObserver.observe(element)
  })
}

// Mouse trail effect
function initMouseTrail() {
  const trail = []
  const trailLength = 20

  for (let i = 0; i < trailLength; i++) {
    const dot = document.createElement("div")
    dot.className = "trail-dot"
    dot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - i / trailLength};
            transform: scale(${1 - i / trailLength});
            transition: all 0.1s ease;
        `
    document.body.appendChild(dot)
    trail.push(dot)
  }

  let mouseX = 0
  let mouseY = 0

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  function updateTrail() {
    let x = mouseX
    let y = mouseY

    trail.forEach((dot, index) => {
      const nextDot = trail[index + 1] || trail[0]

      dot.style.left = x + "px"
      dot.style.top = y + "px"

      if (nextDot) {
        x += (Number.parseFloat(nextDot.style.left) - x) * 0.3
        y += (Number.parseFloat(nextDot.style.top) - y) * 0.3
      }
    })

    requestAnimationFrame(updateTrail)
  }

  updateTrail()
}

// Initialize advanced animations only on desktop
if (window.innerWidth > 768) {
  document.addEventListener("DOMContentLoaded", () => {
    initSmoothReveal()
    // initMouseTrail(); // Uncomment if you want mouse trail effect
  })
}

// Utility function for debouncing
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Utility function for throttling
function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments
    
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
