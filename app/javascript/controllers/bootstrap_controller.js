import { Controller } from "@hotwired/stimulus"
import * as bootstrap from "bootstrap"

// Connects to data-controller="bootstrap"
export default class extends Controller {
  connect() {
    // Initialize all Bootstrap components when the controller connects
    // This ensures they work properly with Turbo navigation
  }

  initializeAccordion(event) {
    // Prevent default behavior and manually toggle accordion
    event.preventDefault()
    const button = event.currentTarget
    const target = document.querySelector(button.dataset.bsTarget)
    
    if (target) {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(target)
      bsCollapse.toggle()
    }
  }
}
