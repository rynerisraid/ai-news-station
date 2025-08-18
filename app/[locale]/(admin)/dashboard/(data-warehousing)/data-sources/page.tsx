"use client";

import { useState } from "react";
import { DataSourcesList } from "@/components/data-warehousing/data-sources-list";
import { DataSourceForm } from "@/components/data-warehousing/data-source-form";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DataSource {
  id: number;
  name: string;
  type: string;
  description: string | null;
  host: string;
  port: number;
  database_name: string;
  username: string | null;
  ssl: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function DataSourcesPage() {
  const t = useTranslations("admin");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDataSource, setEditingDataSource] = useState<DataSource | null>(null);

  const handleAdd = () => {
    setEditingDataSource(null);
    setIsModalOpen(true);
  };

  const handleEdit = (id: number) => {
    // In a real implementation, you would fetch the data source details here
    // For now, we'll just open the modal
    setEditingDataSource(null); // This should be the actual data source object
    setIsModalOpen(true);
  };

  const handleSubmit = (data: any) => {
    // Handle form submission
    console.log("Submitting data:", data);
    // Here you would typically make an API call to save the data
    // After successful submission, close the modal
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <DataSourcesList onEdit={handleEdit} onAdd={handleAdd} />
      
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingDataSource?.id ? "Edit Data Source" : "Add Data Source"}
            </DialogTitle>
          </DialogHeader>
          <DataSourceForm 
            initialData={editingDataSource || undefined} 
            onSubmit={handleSubmit} 
            onCancel={handleCancel} 
          />
        </DialogContent>
      </Dialog>
    </>
  );
}