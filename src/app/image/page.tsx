import { ImageGenerator } from '@/components/image-generator';

export default function ImagePage() {
  return (
    <div className="p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Image Generation</h1>
        <p className="text-muted-foreground mb-6">
          Describe the image you want to create. Be as specific as you can.
        </p>
        <ImageGenerator />
      </div>
    </div>
  );
}
