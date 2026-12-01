type Step = { id: number; label: string };

type CheckoutStepsProps = {
  steps: Step[];
  current: number;
};

export function CheckoutSteps({ steps, current }: CheckoutStepsProps) {
  return (
    <div className="mb-6 flex items-center gap-2">
      {steps.map((item, index) => (
        <div key={item.id} className="flex items-center gap-2">
          <div
            className={`flex size-8 items-center justify-center rounded-full text-sm font-medium ${
              current >= item.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {item.id}
          </div>
          <span
            className={`text-sm ${
              current >= item.id ? "font-medium" : "text-muted-foreground"
            }`}
          >
            {item.label}
          </span>
          {index < steps.length - 1 && (
            <div className="mx-2 h-px w-8 bg-border" />
          )}
        </div>
      ))}
    </div>
  );
}