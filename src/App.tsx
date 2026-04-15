import { AlertDialogSample } from './components/samples/AlertDialogSample';
import { DropdownSample } from './components/samples/DropdownSample';

export function App() {
  return (
    <main className="flex h-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        <DropdownSample />
        <AlertDialogSample />
      </div>
    </main>
  );
}
