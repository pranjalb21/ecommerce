import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import { QuantityStepper } from "@/components/quantity-stepper";

export type CartItemData = {
  id: number;
  name: string;
  partNumber: string;
  specs: string;
  price: number;
  quantity: number;
  image: string;
};

type CartItemProps = {
  item: CartItemData;
  onQuantityChange: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
};

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

  return (
    <Card size="sm">
      <CardContent className="flex gap-4">
        <div className="size-20 shrink-0 overflow-hidden rounded-md bg-muted">
          <Image
            src={item.image}
            alt={item.name}
            width={80}
            height={80}
            className="size-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5">
              <p className="font-medium leading-tight">{item.name}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {item.partNumber}
              </p>
              <p className="text-xs text-muted-foreground">{item.specs}</p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.name}`}
            >
              <Trash2 />
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <QuantityStepper
              value={item.quantity}
              onDecrease={() => onQuantityChange(item.id, -1)}
              onIncrease={() => onQuantityChange(item.id, 1)}
            />
            <p className="font-semibold">
              {formatCurrency(item.price * item.quantity)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}