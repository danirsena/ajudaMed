
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pill, Syringe, Wind, Droplet, Beaker, Thermometer, Tablet, Heart, CalendarIcon, PlusCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Define the medication icon options
const medicationIcons = [
  { value: "pill", icon: Pill, label: "Pill" },
  { value: "syringe", icon: Syringe, label: "Injection" },
  { value: "inhaler", icon: Wind, label: "Inhaler" },
  { value: "drops", icon: Droplet, label: "Drops" },
  { value: "liquid", icon: Beaker, label: "Liquid" },
  { value: "patch", icon: Thermometer, label: "Patch" },
  { value: "tablet", icon: Tablet, label: "Tablet" },
  { value: "supplement", icon: Heart, label: "Supplement" },
];

// Define frequency options
const frequencyOptions = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "custom", label: "Custom" },
];

// Days of the week
const daysOfWeek = [
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
];

const AddMedication = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { id } = useParams();
  
  // State for custom frequency
  const [isCustomFrequency, setIsCustomFrequency] = useState(false);
  
  // Parse date from string or use current date
  const parseDate = (dateStr: string) => {
    if (!dateStr) return undefined;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? undefined : date;
  };
  
  const [medication, setMedication] = useState({
    name: "",
    dosage: "",
    frequency: "daily",
    frequencyType: "daily", // daily, weekly, monthly, custom
    frequencyDays: [] as string[], // For weekly: ["monday", "wednesday", "friday"]
    frequencyInterval: 1, // For "every X days/weeks/months"
    timeOfDay: "Morning",
    instructions: "",
    refillDate: "",
    nextDose: "8:00 AM", // Default
    icon: "pill", // Default icon
  });
  
  // Date state for the calendar picker
  const [refillDate, setRefillDate] = useState<Date | undefined>(undefined);
  
  // Load medication data if editing
  useEffect(() => {
    if (id) {
      const existingMeds = JSON.parse(localStorage.getItem('medications') || '[]');
      const medicationToEdit = existingMeds.find((med: any) => med.id === id);
      
      if (medicationToEdit) {
        setMedication(medicationToEdit);
        
        // Set refill date for calendar
        if (medicationToEdit.refillDate) {
          setRefillDate(parseDate(medicationToEdit.refillDate));
        }
        
        // Set custom frequency flag
        if (medicationToEdit.frequencyType === 'custom') {
          setIsCustomFrequency(true);
        }
      }
    }
  }, [id]);
  
  // Update refill date when calendar selection changes
  useEffect(() => {
    if (refillDate) {
      setMedication(prev => ({ 
        ...prev, 
        refillDate: refillDate.toISOString().split('T')[0] 
      }));
    }
  }, [refillDate]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMedication(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (name: string, value: string) => {
    if (name === 'frequencyType') {
      setIsCustomFrequency(value === 'custom');
      
      // Reset frequency days when changing type
      if (value !== 'weekly') {
        setMedication(prev => ({ ...prev, frequencyDays: [] }));
      }
    }
    
    setMedication(prev => ({ ...prev, [name]: value }));
  };
  
  const handleIconSelect = (value: string) => {
    setMedication(prev => ({ ...prev, icon: value }));
  };
  
  const handleDayToggle = (day: string) => {
    setMedication(prev => {
      const currentDays = [...prev.frequencyDays];
      if (currentDays.includes(day)) {
        return { ...prev, frequencyDays: currentDays.filter(d => d !== day) };
      } else {
        return { ...prev, frequencyDays: [...currentDays, day] };
      }
    });
  };
  
  const getFrequencyText = () => {
    switch (medication.frequencyType) {
      case 'daily':
        return 'Every day';
      case 'weekly':
        if (medication.frequencyDays.length === 0) return 'Select days';
        if (medication.frequencyDays.length === 7) return 'Every day';
        return `${medication.frequencyDays.length} days a week`;
      case 'monthly':
        return `Every ${medication.frequencyInterval} month(s)`;
      case 'custom':
        return `Every ${medication.frequencyInterval} day(s)`;
      default:
        return 'Select frequency';
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the frequency string based on the frequency type
    let formattedFrequency = '';
    
    switch (medication.frequencyType) {
      case 'daily':
        formattedFrequency = 'Daily';
        break;
      case 'weekly':
        if (medication.frequencyDays.length === 7) {
          formattedFrequency = 'Every day of the week';
        } else if (medication.frequencyDays.length > 0) {
          const dayNames = medication.frequencyDays
            .map(day => day.charAt(0).toUpperCase() + day.slice(1))
            .join(', ');
          formattedFrequency = `Weekly on ${dayNames}`;
        } else {
          formattedFrequency = 'Weekly';
        }
        break;
      case 'monthly':
        formattedFrequency = `Every ${medication.frequencyInterval} month(s)`;
        break;
      case 'custom':
        formattedFrequency = `Every ${medication.frequencyInterval} day(s)`;
        break;
      default:
        formattedFrequency = medication.frequency;
    }
    
    // Prepare the medication object for storage
    const medicationToSave = {
      ...medication,
      frequency: formattedFrequency,
    };
    
    // Get existing medications
    const existingMeds = JSON.parse(localStorage.getItem('medications') || '[]');
    
    if (id) {
      // Editing existing medication
      const updatedMeds = existingMeds.map((med: any) => 
        med.id === id ? { ...medicationToSave, id } : med
      );
      localStorage.setItem('medications', JSON.stringify(updatedMeds));
      
      toast({
        title: "Medication Updated",
        description: `${medication.name} has been updated.`,
      });
    } else {
      // Creating new medication
      const newMedication = {
        ...medicationToSave,
        id: Date.now().toString(),
      };
      
      localStorage.setItem('medications', JSON.stringify([...existingMeds, newMedication]));
      
      toast({
        title: "Medication Added",
        description: `${medication.name} has been added to your medications.`,
      });
    }
    
    // Redirect back to medications list
    navigate('/medications');
  };
  
  return (
    <div className="page-container max-w-2xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-4 pl-0 text-medblue-600"
        onClick={() => navigate('/medications')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Medications
      </Button>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <Pill className="h-5 w-5 mr-2 text-medblue-500" />
            {id ? "Edit Medication" : "Add New Medication"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medication Name</Label>
                <Input 
                  id="name"
                  name="name"
                  placeholder="Enter medication name"
                  value={medication.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dosage">Dosage</Label>
                <Input 
                  id="dosage"
                  name="dosage"
                  placeholder="e.g., 500mg, 10ml"
                  value={medication.dosage}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <Label>Medication Type</Label>
              <RadioGroup 
                value={medication.icon} 
                onValueChange={handleIconSelect}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {medicationIcons.map(({ value, icon: Icon, label }) => (
                  <div key={value} className="relative">
                    <RadioGroupItem
                      value={value}
                      id={`icon-${value}`}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={`icon-${value}`}
                      className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-card p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <Icon className="mb-2 h-6 w-6" />
                      <span className="text-sm font-medium">{label}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <div className="space-y-4">
              <Label>Frequency</Label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Select 
                    value={medication.frequencyType}
                    onValueChange={(value) => handleSelectChange("frequencyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {frequencyOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                {medication.frequencyType === 'weekly' && (
                  <div className="space-y-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {medication.frequencyDays.length > 0 
                            ? `${medication.frequencyDays.length} days selected` 
                            : "Select days of week"}
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Select days of week</DialogTitle>
                        </DialogHeader>
                        <div className="grid grid-cols-1 gap-2 py-4">
                          {daysOfWeek.map(day => (
                            <Button
                              key={day.value}
                              type="button"
                              variant={medication.frequencyDays.includes(day.value) ? "default" : "outline"}
                              className="justify-start"
                              onClick={() => handleDayToggle(day.value)}
                            >
                              {medication.frequencyDays.includes(day.value) ? (
                                <span className="mr-2">✓</span>
                              ) : null}
                              {day.label}
                            </Button>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    {medication.frequencyDays.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {medication.frequencyDays.map(day => {
                          const dayInfo = daysOfWeek.find(d => d.value === day);
                          return (
                            <Badge 
                              key={day} 
                              variant="secondary"
                              className="flex items-center gap-1"
                            >
                              {dayInfo?.label.substring(0, 3)}
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-4 w-4 p-0"
                                onClick={() => handleDayToggle(day)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
                
                {(medication.frequencyType === 'monthly' || medication.frequencyType === 'custom') && (
                  <div className="flex items-center space-x-2">
                    <span>Every</span>
                    <Input
                      type="number"
                      min="1"
                      max="31"
                      value={medication.frequencyInterval}
                      onChange={(e) => setMedication(prev => ({ 
                        ...prev, 
                        frequencyInterval: parseInt(e.target.value) || 1 
                      }))}
                      className="w-16 text-center"
                    />
                    <span>{medication.frequencyType === 'monthly' ? 'month(s)' : 'day(s)'}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timeOfDay">Time of Day</Label>
                <Select 
                  value={medication.timeOfDay}
                  onValueChange={(value) => handleSelectChange("timeOfDay", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time of day" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Morning">Morning</SelectItem>
                      <SelectItem value="Afternoon">Afternoon</SelectItem>
                      <SelectItem value="Evening">Evening</SelectItem>
                      <SelectItem value="Bedtime">Bedtime</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="nextDose">Next Dose Time</Label>
                <Input 
                  id="nextDose"
                  name="nextDose"
                  placeholder="e.g., 8:00 AM"
                  value={medication.nextDose}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="refillDate">Refill Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !refillDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {refillDate ? format(refillDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={refillDate}
                    onSelect={setRefillDate}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="instructions">Special Instructions</Label>
              <Textarea 
                id="instructions"
                name="instructions"
                placeholder="e.g., Take with food, Avoid alcohol"
                value={medication.instructions}
                onChange={handleChange}
                rows={3}
              />
            </div>
            
            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => navigate('/medications')}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-medblue-500 hover:bg-medblue-600">
                {id ? "Update Medication" : "Save Medication"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddMedication;
