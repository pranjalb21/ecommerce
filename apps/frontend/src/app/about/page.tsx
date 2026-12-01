import type { Metadata } from "next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us | VOLTCORE",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 space-y-10">
      <section className="space-y-3 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-transparent p-6">
        <h1 className="text-3xl font-semibold tracking-tight">About VOLTCORE</h1>
        <p className="max-w-2xl text-muted-foreground">
          We are a trusted supplier of electronic components and spare parts for
          hobbyists, repair technicians, and small OEM buyers. Our mission is to
          make sourcing parts fast, reliable, and spec-driven.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Parts in catalog", value: "12,000+" },
          { label: "Happy customers", value: "8,500+" },
          { label: "Avg. ship time", value: "1-2 days" },
          { label: "Years in business", value: "10+" },
        ].map((stat) => (
          <Card key={stat.label} size="sm">
            <CardContent className="text-center">
              <p className="text-2xl font-semibold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Our mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              To provide accurate, spec-first product information and dependable
              fulfillment so makers and technicians can focus on building and
              repairing.
            </p>
            <p>
              We believe in transparent pricing, clear stock status, and fast
              reordering for the parts you rely on.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Our values</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-medium">Specs first</p>
            <p className="text-muted-foreground">
              Part numbers, ratings, and dimensions are always visible.
            </p>
            <p className="font-medium">Trust via data</p>
            <p className="text-muted-foreground">
              Stock status, lead times, and datasheets you can rely on.
            </p>
            <p className="font-medium">Fast reorder</p>
            <p className="text-muted-foreground">
              Quantity steppers and bulk pricing for quick reorders.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}