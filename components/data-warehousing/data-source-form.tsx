"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

interface DataSourceFormData {
  id?: number;
  name: string;
  type: string;
  description: string | null;
  host: string;
  port: number;
  database_name: string;
  username: string | null;
  password: string | null;
  ssl: boolean;
  is_active: boolean;
}

export function DataSourceForm({
  initialData,
  onSubmit,
  onCancel,
}: {
  initialData?: Partial<DataSourceFormData> | null;
  onSubmit: (data: Omit<DataSourceFormData, 'id'>) => void;
  onCancel: () => void;
}) {
  const getDefaultFormData = (): Omit<DataSourceFormData, 'id'> => ({
    name: "",
    type: "postgresql",
    description: null,
    host: "",
    port: 5432,
    database_name: "",
    username: null,
    password: null,
    ssl: false,
    is_active: true,
  });

  const getInitialFormData = (): Omit<DataSourceFormData, 'id'> => {
    if (!initialData) return getDefaultFormData();
    
    return {
      name: initialData.name || "",
      type: initialData.type || "postgresql",
      description: initialData.description || null,
      host: initialData.host || "",
      port: initialData.port || 5432,
      database_name: initialData.database_name || "",
      username: initialData.username || null,
      password: initialData.password || null,
      ssl: initialData.ssl ?? false,
      is_active: initialData.is_active ?? true,
    };
  };

  const [formData, setFormData] = useState<Omit<DataSourceFormData, 'id'>>(getInitialFormData());

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {initialData?.id ? "Edit Data Source" : "Add Data Source"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
              <option value="postgresql">PostgreSQL</option>
              <option value="mysql">MySQL</option>
              <option value="mongodb">MongoDB</option>
              <option value="redis">Redis</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="host">Host</Label>
            <Input
              id="host"
              name="host"
              value={formData.host}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="port">Port</Label>
            <Input
              id="port"
              name="port"
              type="number"
              value={formData.port}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="database_name">Database Name</Label>
            <Input
              id="database_name"
              name="database_name"
              value={formData.database_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              name="username"
              value={formData.username || ""}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password || ""}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows={3}
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="ssl"
            name="ssl"
            checked={formData.ssl}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({ ...prev, ssl: !!checked }))
            }
          />
          <Label htmlFor="ssl">Use SSL Connection</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="is_active"
            name="is_active"
            checked={formData.is_active}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({ ...prev, is_active: !!checked }))
            }
          />
          <Label htmlFor="is_active">Active</Label>
        </div>

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {initialData?.id ? "Update Data Source" : "Create Data Source"}
          </Button>
        </div>
      </form>
    </div>
  );
}