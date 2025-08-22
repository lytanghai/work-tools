import { Router } from "express"
import fs from "fs"
import path from "path"

const router = Router()
const FILE_PATH = path.join(process.cwd(), "checklist.json")

// Helper functions
const readProjects = () =>
  fs.existsSync(FILE_PATH) ? JSON.parse(fs.readFileSync(FILE_PATH)) : []

const saveProjects = (projects) =>
  fs.writeFileSync(FILE_PATH, JSON.stringify(projects, null, 2))

// CREATE project
router.post("/", (req, res) => {
  const { name, services = [], configs = [] } = req.body
  if (!name) return res.status(400).json({ error: "Project name is required" })

  const projects = readProjects()
  if (projects.find((p) => p.name === name)) {
    return res.status(400).json({ error: "Project already exists" })
  }

  const newProject = {
    id: Date.now(),
    name,
    services,
    configs,
    createdAt: new Date().toISOString(),
  }

  projects.push(newProject)
  saveProjects(projects)
  res.status(201).json(newProject)
})

// READ all projects
router.get("/", (req, res) => {
  const projects = readProjects()
  res.json(projects)
})

// READ project by id
router.get("/:id", (req, res) => {
  const projects = readProjects()
  const project = projects.find((p) => p.id == req.params.id)
  if (!project) return res.status(404).json({ error: "Not found" })
  res.json(project)
})

// UPDATE project by id
router.put("/:id", (req, res) => {
  const { name, services, configs } = req.body
  const projects = readProjects()
  const projectIndex = projects.findIndex((p) => p.id == req.params.id)
  if (projectIndex === -1) return res.status(404).json({ error: "Project not found" })

  // Update fields
  if (name) projects[projectIndex].name = name
  if (services) projects[projectIndex].services = services
  if (configs) projects[projectIndex].configs = configs

  saveProjects(projects)
  res.json(projects[projectIndex])
})

// DELETE project by id
router.post("/delete/:id", (req, res) => {
  const projects = readProjects()
  const projectIndex = projects.findIndex((p) => p.id == req.params.id)
  if (projectIndex === -1) return res.status(404).json({ error: "Project not found" })

  const deletedProject = projects.splice(projectIndex, 1)[0]
  saveProjects(projects)
  res.json({ message: "Project deleted", project: deletedProject })
})

export default router
