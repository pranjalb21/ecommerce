import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type ShippingMethod = {
  id: string;
  label: string;
  price: number;
  eta: string;
};

type ShippingMethodSelectorProps = {
  methods: ShippingMethod[];
  value: string;
  onChange: (value: string) => void;
};

export function ShippingMethodSelector({
  methods,
  value,
  onChange,
}: ShippingMethodSelectorProps) {
  const formatCurrency = (v: number) => `$${v.toFixed(2)}`;

  return (
    <RadioGroup value={value} onValueChange={onChange} className="gap-3">
      {methods.map((method) => (
        <label
          key={method.id}
          className="flex cursor-pointer items-center justify-between rounded-md border border-border p-3"
        >
          <div className="flex items-center gap-3">
            <RadioGroupItem value={method.id} />
            <div>
              <p className="font-medium">{method.label}</p>
              <p className="text-xs text-muted-foreground">{method.eta}</p>
            </div>
          </div>
          <span className="font-medium">{formatCurrency(method.price)}</span>
        </label>
      ))}
    </RadioGroup>
  );
}