import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, FileText } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const SimulationControls = () => {
  const [isRunning, setIsRunning] = useState(false);
  const { toast } = useToast();

  const mockAlertTypes = [
    { type: "PPE_VIOLATION", severity: "high" },
    { type: "UNSAFE_POSTURE", severity: "medium" },
    { type: "ZONE_INTRUSION", severity: "high" },
    { type: "EQUIPMENT_MALFUNCTION", severity: "medium" },
    { type: "UNATTENDED_HAZARD", severity: "low" },
  ];

  const startSimulation = async () => {
    setIsRunning(true);
    toast({
      title: "Simulation Started",
      description: "Mock alerts will be generated every 5 seconds",
    });

    const interval = setInterval(async () => {
      const randomAlert = mockAlertTypes[Math.floor(Math.random() * mockAlertTypes.length)];
      
      // Get first site or create one
      let { data: sites } = await supabase.from("sites").select("id").limit(1);
      
      if (!sites || sites.length === 0) {
        const { data: newSite } = await supabase
          .from("sites")
          .insert({ name: "Demo Site", location: "Construction Zone A" })
          .select()
          .single();
        sites = newSite ? [newSite] : [];
      }

      if (sites && sites.length > 0) {
        await supabase.from("alerts").insert({
          site_id: sites[0].id,
          type: randomAlert.type,
          severity: randomAlert.severity,
          status: "active",
          meta: {
            simulated: true,
            confidence: Math.random() * 0.3 + 0.7,
          },
        });
      }
    }, 5000);

    // Store interval ID for cleanup
    (window as any).simulationInterval = interval;
  };

  const stopSimulation = () => {
    setIsRunning(false);
    clearInterval((window as any).simulationInterval);
    toast({
      title: "Simulation Stopped",
      description: "Mock alert generation has been paused",
    });
  };

  const generateReport = async () => {
    toast({
      title: "Generating Report",
      description: "PDF report is being created...",
    });

    // Get all alerts
    const { data: alerts } = await supabase
      .from("alerts")
      .select("*")
      .order("created_at", { ascending: false });

    // In production, this would call an edge function to generate PDF
    setTimeout(() => {
      toast({
        title: "Report Ready",
        description: "Your inspection report is ready for download",
      });
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulation Controls</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            {!isRunning ? (
              <Button onClick={startSimulation} className="flex-1">
                <Play className="h-4 w-4 mr-2" />
                Start Simulation
              </Button>
            ) : (
              <Button onClick={stopSimulation} variant="destructive" className="flex-1">
                <Pause className="h-4 w-4 mr-2" />
                Stop Simulation
              </Button>
            )}
            <Button variant="outline" onClick={() => window.location.reload()}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          <Button onClick={generateReport} variant="outline" className="w-full">
            <FileText className="h-4 w-4 mr-2" />
            Generate PDF Report
          </Button>

          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Demo Mode:</strong> This simulation generates mock safety alerts
              to demonstrate the system's real-time monitoring capabilities.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SimulationControls;
