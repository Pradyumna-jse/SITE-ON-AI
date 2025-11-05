import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DEFAULT_COORDS = { lat: 40.7128, lng: -74.006 }; // New York as fallback

export default function MapModal({ open, onOpenChange }: Props) {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const key = (import.meta.env as any).VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    if (!navigator.geolocation) {
      setCoords(DEFAULT_COORDS);
      setLoading(false);
      return;
    }

    const id = navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLoading(false);
      },
      (_err) => {
        setCoords(DEFAULT_COORDS);
        setLoading(false);
      },
      { enableHighAccuracy: false, timeout: 5000 },
    );

    // no cleanup necessary for getCurrentPosition
    return () => {
      /* nothing */
    };
  }, [open]);

  const buildEmbedUrl = () => {
    if (!key) return "";
    const c = coords ?? DEFAULT_COORDS;
    return `https://www.google.com/maps/embed/v1/view?key=${encodeURIComponent(key)}&center=${c.lat},${c.lng}&zoom=14&maptype=roadmap`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle>Google Maps</DialogTitle>
          <DialogDescription>
            Open a map centered on your location (browser permission required). If you don't grant
            permission the map will fall back to a default location.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {!key ? (
            <div className="rounded-md border p-4 bg-yellow-50 text-sm text-foreground">
              No Google Maps API key found. Please set <code>VITE_GOOGLE_MAPS_API_KEY</code> in your
              environment (.env) for the embedded map to work.
            </div>
          ) : loading ? (
            <div className="h-64 flex items-center justify-center">Loading location…</div>
          ) : (
            <div className="w-full">
              <div className="aspect-[16/9] w-full">
                <iframe
                  title="Google Maps"
                  src={buildEmbedUrl()}
                  width="100%"
                  height="100%"
                  className="border-0 rounded-md"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
