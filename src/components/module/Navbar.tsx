import { ModeToggle } from "../ui/mode-toggle";

export default function Navbar() {
  return (
    <div className="container mx-auto flex justify-between h-16 items-center border-b border-muted">
      <h1 className="font-semibold">Noise Guard</h1>
      <ModeToggle />
    </div>
  );
}
