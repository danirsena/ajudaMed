
import { useState, useEffect } from "react";
import { PlusCircle, Search, User, Phone, Mail, MapPin, MoreVertical, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  address: string;
  notes?: string;
};

const Doctors = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  // Load doctors from localStorage
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('doctors');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: "1",
        name: "Dr. Robert Smith",
        specialty: "Cardiologist",
        phone: "(555) 123-4567",
        email: "dr.smith@heartclinic.com",
        address: "123 Medical Center Dr, Suite 300",
        notes: "Primary care physician for heart-related issues",
      },
      {
        id: "2",
        name: "Dr. Emily Johnson",
        specialty: "Dermatologist",
        phone: "(555) 987-6543",
        email: "dr.johnson@skincare.com",
        address: "456 Health Parkway, Building B",
        notes: "Specializes in skin conditions and allergies",
      },
      {
        id: "3",
        name: "Dr. Michael Williams",
        specialty: "Neurologist",
        phone: "(555) 765-4321",
        email: "dr.williams@neurocare.com",
        address: "789 Brain Center Ave",
        notes: "Referred by Dr. Smith for headaches",
      },
    ];
  });

  // Save doctors to localStorage when they change
  useEffect(() => {
    localStorage.setItem('doctors', JSON.stringify(doctors));
  }, [doctors]);

  // Filter doctors based on search query
  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  };

  // Handle adding a new doctor
  const handleAddDoctor = () => {
    navigate('/doctors/add');
  };

  // Handle editing a doctor
  const handleEditDoctor = (id: string) => {
    navigate(`/doctors/edit/${id}`);
  };

  // Handle deleting a doctor
  const confirmDelete = (id: string) => {
    setDeleteId(id);
  };

  const handleDelete = () => {
    if (deleteId) {
      const updatedDoctors = doctors.filter(doc => doc.id !== deleteId);
      setDoctors(updatedDoctors);
      
      toast({
        title: "Doctor Removed",
        description: "The doctor has been removed from your contacts.",
      });
      
      setDeleteId(null);
    }
  };

  return (
    <div className="page-container">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-3xl font-bold text-medblue-800 mb-4 sm:mb-0">Your Doctors</h1>
        <Button onClick={handleAddDoctor} className="bg-medblue-500 hover:bg-medblue-600">
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Doctor
        </Button>
      </div>
      
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search doctors..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <Card key={doc.id}>
              <CardContent className="p-4">
                <div className="flex items-start">
                  <Avatar className="h-12 w-12 mr-4 mt-1">
                    <AvatarFallback className="bg-medblue-100 text-medblue-700">{getInitials(doc.name)}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-medblue-700">{doc.name}</h3>
                        <p className="text-sm text-gray-600 font-medium">{doc.specialty}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 mt-2">
                          <div className="flex items-center">
                            <Phone className="h-3 w-3 mr-2 text-medblue-500" />
                            <span className="text-sm text-gray-700">{doc.phone}</span>
                          </div>
                          
                          <div className="flex items-center">
                            <Mail className="h-3 w-3 mr-2 text-medblue-500" />
                            <span className="text-sm text-gray-700">{doc.email}</span>
                          </div>
                          
                          <div className="flex items-center md:col-span-2">
                            <MapPin className="h-3 w-3 mr-2 text-medblue-500" />
                            <span className="text-sm text-gray-700">{doc.address}</span>
                          </div>
                        </div>
                        
                        {doc.notes && (
                          <p className="text-sm mt-2 text-gray-600">
                            <span className="font-medium">Notes:</span> {doc.notes}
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
                          <DropdownMenuItem onClick={() => handleEditDoctor(doc.id)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => confirmDelete(doc.id)}
                            className="text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-2">
                {searchQuery ? "No doctors match your search." : "No doctors added yet."}
              </p>
              <Button 
                onClick={handleAddDoctor} 
                variant="outline" 
                className="mt-2"
              >
                Add Your First Doctor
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
              This will permanently delete this doctor from your contacts.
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

export default Doctors;
