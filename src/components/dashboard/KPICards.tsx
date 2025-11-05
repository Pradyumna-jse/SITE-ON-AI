import { Card } from "@/components/ui/card";
import { Users, HardHat, TrendingUp, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const KPICards = () => {
  const [stats, setStats] = useState({
    workerCount: 0,
    equipmentCount: 0,
    progressPct: 0,
    activeAlerts: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: alertCount } = await supabase
        .from("alerts")
        .select("*", { count: "exact", head: true })
        .eq("status", "active");

      setStats({
        workerCount: 12,
        equipmentCount: 5,
        progressPct: 67,
        activeAlerts: alertCount || 0,
      });
    };

    fetchStats();

    const channel = supabase
      .channel("alerts-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "alerts" },
        () => {
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const kpis = [
    {
      title: "Active Workers",
      value: stats.workerCount,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Equipment Active",
      value: stats.equipmentCount,
      icon: HardHat,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Site Progress",
      value: `${stats.progressPct}%`,
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Active Alerts",
      value: stats.activeAlerts,
      icon: AlertTriangle,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, index) => (
        <Card key={index} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{kpi.title}</p>
              <p className="text-3xl font-bold">{kpi.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl ${kpi.bgColor} flex items-center justify-center`}>
              <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default KPICards;
