import { Application } from "@hotwired/stimulus"
import MapController from "./map_controller"

const application = Application.start()

application.debug = false
window.Stimulus = application

application.register("map", MapController)

export { application }
