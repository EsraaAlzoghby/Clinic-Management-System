"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Plus, Settings, ChevronDown, ArrowLeft, Printer, Save, Copy, Trash2, X } from "lucide-react"
import Header from "../../components/Header.tsx"
import { Button } from "../../components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"

const PatientExamination = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()

  const [patient, setPatient] = useState<any>(null)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedSymptom, setSelectedSymptom] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [investigations, setInvestigations] = useState("")
  const [appointmentDate, setAppointmentDate] = useState("")
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const [isAddMedicationOpen, setIsAddMedicationOpen] = useState(false)
  const [showCustomMedicationInput, setShowCustomMedicationInput] = useState(false)
  const [selectedMedication, setSelectedMedication] = useState("")
  const [customMedicationName, setCustomMedicationName] = useState("")
  const [medications, setMedications] = useState<
    Array<{
      id: string
      name: string
      dosage: string
      frequency: string
      duration: string
    }>
  >([])

  const [managedMedicines, setManagedMedicines] = useState([
    "Betahistine",
    "Meclizine",
    "Dimenhydrinate",
    "Prochlorperazine",
    "Ciprofloxacin",
    "Amoxicillin",
    "Prednisolone",
    "Diazepam",
  ])
  const [isManageMedicinesOpen, setIsManageMedicinesOpen] = useState(false)
  const [newMedicineInput, setNewMedicineInput] = useState("")

  const categories = ["Vertigo", "Hearing Loss", "Tinnitus", "Ear Pain"]
  const symptoms = ["Dizziness", "Spinning sensation", "Balance issues", "Nausea"]

  useEffect(() => {
    const patients = JSON.parse(localStorage.getItem("waitingPatients") || "[]")
    const currentPatient = patients.find((p: any) => p.id === Number(patientId))

    if (currentPatient) {
      setPatient(currentPatient)
    } else {
      navigate("/doctor/queue")
    }
  }, [patientId, navigate])

  const handleSaveExamination = () => {
    if (!patient) return

    const existingCompleted = JSON.parse(localStorage.getItem("completedPatients") || "[]")

    const completedPatient = {
      id: patient.id,
      name: patient.name,
      age: patient.age,
      completedAt: new Date().toISOString(),
    }

    const isAlreadyCompleted = existingCompleted.some((p: any) => p.id === completedPatient.id)
    if (!isAlreadyCompleted) {
      existingCompleted.push(completedPatient)
      localStorage.setItem("completedPatients", JSON.stringify(existingCompleted))
    }

    const waitingPatients = JSON.parse(localStorage.getItem("waitingPatients") || "[]").filter(
      (p: any) => p.id !== patient.id,
    )
    localStorage.setItem("waitingPatients", JSON.stringify(waitingPatients))

    navigate("/doctor/queue")
  }

  const handleAddMedication = () => {
    if (!selectedMedication && !customMedicationName) return

    const medName = selectedMedication || customMedicationName
    const newMedication = {
      id: Date.now().toString(),
      name: medName,
      dosage: "",
      frequency: "",
      duration: "",
    }

    setMedications([...medications, newMedication])
    setSelectedMedication("")
    setCustomMedicationName("")
    setShowCustomMedicationInput(false)
    setIsAddMedicationOpen(false)
  }

  const handleAddCustomMedicationClick = () => {
    setShowCustomMedicationInput(true)
    setSelectedMedication("")
  }

  const handleAddNewMedicine = () => {
    if (!newMedicineInput.trim()) return
    setManagedMedicines([...managedMedicines, newMedicineInput.trim()])
    setNewMedicineInput("")
  }

  const handleRemoveMedicine = (medicine: string) => {
    setManagedMedicines(managedMedicines.filter((m) => m !== medicine))
  }

  const handleUpdateMedication = (id: string, field: string, value: string) => {
    setMedications(medications.map((med) => (med.id === id ? { ...med, [field]: value } : med)))
  }

  const handleDeleteMedication = (id: string) => {
    setMedications(medications.filter((med) => med.id !== id))
  }

  const handleDuplicateMedication = (med: any) => {
    const newMedication = {
      ...med,
      id: Date.now().toString(),
    }
    setMedications([...medications, newMedication])
  }

  if (!patient) return <p className="text-center py-20">Loading patient...</p>

  return (
    <div className="min-h-screen bg-background">
      <Header showBack title="Patient Examination" />

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="bg-secondary rounded-xl p-6 animate-fade-in">
          <h2 className="text-xl font-bold text-foreground mb-6">Patient Information</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-primary text-sm mb-1">Name</p>
              <p className="font-semibold text-foreground">{patient.name}</p>
            </div>
            <div>
              <p className="text-primary text-sm mb-1">Age</p>
              <p className="font-semibold text-foreground">{patient.age} years</p>
            </div>
            <div>
              <p className="text-primary text-sm mb-1">Gender</p>
              <p className="font-semibold text-foreground">{patient.gender}</p>
            </div>
            <div>
              <p className="text-primary text-sm mb-1">Phone</p>
              <p className="font-semibold text-foreground">{patient.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-4">
            <div>
              <p className="text-primary text-sm mb-1">Chief Complaint</p>
              <p className="font-semibold text-foreground">{patient.complaint}</p>
            </div>
            <div>
              <p className="text-primary text-sm mb-1">Chronic Diseases</p>
              <p className="font-semibold text-foreground">{patient.chronicDiseases || "None"}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-medical p-6 animate-fade-in">
            <h3 className="text-lg font-semibold text-primary mb-4">Symptoms (Neurotology)</h3>

            <div className="flex flex-wrap gap-3 mb-4">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "category" ? null : "category")}
                  className="px-4 py-2 bg-secondary rounded-full text-sm flex items-center gap-2"
                >
                  <span>{selectedCategory || "Select a category"}</span>
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "category" && (
                  <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[180px]">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat)
                          setOpenDropdown(null)
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-secondary transition-colors text-sm"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "symptom" ? null : "symptom")}
                  className="px-4 py-2 bg-secondary rounded-full text-sm flex items-center gap-2"
                >
                  <span>{selectedSymptom || "Select a symptom"}</span>
                  <ChevronDown size={16} />
                </button>
                {openDropdown === "symptom" && (
                  <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[180px]">
                    {symptoms.map((sym) => (
                      <button
                        key={sym}
                        onClick={() => {
                          setSelectedSymptom(sym)
                          setOpenDropdown(null)
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-secondary transition-colors text-sm"
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Button variant="gradient" size="sm" className="gap-1">
                <Plus size={16} />
                Add Symptom
              </Button>

              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Settings size={18} />
              </Button>
            </div>

            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
              <p className="text-muted-foreground">No symptoms added yet</p>
            </div>
          </div>

          <div className="card-medical p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary gap-1"
                  onClick={() => setIsAddMedicationOpen(true)}
                >
                  <Plus size={16} />
                  Add Medication
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground"
                  onClick={() => setIsManageMedicinesOpen(true)}
                >
                  <Settings size={18} />
                </Button>
              </div>
              <h3 className="text-lg font-semibold text-foreground">Prescription</h3>
            </div>

            {medications.length === 0 ? (
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center min-h-[150px] flex items-center justify-center">
                <p className="text-muted-foreground">No medications added yet</p>
              </div>
            ) : (
              <div className="space-y-4 mb-6">
                {medications.map((med, index) => (
                  <div key={med.id} className="bg-secondary rounded-lg p-4 border border-border">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-sm font-semibold text-foreground">Medication {index + 1}</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDuplicateMedication(med)}
                          className="p-2 hover:bg-primary/10 rounded-md transition-colors"
                          title="Duplicate medication"
                        >
                          <Copy size={16} className="text-muted-foreground" />
                        </button>
                        <button
                          onClick={() => handleDeleteMedication(med.id)}
                          className="p-2 hover:bg-destructive/10 rounded-md transition-colors"
                          title="Delete medication"
                        >
                          <Trash2 size={16} className="text-destructive" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-primary mb-1">Medication name</label>
                        <input
                          type="text"
                          value={med.name}
                          onChange={(e) => handleUpdateMedication(med.id, "name", e.target.value)}
                          className="input-medical w-full"
                          placeholder="Medication name"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-primary mb-1">Dosage (e.g., 500mg)</label>
                          <input
                            type="text"
                            value={med.dosage}
                            onChange={(e) => handleUpdateMedication(med.id, "dosage", e.target.value)}
                            className="input-medical w-full"
                            placeholder="e.g., 500mg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-primary mb-1">
                            Frequency (e.g., 3x daily)
                          </label>
                          <input
                            type="text"
                            value={med.frequency}
                            onChange={(e) => handleUpdateMedication(med.id, "frequency", e.target.value)}
                            className="input-medical w-full"
                            placeholder="e.g., 3x daily"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-primary mb-1">Duration (e.g., 7 days)</label>
                        <input
                          type="text"
                          value={med.duration}
                          onChange={(e) => handleUpdateMedication(med.id, "duration", e.target.value)}
                          className="input-medical w-full"
                          placeholder="e.g., 7 days"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-primary font-medium mb-3">Next Appointment</h4>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Appointment Date</label>
                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="input-medical"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-medical p-6 animate-fade-in">
            <h3 className="text-lg font-semibold text-primary mb-4">Diagnosis</h3>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Clinical Diagnosis</label>
              <textarea
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="Enter clinical diagnosis and findings..."
                rows={5}
                className="input-medical resize-none"
              />
            </div>
          </div>

          <div className="card-medical p-6 animate-fade-in">
            <h3 className="text-lg font-semibold text-primary mb-4">Investigations</h3>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Required Investigations</label>
              <textarea
                value={investigations}
                onChange={(e) => setInvestigations(e.target.value)}
                placeholder="E.g., Audiometry, Tympanometry, MRI, CT Scan..."
                rows={5}
                className="input-medical resize-none"
              />
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Button variant="outline" onClick={() => navigate("/doctor/queue")} className="gap-2">
              <ArrowLeft size={18} />
              Back to Queue
            </Button>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Printer size={18} />
                Print Prescription
              </Button>
              <Button variant="gradient" className="gap-2" onClick={handleSaveExamination}>
                <Save size={18} />
                Save Examination
              </Button>
            </div>
          </div>
        </div>

        <div className="h-20"></div>
      </main>

      <Dialog open={isAddMedicationOpen} onOpenChange={setIsAddMedicationOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader className="flex flex-row items-center justify-between pb-4">
            <DialogTitle>Add Medication</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Select from list</h4>
              <Select value={selectedMedication} onValueChange={setSelectedMedication}>
                <SelectTrigger className="w-full bg-secondary border-0">
                  <SelectValue placeholder="Select medication" />
                </SelectTrigger>
                <SelectContent>
                  {managedMedicines.map((med) => (
                    <SelectItem key={med} value={med}>
                      {med}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleAddMedication}
              disabled={!selectedMedication && !customMedicationName}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
            >
              Add Selected Medicine
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-background text-muted-foreground">OR</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-foreground">Add custom medication</h4>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsManageMedicinesOpen(true)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Settings size={16} />
                </Button>
              </div>

              {!showCustomMedicationInput ? (
                <button
                  onClick={handleAddCustomMedicationClick}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-border rounded-lg hover:bg-secondary transition-colors text-muted-foreground"
                >
                  <Plus size={16} />
                  Add Custom Medication
                </button>
              ) : (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={customMedicationName}
                    onChange={(e) => setCustomMedicationName(e.target.value)}
                    placeholder="Enter medication name..."
                    className="input-medical w-full"
                    autoFocus
                  />
                  <Button
                    onClick={handleAddMedication}
                    disabled={!customMedicationName.trim()}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                  >
                    Add Custom Medicine
                  </Button>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isManageMedicinesOpen} onOpenChange={setIsManageMedicinesOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader className="flex flex-row items-center justify-between pb-4">
            <DialogTitle>Manage Medicines</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Add new medicine</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMedicineInput}
                  onChange={(e) => setNewMedicineInput(e.target.value)}
                  placeholder="Enter medicine name..."
                  className="input-medical flex-1"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleAddNewMedicine()
                    }
                  }}
                />
                <Button
                  onClick={handleAddNewMedicine}
                  disabled={!newMedicineInput.trim()}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white gap-1"
                >
                  <Plus size={16} />
                  Add Medicine
                </Button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Available Medicines</h4>
              <div className="flex flex-wrap gap-2">
                {managedMedicines.map((medicine) => (
                  <div
                    key={medicine}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    <span>{medicine}</span>
                    <button
                      onClick={() => handleRemoveMedicine(medicine)}
                      className="hover:text-blue-900 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default PatientExamination
