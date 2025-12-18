
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AddAppointment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [appointment, setAppointment] = useState({
    doctorName: "",
    specialty: "",
    date: "",
    time: "",
    location: "",
    notes: "",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppointment(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get existing appointments
    const existingAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    
    // Create new appointment with ID
    const newAppointment = {
      ...appointment,
      id: Date.now().toString(),
    };
    
    // Save to localStorage
    localStorage.setItem('appointments', JSON.stringify([...existingAppointments, newAppointment]));
    
    // Show success message
    toast({
      title: "Appointment Scheduled",
      description: `Your appointment with ${appointment.doctorName} has been scheduled.`,
    });
    
    // Redirect back to appointments list
    navigate('/appointments');
  };
  
  return (
    <div className="page-container max-w-2xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-4 pl-0 text-medblue-600"
        onClick={() => navigate('/appointments')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Appointments
      </Button>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-medblue-500" />
            Schedule New Appointment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doctorName">Doctor Name</Label>
                <Input 
                  id="doctorName"
                  name="doctorName"
                  placeholder="Enter doctor's name"
                  value={appointment.doctorName}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="specialty">Specialty</Label>
                <Input 
                  id="specialty"
                  name="specialty"
                  placeholder="e.g., Cardiologist, Dermatologist"
                  value={appointment.specialty}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Appointment Date</Label>
                <Input 
                  id="date"
                  name="date"
                  type="date"
                  value={appointment.date}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">Appointment Time</Label>
                <Input 
                  id="time"
                  name="time"
                  placeholder="e.g., 10:30 AM"
                  value={appointment.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input 
                id="location"
                name="location"
                placeholder="Enter clinic or hospital name"
                value={appointment.location}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea 
                id="notes"
                name="notes"
                placeholder="Any special instructions or things to remember"
                value={appointment.notes}
                onChange={handleChange}
                rows={3}
              />
            </div>
            
            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => navigate('/appointments')}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-medblue-500 hover:bg-medblue-600">
                Schedule Appointment
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddAppointment;
