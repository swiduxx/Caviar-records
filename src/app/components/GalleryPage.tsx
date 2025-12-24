import { Navigation } from "./Navigation";
import { Gallery } from "./Gallery";

export function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#F5EFE0] text-[#1a1a1a]" style={{ fontFamily: 'Playfair Display, serif' }}>
      <Navigation />
      
      {/* Use the exact same Gallery component from homepage */}
      <div className="pt-20">
        <Gallery />
      </div>
    </div>
  );
}
