"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services, site } from "@/lib/site";

export function QuoteForm() {
  return (
    <form
      action="https://formspree.io/f/xljnanow"
      method="POST"
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" className="h-11 bg-white" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-11 bg-white" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" className="h-11 bg-white" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Service type</Label>
        <select
          id="service"
          name="service"
          className="h-11 w-full rounded-md border border-input bg-white px-3 text-sm"
          required
        >
          <option value="">Choose a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          className="min-h-28 bg-white"
          placeholder="Tell us about the property, timing, or anything we should know."
        />
      </div>

      <Button type="submit" className="h-12 w-full bg-lime text-base text-ink hover:bg-lime-dark sm:w-auto sm:px-6">
        Get a Free Quote
      </Button>
      <p className="text-xs leading-5 text-ink/60">
        Prefer to talk it through? Call {site.phoneDisplay} for a faster reply.
      </p>
    </form>
  );
}
