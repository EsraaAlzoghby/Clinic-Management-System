import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, List, ChevronDown } from "lucide-react";
import Header from "../../components/Header.tsx";
import { Button } from "../../components/ui/button";

const AddPatient = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"add" | "queue">("add");

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    occupation: "",
    serviceType: "",
    priority: "",
    amount: "",
    complaint: "",
    chronicDiseases: "",
  });

  const [formErrors, setFormErrors] = useState<any>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const genderOptions = ["ذكر", "أنثى"];
  const serviceTypes = ["كشف", "متابعة", "استشارة", "فحوصات"];
  const priorityOptions = ["عادي", "عاجل", "طارئ"];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setFormErrors({ ...formErrors, [field]: "" }); 
  };

  const validate = () => {
    const errors: any = {};
    if (!formData.name.trim()) errors.name = "الاسم مطلوب";
    if (!formData.age.trim()) errors.age = "العمر مطلوب";
    else if (isNaN(Number(formData.age)) || Number(formData.age) <= 0)
      errors.age = "ادخل عمر صحيح";
    if (!formData.gender) errors.gender = "اختر الجنس";
    if (!formData.phone.trim()) errors.phone = "رقم الهاتف مطلوب";
    else if (!/^\d{8,15}$/.test(formData.phone))
      errors.phone = "رقم الهاتف غير صحيح";
    if (!formData.address.trim()) errors.address = "العنوان مطلوب";
    if (!formData.occupation.trim()) errors.occupation = "الوظيفة مطلوبة";
    if (!formData.serviceType) errors.serviceType = "اختر نوع الخدمة";
    if (!formData.priority) errors.priority = "اختر الأولوية";
    if (!formData.amount.trim()) errors.amount = "ادخل المبلغ المستحق";
    else if (isNaN(Number(formData.amount)) || Number(formData.amount) < 0)
      errors.amount = "ادخل مبلغ صحيح";
    if (!formData.complaint.trim()) errors.complaint = "الشكوى مطلوبة";
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const existingPatients = JSON.parse(localStorage.getItem('waitingPatients') || '[]');

    const newPatient = {
      id: Date.now(),
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      phone: formData.phone,
      address: formData.address,
      occupation: formData.occupation,
      serviceType: formData.serviceType,
      priority: formData.priority || "عادي",
      amount: formData.amount,
      complaint: formData.complaint,
      chronicDiseases: formData.chronicDiseases,
      status: "Waiting",
      addedAt: new Date().toISOString(),
    };

    localStorage.setItem('waitingPatients', JSON.stringify([...existingPatients, newPatient]));

    navigate("/assistant/queue");
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <div className="flex gap-2 mb-6 justify-end">
          <Button
            variant={activeTab === "add" ? "tabActive" : "tab"}
            onClick={() => setActiveTab("add")}
            className="gap-2"
          >
            <UserPlus size={18} />
            إضافة مريض جديد
          </Button>
          <Button
            variant={activeTab === "queue" ? "tabActive" : "tab"}
            onClick={() => {
              setActiveTab("queue");
              navigate("/assistant/queue");
            }}
            className="gap-2"
          >
            <List size={18} />
            قائمة الانتظار
          </Button>
        </div>

        <div className="card-medical p-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-foreground mb-6 text-right">
            بيانات المريض
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  اسم المريض
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="أدخل اسم المريض"
                  className="input-medical text-right"
                />
                {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  العمر
                </label>
                <input
                  type="text"
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                  placeholder="أدخل العمر"
                  className="input-medical text-right"
                />
                {formErrors.age && <p className="text-red-500 text-sm mt-1">{formErrors.age}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  الجنس
                </label>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "gender" ? null : "gender")}
                  className="input-medical flex items-center justify-between cursor-pointer"
                >
                  <ChevronDown size={20} className="text-muted-foreground" />
                  <span className={formData.gender ? "text-foreground" : "text-muted-foreground"}>
                    {formData.gender || "اختر الجنس"}
                  </span>
                </button>
                {openDropdown === "gender" && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                    {genderOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          handleInputChange("gender", option);
                          setOpenDropdown(null);
                        }}
                        className="w-full px-4 py-3 text-right hover:bg-secondary transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
                {formErrors.gender && <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  رقم الهاتف
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="أدخل رقم الهاتف"
                  className="input-medical text-right"
                />
                {formErrors.phone && <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  العنوان
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="أدخل العنوان"
                  className="input-medical text-right"
                />
                {formErrors.address && <p className="text-red-500 text-sm mt-1">{formErrors.address}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  الوظيفة
                </label>
                <input
                  type="text"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                  placeholder="أدخل الوظيفة"
                  className="input-medical text-right"
                />
                {formErrors.occupation && <p className="text-red-500 text-sm mt-1">{formErrors.occupation}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  نوع الخدمة
                </label>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "service" ? null : "service")}
                  className="input-medical flex items-center justify-between cursor-pointer"
                >
                  <ChevronDown size={20} className="text-muted-foreground" />
                  <span className={formData.serviceType ? "text-foreground" : "text-muted-foreground"}>
                    {formData.serviceType || "اختر نوع الخدمة"}
                  </span>
                </button>
                {openDropdown === "service" && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                    {serviceTypes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          handleInputChange("serviceType", option);
                          setOpenDropdown(null);
                        }}
                        className="w-full px-4 py-3 text-right hover:bg-secondary transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
                {formErrors.serviceType && <p className="text-red-500 text-sm mt-1">{formErrors.serviceType}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-foreground mb-2 text-right">
                  الأولوية
                </label>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "priority" ? null : "priority")}
                  className="input-medical flex items-center justify-between cursor-pointer"
                >
                  <ChevronDown size={20} className="text-muted-foreground" />
                  <span className={formData.priority ? "text-foreground" : "text-muted-foreground"}>
                    {formData.priority || "اختر الأولوية"}
                  </span>
                </button>
                {openDropdown === "priority" && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                    {priorityOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          handleInputChange("priority", option);
                          setOpenDropdown(null);
                        }}
                        className="w-full px-4 py-3 text-right hover:bg-secondary transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
                {formErrors.priority && <p className="text-red-500 text-sm mt-1">{formErrors.priority}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 text-right">
                المبلغ المستحق
              </label>
              <input
                type="text"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                placeholder="أدخل المبلغ"
                className="input-medical text-right"
              />
              {formErrors.amount && <p className="text-red-500 text-sm mt-1">{formErrors.amount}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 text-right">
                الشكوى الرئيسية
              </label>
              <textarea
                value={formData.complaint}
                onChange={(e) => handleInputChange("complaint", e.target.value)}
                placeholder="أدخل الشكوى الرئيسية"
                rows={3}
                className="input-medical text-right resize-none"
              />
              {formErrors.complaint && <p className="text-red-500 text-sm mt-1">{formErrors.complaint}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 text-right">
                الأمراض المزمنة
              </label>
              <textarea
                value={formData.chronicDiseases}
                onChange={(e) => handleInputChange("chronicDiseases", e.target.value)}
                placeholder="أدخل الأمراض المزمنة (إن وجدت)"
                rows={3}
                className="input-medical text-right resize-none"
              />
            </div>

            <Button type="submit" variant="gradient" size="lg" className="w-full">
              إضافة المريض إلى قائمة الانتظار
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddPatient;
