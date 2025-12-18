
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AddDoctor = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [doctor, setDoctor] = useState({
    name: "",
    specialty: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDoctor(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get existing doctors
    const existingDoctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    
    // Create new doctor with ID
    const newDoctor = {
      ...doctor,
      id: Date.now().toString(),
    };
    
    // Save to localStorage
    localStorage.setItem('doctors', JSON.stringify([...existingDoctors, newDoctor]));
    
    // Show success message
    toast({
      title: "Doctor Added",
      description: `${doctor.name} has been added to your contacts.`,
    });
    
    // Redirect back to doctors list
    navigate('/doctors');
  };
  
  return (
    <div className="page-container max-w-2xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-4 pl-0 text-medblue-600"
        onClick={() => navigate('/doctors')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Doctors
      </Button>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <User className="h-5 w-5 mr-2 text-medblue-500" />
            Add New Doctor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Doctor Name</Label>
                <Input 
                  id="name"
                  name="name"
                  placeholder="Enter doctor's full name"
                  value={doctor.name}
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
                  value={doctor.specialty}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone"
                  name="phone"
                  placeholder="Enter contact number"
                  value={doctor.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={doctor.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Office Address</Label>
              <Input 
                id="address"
                name="address"
                placeholder="Enter clinic or hospital address"
                value={doctor.address}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea 
                id="notes"
                name="notes"
                placeholder="Any additional information about this doctor"
                value={doctor.notes}
                onChange={handleChange}
                rows={3}
              />
            </div>
            
            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => navigate('/doctors')}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-medblue-500 hover:bg-medblue-600">
                Save Doctor
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddDoctor;
