import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, List } from "lucide-react";
import Header from "../../components/Header.tsx";
import { Button } from "../../components/ui/button";

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  complaint: string;
  serviceType: string;
  priority: "عادي" | "عاجل" | "طارئ";
}

const WaitingQueue = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"add" | "queue">("queue");
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('waitingPatients') || '[]');
    const completedIds = JSON.parse(localStorage.getItem('completedPatients') || '[]').map((p: any) => p.id);
    setPatients(stored.filter((p: Patient) => !completedIds.includes(p.id)));
  }, []);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "عادي":
        return <span className="badge-normal">{priority}</span>;
      case "عاجل":
        return <span className="badge-urgent">{priority}</span>;
      case "طارئ":
        return <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">{priority}</span>;
      default:
        return <span className="badge-normal">{priority}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Header />
      
      <main className="max-w-5xl mx-auto p-6">
        <div className="flex gap-2 mb-6 justify-end">
          <Button
            variant={activeTab === "add" ? "tabActive" : "tab"}
            onClick={() => {
              setActiveTab("add");
              navigate("/assistant/patients");
            }}
            className="gap-2"
          >
            <UserPlus size={18} />
            إضافة مريض جديد
          </Button>
          <Button
            variant={activeTab === "queue" ? "tabActive" : "tab"}
            onClick={() => setActiveTab("queue")}
            className="gap-2"
          >
            <List size={18} />
            قائمة الانتظار
          </Button>
        </div>

        <div className="card-medical p-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-foreground mb-6 text-right">
            قائمة الانتظار
          </h2>

          <div className="space-y-4">
            {patients.map((patient, index) => (
              <div
                key={patient.id}
                className="bg-card border border-border rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  {getPriorityBadge(patient.priority)}
                  <span className="text-muted-foreground text-sm">{patient.serviceType}</span>
                  <span className="text-foreground">{patient.complaint}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {patient.age} سنة • {patient.gender}
                    </p>
                  </div>
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default WaitingQueue;
