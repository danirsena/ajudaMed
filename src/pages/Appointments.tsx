
import { useState, useEffect } from "react";
import { PlusCircle, Search, Calendar, Clock, MapPin, MoreVertical, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Appointment = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  notes?: string;
};

const Appointments = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  // Load appointments from localStorage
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
        notes: "Annual checkup, bring previous test results",
      },
      {
        id: "2",
        doctorName: "Dr. Johnson",
        specialty: "Dermatologist",
        date: "2025-04-22",
        time: "2:15 PM",
        location: "Skin Care Center",
        notes: "Follow-up appointment",
      },
      {
        id: "3",
        doctorName: "Dr. Williams",
        specialty: "Neurologist",
        date: "2025-05-10",
        time: "9:00 AM",
        location: "Brain & Spine Center",
        notes: "First consultation",
      },
    ];
  });

  // Save appointments to localStorage when they change
  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Filter appointments based on search query
  const filteredAppointments = appointments.filter(appt => 
    appt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appt.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appt.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort appointments by date
  const sortedAppointments = [...filteredAppointments].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle adding a new appointment
  const handleAddAppointment = () => {
    navigate('/appointments/add');
  };

  // Handle editing an appointment
  const handleEditAppointment = (id: string) => {
    navigate(`/appointments/edit/${id}`);
  };

  // Handle deleting an appointment
  const confirmDelete = (id: string) => {
    setDeleteId(id);
  };

  const handleDelete = () => {
    if (deleteId) {
      const updatedAppointments = appointments.filter(appt => appt.id !== deleteId);
      setAppointments(updatedAppointments);
      
      toast({
        title: "Appointment Deleted",
        description: "The appointment has been removed from your schedule.",
      });
      
      setDeleteId(null);
    }
  };

  return (
    <div className="page-container">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-3xl font-bold text-medblue-800 mb-4 sm:mb-0">Your Appointments</h1>
        <Button onClick={handleAddAppointment} className="bg-medblue-500 hover:bg-medblue-600">
          <PlusCircle className="h-4 w-4 mr-2" />
          Schedule Appointment
        </Button>
      </div>
      
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search appointments..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedAppointments.length > 0 ? (
          sortedAppointments.map((appt) => (
            <Card key={appt.id} className="overflow-hidden">
              <div className="flex">
                <div className="w-2 bg-medblue-500"></div>
                <CardContent className="flex-1 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg text-medblue-700">{appt.doctorName}</h3>
                      <p className="text-sm text-gray-600">{appt.specialty}</p>
                      
                      <div className="flex items-center mt-2">
                        <Calendar className="h-3 w-3 mr-1 text-medblue-500" />
                        <span className="text-sm text-gray-600 mr-4">{formatDate(appt.date)}</span>
                        <Clock className="h-3 w-3 mr-1 text-medblue-500" />
                        <span className="text-sm text-gray-600">{appt.time}</span>
                      </div>
                      
                      <div className="flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1 text-medblue-500" />
                        <span className="text-sm text-gray-600">{appt.location}</span>
                      </div>
                      
                      {appt.notes && (
                        <p className="text-sm mt-2 text-gray-600">
                          <span className="font-medium">Notes:</span> {appt.notes}
                        </p>
                      )}
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditAppointment(appt.id)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => confirmDelete(appt.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))
        ) : (
          <Card className="col-span-1 md:col-span-2">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-2">
                {searchQuery ? "No appointments match your search." : "No appointments scheduled yet."}
              </p>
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
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this appointment from your schedule.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Appointments;
