
import { useState, useEffect } from "react";
import { Calendar, Clock, PlusCircle, Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

// Types for our data
type Medication = {
  id: string;
  name: string;
  dosage: string;
  frequency: string; 
  nextDose: string;
  timeOfDay: string;
};

type Appointment = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
};

const Dashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Demo data - in a real app this would come from a database
  const [medications, setMedications] = useState<Medication[]>(() => {
    const saved = localStorage.getItem('medications');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: "1",
        name: "Ibuprofen",
        dosage: "200mg",
        frequency: "3 times daily",
        nextDose: "12:00 PM",
        timeOfDay: "Afternoon",
      },
      {
        id: "2",
        name: "Vitamin D",
        dosage: "1000 IU",
        frequency: "Once daily",
        nextDose: "8:00 AM",
        timeOfDay: "Morning",
      },
    ];
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('appointments');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: "1",
        doctorName: "Dr. Smith",
        specialty: "Cardiologist",
        date: "2025-04-15",
        time: "10:30 AM",
        location: "Heart Health Clinic",
      },
      {
        id: "2",
        doctorName: "Dr. Johnson",
        specialty: "Dermatologist",
        date: "2025-04-22",
        time: "2:15 PM",
        location: "Skin Care Center",
      },
    ];
  });

  // Save data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('medications', JSON.stringify(medications));
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [medications, appointments]);

  // Function to format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle navigation to add new items
  const handleAddMedication = () => {
    navigate('/medications/add');
  };

  const handleAddAppointment = () => {
    navigate('/appointments/add');
  };

  // Demo function to track medication
  const handleMedicationTaken = (id: string) => {
    toast({
      title: "Medication Logged",
      description: "You've successfully recorded taking this medication.",
    });
    
    // In a real app we would update the medication's next dose time
    // For demo, we'll just show the toast
  };

  return (
    <div className="page-container">
      <h1 className="text-3xl font-bold text-medblue-800 mb-6">Your Health Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Stats Cards */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Activity className="h-5 w-5 mr-2 text-medblue-500" />
              Health Tracking
            </CardTitle>
            <CardDescription>Daily medication adherence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-medblue-600">83%</div>
            <p className="text-sm text-muted-foreground">You're doing great! Keep it up!</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-medblue-500" />
              Upcoming
            </CardTitle>
            <CardDescription>Next appointment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="font-semibold">{appointments[0]?.doctorName || "No appointments"}</div>
            <p className="text-sm text-muted-foreground">
              {appointments[0] ? `${formatDate(appointments[0].date)} at ${appointments[0].time}` : "Schedule your next checkup"}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <Clock className="h-5 w-5 mr-2 text-medblue-500" />
              Next Dose
            </CardTitle>
            <CardDescription>Medication reminder</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="font-semibold">{medications[0]?.name || "No medications"}</div>
            <p className="text-sm text-muted-foreground">
              {medications[0] ? `${medications[0].dosage} at ${medications[0].nextDose}` : "Add your medications"}
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Medications Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-header">Today's Medications</h2>
          <Button onClick={handleAddMedication} size="sm" className="bg-medblue-500 hover:bg-medblue-600">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Medication
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medications.length > 0 ? (
            medications.map((med) => (
              <Card key={med.id} className="overflow-hidden">
                <div className="flex">
                  <div className={`w-2 ${
                    med.timeOfDay === "Morning" ? "bg-yellow-400" : 
                    med.timeOfDay === "Afternoon" ? "bg-orange-400" : 
                    "bg-indigo-400"
                  }`}></div>
                  <CardContent className="flex-1 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-medblue-700">{med.name}</h3>
                        <p className="text-sm text-gray-600">{med.dosage} • {med.frequency}</p>
                        <p className="text-sm font-medium mt-1 flex items-center">
                          <Clock className="h-3 w-3 mr-1 text-medblue-500" />
                          Next dose: {med.nextDose}
                        </p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-medgreen-400 text-medgreen-600 hover:bg-medgreen-50"
                        onClick={() => handleMedicationTaken(med.id)}
                      >
                        Take Now
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))
          ) : (
            <Card className="col-span-1 md:col-span-2">
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No medications added yet.</p>
                <Button 
                  onClick={handleAddMedication} 
                  variant="outline" 
                  className="mt-2"
                >
                  Add Your First Medication
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Appointments Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-header">Upcoming Appointments</h2>
          <Button onClick={handleAddAppointment} size="sm" className="bg-medblue-500 hover:bg-medblue-600">
            <PlusCircle className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.length > 0 ? (
            appointments.map((appt) => (
              <Card key={appt.id} className="overflow-hidden">
                <div className="flex">
                  <div className="w-2 bg-medblue-500"></div>
                  <CardContent className="flex-1 p-4">
                    <h3 className="font-semibold text-lg text-medblue-700">{appt.doctorName}</h3>
                    <p className="text-sm text-gray-600">{appt.specialty}</p>
                    <div className="flex items-center mt-2 text-sm">
                      <Calendar className="h-3 w-3 mr-1 text-medblue-500" />
                      <span className="mr-2">{formatDate(appt.date)}</span>
                      <Clock className="h-3 w-3 mr-1 text-medblue-500" />
                      <span>{appt.time}</span>
                    </div>
                    <p className="text-sm mt-1 text-gray-600">{appt.location}</p>
                  </CardContent>
                </div>
              </Card>
            ))
          ) : (
            <Card className="col-span-1 md:col-span-2">
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No appointments scheduled yet.</p>
                <Button 
                  onClick={handleAddAppointment} 
                  variant="outline" 
                  className="mt-2"
                >
                  Schedule Your First Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
