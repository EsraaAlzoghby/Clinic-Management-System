import { useState, useEffect } from "react";
import { Users, DollarSign, TrendingUp, Download, UserPlus, Pencil, Trash2 } from "lucide-react";
import Header from "../../components/Header";
import { Button } from "../../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";

interface Patient {
  id: number;
  name: string;
  serviceType: string;
  amount: string;
  status: string;
}

interface Assistant {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  joinedDate: string;
  patientsRegistered: number;
  status: "Active" | "Inactive";
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "assistants">("overview");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [completedPatients, setCompletedPatients] = useState<any[]>([]);
  const [assistants, setAssistants] = useState<Assistant[]>([]);
  const [isAddAssistantOpen, setIsAddAssistantOpen] = useState(false);
  const [editingAssistant, setEditingAssistant] = useState<Assistant | null>(null);
  
  const [newAssistant, setNewAssistant] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const waitingPatients = JSON.parse(localStorage.getItem("waitingPatients") || "[]");
    const completed = JSON.parse(localStorage.getItem("completedPatients") || "[]");
    setPatients(waitingPatients);
    setCompletedPatients(completed);

    const storedAssistants = localStorage.getItem("assistants");
    if (storedAssistants) {
      setAssistants(JSON.parse(storedAssistants));
    } else {
      const defaultAssistants: Assistant[] = [
        {
          id: 1,
          name: "Sara Ahmed",
          username: "sara.assistant",
          email: "sara@digidocs.com",
          phone: "0501234567",
          joinedDate: "1/15/2024",
          patientsRegistered: 145,
          status: "Active",
        },
        {
          id: 2,
          name: "Nora Mohammed",
          username: "nora.assistant",
          email: "nora@digidocs.com",
          phone: "0507654321",
          joinedDate: "2/20/2024",
          patientsRegistered: 89,
          status: "Active",
        },
      ];
      setAssistants(defaultAssistants);
      localStorage.setItem("assistants", JSON.stringify(defaultAssistants));
    }
  }, []);

  const totalPatients = patients.length + completedPatients.length;
  const totalRevenue = patients.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
  const activeAssistants = assistants.filter(a => a.status === "Active").length;
  const avgRevenue = totalPatients > 0 ? Math.round(totalRevenue / totalPatients) : 0;
  const todayPatients = patients.filter(p => {
    const today = new Date().toDateString();
    return new Date(p.id).toDateString() === today;
  }).length;

  const handleAddAssistant = () => {
    const assistant: Assistant = {
      id: Date.now(),
      name: newAssistant.name,
      username: newAssistant.username,
      email: newAssistant.email,
      phone: newAssistant.phone,
      joinedDate: new Date().toLocaleDateString(),
      patientsRegistered: 0,
      status: "Active",
    };
    const updated = [...assistants, assistant];
    setAssistants(updated);
    localStorage.setItem("assistants", JSON.stringify(updated));
    setNewAssistant({ name: "", username: "", email: "", phone: "" });
    setIsAddAssistantOpen(false);
  };

  const handleUpdateAssistant = () => {
    if (!editingAssistant) return;
    const updated = assistants.map(a => 
      a.id === editingAssistant.id ? editingAssistant : a
    );
    setAssistants(updated);
    localStorage.setItem("assistants", JSON.stringify(updated));
    setEditingAssistant(null);
  };

  const handleToggleStatus = (id: number) => {
    const updated = assistants.map(a => 
      a.id === id ? { ...a, status: a.status === "Active" ? "Inactive" as const : "Active" as const } : a
    );
    setAssistants(updated);
    localStorage.setItem("assistants", JSON.stringify(updated));
  };

  const handleDeleteAssistant = (id: number) => {
    const updated = assistants.filter(a => a.id !== id);
    setAssistants(updated);
    localStorage.setItem("assistants", JSON.stringify(updated));
  };

  const exportToCSV = (data: any[], filename: string) => {
    const headers = Object.keys(data[0] || {}).join(",");
    const rows = data.map(item => Object.values(item).join(",")).join("\n");
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header variant="admin" />

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="flex gap-1 bg-secondary/50 p-1 rounded-full w-fit">
          <Button
            variant={activeTab === "overview" ? "tabActive" : "tab"}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </Button>
          <Button
            variant={activeTab === "assistants" ? "tabActive" : "tab"}
            onClick={() => setActiveTab("assistants")}
          >
            Assistants
          </Button>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="stat-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Patients</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{totalPatients}</p>
                  </div>
                  <div className="stat-icon bg-violet-100">
                    <Users className="text-violet-600" size={24} />
                  </div>
                </div>
                <p className="text-emerald-500 text-sm mt-4 flex items-center gap-1">
                  <TrendingUp size={14} />
                  +{todayPatients} today
                </p>
              </div>

              <div className="stat-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Revenue</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{totalRevenue} EGP</p>
                  </div>
                  <div className="stat-icon bg-emerald-100">
                    <DollarSign className="text-emerald-600" size={24} />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mt-4">From {totalPatients} patients</p>
              </div>

              <div className="stat-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Active Assistants</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{activeAssistants}</p>
                  </div>
                  <div className="stat-icon bg-blue-100">
                    <Users className="text-blue-600" size={24} />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mt-4">Out of {assistants.length} total</p>
              </div>

              <div className="stat-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Avg. Revenue/Patient</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{avgRevenue} EGP</p>
                  </div>
                  <div className="stat-icon bg-purple-100">
                    <TrendingUp className="text-purple-600" size={24} />
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mt-4">Per patient visit</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={() => exportToCSV(patients, "patients_data")}
              >
                <Download size={18} />
                Export Patients Data
              </Button>
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={() => exportToCSV(assistants, "assistants_data")}
              >
                <Download size={18} />
                Export Assistants Data
              </Button>
              <Button 
                variant="success" 
                className="gap-2"
                onClick={() => exportToCSV([{ totalRevenue, totalPatients, avgRevenue }], "financial_report")}
              >
                <Download size={18} />
                Export Financial Report
              </Button>
            </div>

            <div className="card-medical p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Patients</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium">Patient Name</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium">Service Type</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium">Amount Due</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.slice(0, 5).map((patient) => (
                      <tr key={patient.id} className="border-b border-border/50">
                        <td className="py-4 px-4 font-medium text-foreground">{patient.name}</td>
                        <td className="py-4 px-4 text-muted-foreground">{patient.serviceType}</td>
                        <td className="py-4 px-4 text-foreground">{patient.amount} EGP</td>
                        <td className="py-4 px-4">
                          <span className="badge-waiting">waiting</span>
                        </td>
                      </tr>
                    ))}
                    {patients.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-muted-foreground">
                          No patients registered yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-medical p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Assistant Performance</h3>
              <div className="space-y-4">
                {assistants.map((assistant) => (
                  <div key={assistant.id} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Users className="text-emerald-600" size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{assistant.name}</p>
                        <p className="text-sm text-muted-foreground">@{assistant.username}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{assistant.patientsRegistered}</p>
                      <p className="text-sm text-muted-foreground">Patients Registered</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "assistants" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Assistant Management</h2>
              <Button variant="gradient" className="gap-2" onClick={() => setIsAddAssistantOpen(true)}>
                <UserPlus size={18} />
                Add Assistant
              </Button>
            </div>

            <div className="space-y-4">
              {assistants.map((assistant) => (
                <div key={assistant.id} className="card-medical p-6 animate-slide-up">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Users className="text-emerald-600" size={24} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold text-foreground text-lg">{assistant.name}</h3>
                        <p className="text-primary">@{assistant.username}</p>
                        <p className="text-muted-foreground text-sm">{assistant.email}</p>
                        <p className="text-muted-foreground text-sm">{assistant.phone}</p>
                        <p className="text-muted-foreground text-sm">Joined: {assistant.joinedDate}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Users size={16} className="text-muted-foreground" />
                          <span className="text-foreground font-medium">{assistant.patientsRegistered} patients</span>
                          <span className={`badge-${assistant.status === "Active" ? "active" : "waiting"} ml-2`}>
                            {assistant.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingAssistant(assistant)}
                      >
                        <Pencil size={18} className="text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => handleToggleStatus(assistant.id)}
                        className="text-primary hover:text-primary/80"
                      >
                        {assistant.status === "Active" ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteAssistant(assistant.id)}
                      >
                        <Trash2 size={18} className="text-destructive" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Dialog open={isAddAssistantOpen} onOpenChange={setIsAddAssistantOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Assistant</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                value={newAssistant.name}
                onChange={(e) => setNewAssistant({ ...newAssistant, name: e.target.value })}
                placeholder="Enter full name"
                className="input-medical"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Username</label>
              <input
                type="text"
                value={newAssistant.username}
                onChange={(e) => setNewAssistant({ ...newAssistant, username: e.target.value })}
                placeholder="Enter username"
                className="input-medical"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={newAssistant.email}
                onChange={(e) => setNewAssistant({ ...newAssistant, email: e.target.value })}
                placeholder="Enter email"
                className="input-medical"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input
                type="text"
                value={newAssistant.phone}
                onChange={(e) => setNewAssistant({ ...newAssistant, phone: e.target.value })}
                placeholder="Enter phone number"
                className="input-medical"
              />
            </div>
            <Button variant="gradient" className="w-full" onClick={handleAddAssistant}>
              Add Assistant
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingAssistant} onOpenChange={() => setEditingAssistant(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Assistant</DialogTitle>
          </DialogHeader>
          {editingAssistant && (
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  value={editingAssistant.name}
                  onChange={(e) => setEditingAssistant({ ...editingAssistant, name: e.target.value })}
                  className="input-medical"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Username</label>
                <input
                  type="text"
                  value={editingAssistant.username}
                  onChange={(e) => setEditingAssistant({ ...editingAssistant, username: e.target.value })}
                  className="input-medical"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={editingAssistant.email}
                  onChange={(e) => setEditingAssistant({ ...editingAssistant, email: e.target.value })}
                  className="input-medical"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <input
                  type="text"
                  value={editingAssistant.phone}
                  onChange={(e) => setEditingAssistant({ ...editingAssistant, phone: e.target.value })}
                  className="input-medical"
                />
              </div>
              <Button variant="gradient" className="w-full" onClick={handleUpdateAssistant}>
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
