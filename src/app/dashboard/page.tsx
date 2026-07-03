"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Plus, FileText, ChevronRight, BarChart3, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface FormItem {
  formId: string;
  title: string;
  description: string;
  createdAt: string;
  fields: any[];
}

export default function DashboardOverview() {
  const router = useRouter();
  const [forms, setForms] = useState<FormItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating] = useState(false);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const response = await fetch("/api/forms");
      const result = await response.json();
      if (result.success) {
        setForms(result.data);
      }
    } catch (error) {
      console.error("Error fetching forms:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateForm = () => {
    router.push("/dashboard/forms/new");
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Metric Cards (Visual Polish) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Forms</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{forms.length}</div>
              <p className="text-xs text-muted-foreground">Active forms in account</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Responses collected this month</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AWS Status</CardTitle>
              <Plus className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                Connected
              </div>
              <p className="text-xs text-muted-foreground">Serverless functions online</p>
            </CardContent>
          </Card>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">My Forms</h2>
            <p className="text-sm text-muted-foreground">
              Manage, edit, and view analytics for your forms
            </p>
          </div>
          <Button onClick={handleCreateForm} disabled={isCreating} className="rounded-md font-medium">
            <Plus className="w-4 h-4 mr-2" /> {isCreating ? "Creating..." : "Create Form"}
          </Button>
        </div>

        {/* Forms Content */}
        {isLoading ? (
          <div className="h-48 border border-dashed rounded-xl flex items-center justify-center text-muted-foreground">
            Loading forms...
          </div>
        ) : forms.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-2 border-dashed rounded-2xl p-12 text-center flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm"
          >
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No forms built yet</h3>
            <p className="text-sm text-slate-500 max-w-sm mb-6">
              Create your very first serverless form using our beautiful drag and drop builder.
            </p>
            <Button onClick={handleCreateForm} disabled={isCreating} size="lg">
              <Plus className="w-5 h-5 mr-2" /> Start Creating
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <motion.div
                key={form.formId}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Card
                  className="border-border/50 bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-48 cursor-pointer"
                  onClick={() => router.push(`/dashboard/forms/${form.formId}`)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg font-bold">{form.title}</CardTitle>
                        <CardDescription className="line-clamp-2 mt-1">
                          {form.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardFooter className="border-t pt-4 flex justify-between items-center">
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {new Date(form.createdAt).toLocaleDateString()}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/dashboard/forms/${form.formId}/edit`);
                      }}
                      className="text-primary hover:text-primary/80"
                    >
                      Edit Form <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
