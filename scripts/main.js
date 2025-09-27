// Main JavaScript functionality
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all components
  initMobileMenu()
  initSearchForm()
  initAnimatedCounters()
  initScrollAnimations()
  initParallaxEffects()
  initFormValidation()
  initModals()
  initTabs()

  console.log("JobHub website initialized")
})

// Mobile Menu
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const navLinks = document.querySelector(".nav-links")
  const navAuth = document.querySelector(".nav-auth")

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", function () {
      this.classList.toggle("active")

      // Create mobile menu if it doesn't exist
      let mobileMenu = document.querySelector(".mobile-menu")
      if (!mobileMenu) {
        mobileMenu = document.createElement("div")
        mobileMenu.className = "mobile-menu"
        mobileMenu.innerHTML = `
                    <div class="mobile-menu-content">
                        ${navLinks ? navLinks.outerHTML : ""}
                        ${navAuth ? navAuth.outerHTML : ""}
                    </div>
                `
        document.querySelector(".header").appendChild(mobileMenu)
      }

      mobileMenu.classList.toggle("active")
    })
  }
}

// Search Form
function initSearchForm() {
  const searchForm = document.getElementById("searchForm")

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const query = document.getElementById("searchQuery").value
      const location = document.getElementById("searchLocation").value
      const category = document.getElementById("searchCategory").value

      // Build search URL
      const params = new URLSearchParams()
      if (query) params.append("q", query)
      if (location) params.append("location", location)
      if (category) params.append("category", category)

      // Redirect to jobs page with search parameters
      window.location.href = `jobs.html?${params.toString()}`
    })
  }
}

// Animated Counters
function initAnimatedCounters() {
  const counters = document.querySelectorAll(".stat-number[data-count]")

  const animateCounter = (counter) => {
    const target = Number.parseInt(counter.getAttribute("data-count"))
    const duration = 2000 // 2 seconds
    const increment = target / (duration / 16) // 60fps
    let current = 0

    const updateCounter = () => {
      current += increment
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString()
        requestAnimationFrame(updateCounter)
      } else {
        counter.textContent = target.toLocaleString()
      }
    }

    updateCounter()
  }

  // Intersection Observer for counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains("animated")) {
          entry.target.classList.add("animated")
          animateCounter(entry.target)
        }
      })
    },
    { threshold: 0.5 },
  )

  counters.forEach((counter) => {
    counterObserver.observe(counter)
  })
}

// Scroll Animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".fade-in-up, .category-card, .employer-card, .testimonial-card")

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  animatedElements.forEach((element) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(30px)"
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    scrollObserver.observe(element)
  })
}

// Parallax Effects
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll(".parallax-bg")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5

    parallaxElements.forEach((element) => {
      element.style.transform = `translateY(${rate}px)`
    })
  })
}

// Form Validation
function initFormValidation() {
  const forms = document.querySelectorAll("form[data-validate]")

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()

      const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
      let isValid = true

      inputs.forEach((input) => {
        if (!validateInput(input)) {
          isValid = false
        }
      })

      if (isValid) {
        // Form is valid, submit it
        submitForm(form)
      }
    })

    // Real-time validation
    const inputs = form.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", () => validateInput(input))
      input.addEventListener("input", () => clearError(input))
    })
  })
}

function validateInput(input) {
  const value = input.value.trim()
  const type = input.type
  let isValid = true
  let errorMessage = ""

  // Required validation
  if (input.hasAttribute("required") && !value) {
    isValid = false
    errorMessage = "Это поле обязательно для заполнения"
  }

  // Email validation
  if (type === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      isValid = false
      errorMessage = "Введите корректный email адрес"
    }
  }

  // Password validation
  if (type === "password" && value) {
    if (value.length < 6) {
      isValid = false
      errorMessage = "Пароль должен содержать минимум 6 символов"
    }
  }

  // Phone validation
  if (input.name === "phone" && value) {
    const phoneRegex = /^\+?[0-9\s\-$$$$]{10,}$/
    if (!phoneRegex.test(value)) {
      isValid = false
      errorMessage = "Введите корректный номер телефона"
    }
  }

  if (!isValid) {
    showError(input, errorMessage)
  } else {
    clearError(input)
  }

  return isValid
}

function showError(input, message) {
  clearError(input)

  input.classList.add("error")
  const errorElement = document.createElement("div")
  errorElement.className = "error-message"
  errorElement.textContent = message
  errorElement.style.color = "var(--error)"
  errorElement.style.fontSize = "0.875rem"
  errorElement.style.marginTop = "0.25rem"

  input.parentNode.appendChild(errorElement)
}

function clearError(input) {
  input.classList.remove("error")
  const errorMessage = input.parentNode.querySelector(".error-message")
  if (errorMessage) {
    errorMessage.remove()
  }
}

function submitForm(form) {
  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Отправка..."
  submitBtn.disabled = true

  // Simulate form submission
  setTimeout(() => {
    // Reset button
    submitBtn.textContent = originalText
    submitBtn.disabled = false

    // Show success message
    showNotification("Форма успешно отправлена!", "success")

    // Reset form
    form.reset()
  }, 2000)
}

// Modals
function initModals() {
  const modalTriggers = document.querySelectorAll("[data-modal]")
  const modals = document.querySelectorAll(".modal-overlay")

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault()
      const modalId = this.getAttribute("data-modal")
      const modal = document.getElementById(modalId)
      if (modal) {
        openModal(modal)
      }
    })
  })

  modals.forEach((modal) => {
    const closeBtn = modal.querySelector(".modal-close")
    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeModal(modal))
    }

    modal.addEventListener("click", function (e) {
      if (e.target === this) {
        closeModal(this)
      }
    })
  })

  // Close modal with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const activeModal = document.querySelector(".modal-overlay.active")
      if (activeModal) {
        closeModal(activeModal)
      }
    }
  })
}

function openModal(modal) {
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeModal(modal) {
  modal.classList.remove("active")
  document.body.style.overflow = ""
}

// Tabs
function initTabs() {
  const tabContainers = document.querySelectorAll(".tabs")

  tabContainers.forEach((container) => {
    const tabButtons = container.querySelectorAll(".tab-button")
    const tabContents = container.parentNode.querySelectorAll(".tab-content")

    tabButtons.forEach((button, index) => {
      button.addEventListener("click", function () {
        // Remove active class from all buttons and contents
        tabButtons.forEach((btn) => btn.classList.remove("active"))
        tabContents.forEach((content) => content.classList.remove("active"))

        // Add active class to clicked button and corresponding content
        this.classList.add("active")
        if (tabContents[index]) {
          tabContents[index].classList.add("active")
        }
      })
    })

    // Activate first tab by default
    if (tabButtons.length > 0) {
      tabButtons[0].click()
    }
  })
}

// Utility Functions
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--border-radius);
        padding: 1rem;
        box-shadow: var(--shadow);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `

  if (type === "success") {
    notification.style.borderColor = "var(--success)"
    notification.style.color = "var(--success)"
  } else if (type === "error") {
    notification.style.borderColor = "var(--error)"
    notification.style.color = "var(--error)"
  }

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Close button
  const closeBtn = notification.querySelector(".notification-close")
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => notification.remove(), 300)
  })

  // Auto close after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => notification.remove(), 300)
    }
  }, 5000)
}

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

// Local Storage helpers
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error("Error saving to localStorage:", e)
  }
}

function getFromStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (e) {
    console.error("Error reading from localStorage:", e)
    return null
  }
}

// URL parameter helpers
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(name)
}

function setUrlParameter(name, value) {
  const url = new URL(window.location)
  url.searchParams.set(name, value)
  window.history.pushState({}, "", url)
}
