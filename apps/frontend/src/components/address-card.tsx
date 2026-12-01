import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";

export type AddressCardData = {
  id: number;
  to: string;
  contact: string;
  email: string;
  line1: string;
  line2: string;
  district: string;
  state: string;
  pin: string;
  active?: boolean;
};

type AddressCardProps = {
  address: AddressCardData;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onSetDefault?: (id: number) => void;
};

export function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  return (
    <Card size="sm">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div className="space-y-0.5">
          <CardTitle className="text-base">{address.to}</CardTitle>
          {address.active && (
            <CardDescription className="text-green-600">
              Default address
            </CardDescription>
          )}
        </div>
        <div className="flex gap-1">
          {onEdit && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onEdit(address.id)}
              aria-label="Edit address"
            >
              <Pencil />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onDelete(address.id)}
              aria-label="Delete address"
            >
              <Trash2 />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-1 text-sm text-muted-foreground">
        <p>{address.line1}</p>
        <p>
          {address.line2}, {address.district}
        </p>
        <p>
          {address.state}, {address.pin}
        </p>
        <p>{address.contact}</p>
        <p>{address.email}</p>
        {!address.active && onSetDefault && (
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0"
            onClick={() => onSetDefault(address.id)}
          >
            Set as default
          </Button>
        )}
      </CardContent>
    </Card>
  );
}