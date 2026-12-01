import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

type QuantityStepperProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
};

export function QuantityStepper({
  value,
  onDecrease,
  onIncrease,
  min = 1,
}: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center rounded-md border border-border">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus />
      </Button>
      <span className="w-10 text-center text-sm font-medium">{value}</span>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        <Plus />
      </Button>
    </div>
  );
}