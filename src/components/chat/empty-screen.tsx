import { Icons } from '@/components/icons';

export function EmptyScreen() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <Icons.asterisk className="mx-auto h-12 w-12 text-gray-400" />
        <h1 className="mt-2 text-2xl font-semibold text-gray-400">Asterisk AI</h1>
      </div>
    </div>
  );
}
