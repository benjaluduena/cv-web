// Theme Management
class ThemeManager {
  constructor() {
    // use stored preference or system preference if unset
    const stored = localStorage.getItem("theme")
    this.theme = stored ? stored : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    this.init()
  }

  init() {
    this.applyTheme()
    this.bindEvents()
  }

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.theme)
    this.updateThemeIcon()
  }

  updateThemeIcon() {
    const themeToggle = document.getElementById("theme-toggle")
    if (!themeToggle) return
    // clear previous icon and set appropriate one
    themeToggle.innerHTML = ''
    const i = document.createElement('i')
    i.classList.add('fas')
    if (this.theme === "dark") {
      i.classList.add('fa-sun')
      i.setAttribute('aria-label', 'Activar modo claro')
      i.title = 'Modo claro'
    } else {
      i.classList.add('fa-moon')
      i.setAttribute('aria-label', 'Activar modo oscuro')
      i.title = 'Modo oscuro'
    }
    themeToggle.appendChild(i)
  }

  toggleTheme() {
    this.theme = this.theme === "light" ? "dark" : "light"
    localStorage.setItem("theme", this.theme)
    this.applyTheme()
  }

  bindEvents() {
    const themeToggle = document.getElementById("theme-toggle")
    if (!themeToggle) return
    themeToggle.addEventListener("click", (e) => {
      e.preventDefault()
      this.toggleTheme()
      // small focus feedback for accessibility
      themeToggle.focus()
    })
  }
}

// Smooth Scrolling and Navigation
class NavigationManager {
  constructor() {
    this.init()
  }

  init() {
    this.bindEvents()
    this.updateActiveLink()
    this.createScrollProgress()
  }

  bindEvents() {
    // Smooth scroll for navigation links
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const targetId = link.getAttribute("href")
        const targetElement = document.querySelector(targetId)

        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 70
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          })
        }
      })
    })

    // Update active link on scroll
    window.addEventListener("scroll", () => {
      this.updateActiveLink()
      this.updateScrollProgress()
    })
  }

  updateActiveLink() {
    const sections = document.querySelectorAll("section[id]")
    const navLinks = document.querySelectorAll(".nav-link")

    let currentSection = ""

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100
      const sectionHeight = section.offsetHeight

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active")
      }
    })
  }

  createScrollProgress() {
    const progressBar = document.createElement("div")
    progressBar.className = "scroll-progress"
    document.body.appendChild(progressBar)
  }

  updateScrollProgress() {
    const progressBar = document.querySelector(".scroll-progress")
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrolled = (window.scrollY / windowHeight) * 100

    progressBar.style.width = `${scrolled}%`
  }
}

// Animation Manager
class AnimationManager {
  constructor() {
    this.init()
  }

  init() {
    this.observeElements()
    this.animateSkillBars()
  }

  observeElements() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    // Add animation classes to elements
    document.querySelectorAll(".timeline-item").forEach((item, index) => {
      item.classList.add("fade-in")
      item.style.transitionDelay = `${index * 0.2}s`
      observer.observe(item)
    })

    document.querySelectorAll(".education-card").forEach((card, index) => {
      card.classList.add("fade-in")
      card.style.transitionDelay = `${index * 0.2}s`
      observer.observe(card)
    })

    document.querySelectorAll(".project-card").forEach((card, index) => {
      card.classList.add("fade-in")
      card.style.transitionDelay = `${index * 0.2}s`
      observer.observe(card)
    })

    document.querySelectorAll(".skill-item-detailed").forEach((item, index) => {
      item.classList.add("slide-in-left")
      item.style.transitionDelay = `${index * 0.1}s`
      observer.observe(item)
    })
  }

  animateSkillBars() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll(".skill-progress")
            progressBars.forEach((bar) => {
              const width = bar.style.width
              bar.style.width = "0%"
              setTimeout(() => {
                bar.style.width = width
              }, 500)
            })
          }
        })
      },
      { threshold: 0.5 },
    )

    const skillsSection = document.querySelector(".skills")
    if (skillsSection) {
      observer.observe(skillsSection)
    }
  }
}

// Contact Form Manager
class ContactFormManager {
  constructor() {
    this.init()
  }

  init() {
    this.bindEvents()
  }

  bindEvents() {
    const form = document.getElementById("contact-form")
    if (form) {
      form.addEventListener("submit", (e) => this.handleSubmit(e))
    }
  }

  async handleSubmit(e) {
    e.preventDefault()

    const form = e.target
    const submitBtn = form.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML

    // Show loading state
    submitBtn.innerHTML = '<div class="loading"></div> Enviando...'
    submitBtn.disabled = true

    try {
      // Get form data
      const formData = new FormData(form)
      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      }

      // Create mailto link
      const mailtoLink = `mailto:benjaminludluq@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
        `Nombre: ${data.name}\nEmail: ${data.email}\n\nMensaje:\n${data.message}`,
      )}`

      // Open email client
      window.location.href = mailtoLink

      // Show success message
      this.showMessage("¡Mensaje enviado! Se abrirá tu cliente de email.", "success")
      form.reset()
    } catch (error) {
      console.error("Error:", error)
      this.showMessage("Error al enviar el mensaje. Por favor, intenta de nuevo.", "error")
    } finally {
      // Reset button
      setTimeout(() => {
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
      }, 2000)
    }
  }

  showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector(".form-message")
    if (existingMessage) {
      existingMessage.remove()
    }

    // Create new message
    const messageDiv = document.createElement("div")
    messageDiv.className = `form-message ${type}`
    messageDiv.textContent = message

    // Style the message
    messageDiv.style.cssText = `
            padding: 1rem;
            margin-top: 1rem;
            border-radius: 0.5rem;
            font-weight: 500;
            ${type === "success" ? "background: #10b981; color: white;" : "background: #ef4444; color: white;"}
        `

    // Add to form
    const form = document.getElementById("contact-form")
    form.appendChild(messageDiv)

    // Remove after 5 seconds
    setTimeout(() => {
      messageDiv.remove()
    }, 5000)
  }
}

// CV Download Manager
class CVDownloadManager {
  constructor() {
    this.init()
  }

  init() {
    this.bindEvents()
  }

  bindEvents() {
    const downloadBtn = document.getElementById("download-cv")
    if (downloadBtn) {
      downloadBtn.addEventListener("click", (e) => {
        e.preventDefault()
        this.downloadCV()
      })
    }
  }

  downloadCV() {
    try {
      // Create download link for the PDF file
      const link = document.createElement('a')
      link.href = 'assets/cv-foda.pdf'
      link.download = 'Benjamin_Luduena_Luque_CV.pdf'
      
      // Trigger download
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      // Show success message
      this.showMessage("¡CV descargado exitosamente!")
      
    } catch (error) {
      console.error("Error al descargar CV:", error)
      this.showMessage("Error al descargar el CV. Por favor, intenta de nuevo.")
    }
  }


  showMessage(message) {
    // Create notification
    const notification = document.createElement("div")
    notification.textContent = message
    notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 1001;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
        `

    document.body.appendChild(notification)

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)"
    }, 100)

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => {
        notification.remove()
      }, 300)
    }, 3000)
  }
}

// Mobile Menu Manager
class MobileMenuManager {
  constructor() {
    this.isOpen = false
    this.init()
  }

  init() {
    this.createMobileMenu()
    this.bindEvents()
  }

  createMobileMenu() {
    // No necesitamos crear un menú separado, usaremos el menú existente
    // Solo agregamos los event listeners a los enlaces existentes
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        // Si estamos en móvil y el menú está abierto, cerrarlo
        if (window.innerWidth <= 768 && this.isOpen) {
          this.closeMobileMenu()
        }
      })
    })
  }

  bindEvents() {
    const hamburger = document.getElementById("mobile-menu-toggle")
    if (hamburger) {
      hamburger.addEventListener("click", (e) => {
        e.preventDefault()
        e.stopPropagation()
        this.toggleMobileMenu()
      })
    }

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (this.isOpen && !e.target.closest(".navbar")) {
        this.closeMobileMenu()
      }
    })
  }

  toggleMobileMenu() {
    console.log("Toggle mobile menu clicked, current state:", this.isOpen)
    if (this.isOpen) {
      this.closeMobileMenu()
    } else {
      this.openMobileMenu()
    }
  }

  openMobileMenu() {
    this.isOpen = true
    const navMenu = document.querySelector(".nav-menu")
    const hamburger = document.getElementById("mobile-menu-toggle")
    
    if (navMenu) {
      navMenu.classList.add("active")
      console.log("Menu opened - added active class")
    }
    if (hamburger) {
      hamburger.classList.add("active")
      console.log("Hamburger activated")
    }
  }

  closeMobileMenu() {
    this.isOpen = false
    const navMenu = document.querySelector(".nav-menu")
    const hamburger = document.getElementById("mobile-menu-toggle")
    
    if (navMenu) {
      navMenu.classList.remove("active")
      console.log("Menu closed - removed active class")
    }
    if (hamburger) {
      hamburger.classList.remove("active")
      console.log("Hamburger deactivated")
    }
  }
}

// Performance Monitor
class PerformanceMonitor {
  constructor() {
    this.init()
  }

  init() {
    this.optimizeImages()
    this.lazyLoadElements()
  }

  optimizeImages() {
    // Add loading="lazy" to images when they're added dynamically
    const images = document.querySelectorAll("img")
    images.forEach((img) => {
      if (!img.hasAttribute("loading")) {
        img.setAttribute("loading", "lazy")
      }
    })
  }

  lazyLoadElements() {
    // Lazy load heavy content
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("loaded")
          observer.unobserve(entry.target)
        }
      })
    })

    document.querySelectorAll(".project-card, .education-card").forEach((el) => {
      observer.observe(el)
    })
  }
}

// Initialize Application
class App {
  constructor() {
    this.init()
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.initializeManagers())
    } else {
      this.initializeManagers()
    }
  }

  initializeManagers() {
    try {
      // Initialize all managers
      this.themeManager = new ThemeManager()
      this.navigationManager = new NavigationManager()
      this.animationManager = new AnimationManager()
      this.contactFormManager = new ContactFormManager()
      this.cvDownloadManager = new CVDownloadManager()
      this.mobileMenuManager = new MobileMenuManager()
      this.performanceMonitor = new PerformanceMonitor()

      console.log("✅ CV Website initialized successfully")
    } catch (error) {
      console.error("❌ Error initializing CV Website:", error)
    }
  }
}

// Start the application
new App()

// No necesitamos estilos adicionales ya que están en el CSS principal
