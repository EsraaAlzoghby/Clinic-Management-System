import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GripVertical, Clock, Lightbulb, CheckCircle } from "lucide-react";
import Header from "../../components/Header.tsx";
import { Button } from "../../components/ui/button";

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  complaint: string;
  chronicDiseases: string;
  priority: "Normal" | "Urgent" | "Emergency";
  status: "Waiting" | "In Progress" | "Completed";
}

interface CompletedPatient {
  id: number;
  name: string;
  age: number;
  completedAt: string;
}

const PatientQueue = () => {
  const navigate = useNavigate();

  const [completedPatients, setCompletedPatients] = useState<CompletedPatient[]>([]);
  const [waitingPatients, setWaitingPatients] = useState<Patient[]>([]);

  const mapPriority = (priority: string): "Normal" | "Urgent" | "Emergency" => {
    switch (priority) {
      case "عاجل": return "Urgent";
      case "طارئ": return "Emergency";
      default: return "Normal";
    }
  };

  const mapGender = (gender: string): string => {
    return gender === "ذكر" ? "Male" : gender === "أنثى" ? "Female" : gender;
  };

  useEffect(() => {
    // Load completed patients from localStorage
    const completedStored = JSON.parse(localStorage.getItem('completedPatients') || '[]');
    setCompletedPatients(completedStored);
    
    // Load waiting patients from localStorage (added by assistant)
    const waitingStored = JSON.parse(localStorage.getItem('waitingPatients') || '[]');
    const completedIds = completedStored.map((p: CompletedPatient) => p.id);
    
    // Map and filter patients
    const mappedPatients: Patient[] = waitingStored
      .filter((p: any) => !completedIds.includes(p.id))
      .map((p: any) => ({
        id: p.id,
        name: p.name,
        age: p.age,
        gender: mapGender(p.gender),
        complaint: p.complaint,
        chronicDiseases: p.chronicDiseases || "",
        priority: mapPriority(p.priority),
        status: "Waiting" as const,
      }));
    
    setWaitingPatients(mappedPatients);
  }, []);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "Normal":
        return <span className="badge-normal">Normal</span>;
      case "Urgent":
        return <span className="badge-urgent">Urgent</span>;
      case "Emergency":
        return <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">Emergency</span>;
      default:
        return <span className="badge-normal">{priority}</span>;
    }
  };

  const handleStartExamination = (patientId: number) => {
    navigate(`/doctor/examination/${patientId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="card-medical p-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <span className="text-primary font-medium">
              {waitingPatients.length} patient{waitingPatients.length !== 1 ? 's' : ''} waiting
            </span>
            <h2 className="text-2xl font-bold text-foreground">Patient Queue</h2>
          </div>

          <div className="space-y-4">
            {waitingPatients.map((patient, index) => (
              <div
                key={patient.id}
                className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <GripVertical className="text-muted-foreground cursor-grab" size={20} />

                <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-semibold text-foreground">{patient.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {patient.age} years • {patient.gender}
                  </p>
                </div>

                <div className="flex-1 min-w-0 text-right">
                  <p className="text-foreground">{patient.complaint}</p>
                  {patient.chronicDiseases && (
                    <p className="text-sm text-muted-foreground">
                      Chronic: {patient.chronicDiseases}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {getPriorityBadge(patient.priority)}
                  
                  <div className="badge-waiting">
                    <Clock size={14} />
                    <span>Waiting</span>
                  </div>

                  <Button
                    variant="gradient"
                    onClick={() => handleStartExamination(patient.id)}
                  >
                    Start Examination
                  </Button>
                </div>
              </div>
            ))}

            {waitingPatients.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No patients waiting in queue
              </div>
            )}
          </div>

          <div className="mt-6 bg-secondary rounded-lg p-4 flex items-center gap-3">
            <Lightbulb className="text-priority-normal" size={20} />
            <span className="text-muted-foreground">
              Tip: Drag and drop patients to reorder the queue based on priority and urgency.
            </span>
          </div>
        </div>

        {completedPatients.length > 0 && (
          <div className="animate-fade-in">
            <h3 className="text-lg font-semibold text-muted-foreground mb-4">Completed Today</h3>
            <div className="space-y-3">
              {completedPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
                >
                  <CheckCircle className="text-green-500" size={24} />

                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{patient.name}</h3>
                    <p className="text-sm text-muted-foreground">{patient.age} years</p>
                  </div>

                  <div className="flex items-center gap-2 text-green-500">
                    <CheckCircle size={16} />
                    <span className="font-medium">Done</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PatientQueue;
