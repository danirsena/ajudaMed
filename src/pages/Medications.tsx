
import { useState, useEffect } from "react";
import { PlusCircle, Search, Pill, Clock, MoreVertical, Edit, Trash2, Syringe, Wind, Droplet, Beaker, Thermometer, Tablet, Heart } from "lucide-react";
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

type Medication = {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  nextDose: string;
  timeOfDay: string;
  instructions?: string;
  refillDate?: string;
  icon?: string;
};

const getMedicationIcon = (iconName: string = "pill") => {
  switch (iconName) {
    case "syringe": return Syringe;
    case "inhaler": return Wind;
    case "drops": return Droplet;
    case "liquid": return Beaker;
    case "patch": return Thermometer;
    case "tablet": return Tablet;
    case "supplement": return Heart;
    case "pill":
    default: return Pill;
  }
};

const Medications = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  // Load medications from localStorage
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
        instructions: "Take with food",
        refillDate: "2025-05-10",
        icon: "pill",
      },
      {
        id: "2",
        name: "Vitamin D",
        dosage: "1000 IU",
        frequency: "Once daily",
        nextDose: "8:00 AM",
        timeOfDay: "Morning",
        instructions: "Take with breakfast",
        refillDate: "2025-06-15",
        icon: "supplement",
      },
      {
        id: "3",
        name: "Atorvastatin",
        dosage: "10mg",
        frequency: "Once daily",
        nextDose: "9:00 PM",
        timeOfDay: "Evening",
        instructions: "Take at bedtime",
        refillDate: "2025-04-30",
        icon: "tablet",
      },
    ];
  });

  // Save medications to localStorage when they change
  useEffect(() => {
    localStorage.setItem('medications', JSON.stringify(medications));
  }, [medications]);

  // Filter medications based on search query
  const filteredMedications = medications.filter(med => 
    med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    med.dosage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle adding a new medication
  const handleAddMedication = () => {
    navigate('/medications/add');
  };

  // Handle editing a medication
  const handleEditMedication = (id: string) => {
    navigate(`/medications/edit/${id}`);
  };

  // Handle deleting a medication
  const confirmDelete = (id: string) => {
    setDeleteId(id);
  };

  const handleDelete = () => {
    if (deleteId) {
      const updatedMedications = medications.filter(med => med.id !== deleteId);
      setMedications(updatedMedications);
      
      toast({
        title: "Medication Deleted",
        description: "The medication has been removed from your list.",
      });
      
      setDeleteId(null);
    }
  };

  // Handle medication taken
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-3xl font-bold text-medblue-800 mb-4 sm:mb-0">Your Medications</h1>
        <Button onClick={handleAddMedication} className="bg-medblue-500 hover:bg-medblue-600">
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Medication
        </Button>
      </div>
      
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search medications..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMedications.length > 0 ? (
          filteredMedications.map((med) => {
            const MedicationIcon = getMedicationIcon(med.icon);
            
            return (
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
                        <h3 className="font-semibold text-lg text-medblue-700 flex items-center">
                          <MedicationIcon className="h-5 w-5 mr-2 text-medblue-500" />
                          {med.name}
                        </h3>
                        <div className="flex items-center ml-7">
                          <span className="text-sm text-gray-600">{med.dosage} • {med.frequency}</span>
                        </div>
                        
                        <div className="flex items-center mt-1 ml-7">
                          <Clock className="h-3 w-3 mr-1 text-medblue-500" />
                          <span className="text-sm text-gray-600">Next dose: {med.nextDose}</span>
                        </div>
                        
                        {med.instructions && (
                          <p className="text-sm mt-2 text-gray-600 ml-7">
                            <span className="font-medium">Instructions:</span> {med.instructions}
                          </p>
                        )}
                        
                        {med.refillDate && (
                          <p className="text-sm mt-1 text-gray-600 ml-7">
                            <span className="font-medium">Refill:</span> {new Date(med.refillDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-medgreen-400 text-medgreen-600 hover:bg-medgreen-50"
                          onClick={() => handleMedicationTaken(med.id)}
                        >
                          Take Now
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEditMedication(med.id)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => confirmDelete(med.id)}
                              className="text-red-600 focus:text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })
        ) : (
          <Card className="col-span-1 md:col-span-2">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground mb-2">
                {searchQuery ? "No medications match your search." : "No medications added yet."}
              </p>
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
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this medication from your list.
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

export default Medications;
