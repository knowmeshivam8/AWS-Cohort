import { create } from 'zustand';

export type FieldType = 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'number' | 'date' | 'file' | 'toggle' | 'rating' | 'heading' | 'divider';

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[]; // For select, radio
  helpText?: string;
  defaultValue?: string | boolean | number;
  minLength?: number;
  maxLength?: number;
}

export interface FormSchema {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

interface FormStore {
  form: FormSchema;
  activeFieldId: string | null;
  isPreviewMode: boolean;
  
  // Actions
  setForm: (form: FormSchema) => void;
  setFormTitle: (title: string) => void;
  setFormDescription: (description: string) => void;
  addField: (field: FormField, index?: number) => void;
  updateField: (id: string, updates: Partial<FormField>) => void;
  removeField: (id: string) => void;
  duplicateField: (id: string) => void;
  reorderFields: (startIndex: number, endIndex: number) => void;
  setActiveField: (id: string | null) => void;
  togglePreviewMode: () => void;
  clearFields: () => void;
  loadTemplate: () => void;
  hydrateFromAI: (fields: Omit<FormField, "id">[]) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useFormStore = create<FormStore>((set) => ({
  form: {
    id: 'draft',
    title: 'Untitled Form',
    description: 'Please fill out this form.',
    fields: [],
  },
  activeFieldId: null,
  isPreviewMode: false,

  setForm: (form) => set({ form, activeFieldId: null }),

  setFormTitle: (title) =>
    set((state) => ({ form: { ...state.form, title } })),

  setFormDescription: (description) =>
    set((state) => ({ form: { ...state.form, description } })),

  addField: (field, index) =>
    set((state) => {
      const newFields = [...state.form.fields];
      if (index !== undefined) {
        newFields.splice(index, 0, field);
      } else {
        newFields.push(field);
      }
      return { form: { ...state.form, fields: newFields }, activeFieldId: field.id };
    }),

  updateField: (id, updates) =>
    set((state) => ({
      form: {
        ...state.form,
        fields: state.form.fields.map((f) =>
          f.id === id ? { ...f, ...updates } : f
        ),
      },
    })),

  removeField: (id) =>
    set((state) => ({
      form: {
        ...state.form,
        fields: state.form.fields.filter((f) => f.id !== id),
      },
      activeFieldId: state.activeFieldId === id ? null : state.activeFieldId,
    })),

  duplicateField: (id) =>
    set((state) => {
      const fieldIndex = state.form.fields.findIndex(f => f.id === id);
      if (fieldIndex === -1) return state;
      const originalField = state.form.fields[fieldIndex];
      const newField = { ...originalField, id: generateId() };
      const newFields = [...state.form.fields];
      newFields.splice(fieldIndex + 1, 0, newField);
      return {
        form: { ...state.form, fields: newFields },
        activeFieldId: newField.id,
      };
    }),

  reorderFields: (startIndex, endIndex) =>
    set((state) => {
      const newFields = Array.from(state.form.fields);
      const [removed] = newFields.splice(startIndex, 1);
      newFields.splice(endIndex, 0, removed);
      return { form: { ...state.form, fields: newFields } };
    }),

  setActiveField: (id) => set({ activeFieldId: id }),
  
  togglePreviewMode: () => set((state) => ({ isPreviewMode: !state.isPreviewMode, activeFieldId: null })),

  clearFields: () => set((state) => ({
    form: { ...state.form, fields: [] },
    activeFieldId: null
  })),

  loadTemplate: () => set((state) => ({
    form: {
      ...state.form,
      title: "Customer Feedback Form",
      description: "Help us improve FormFlow with your instant serverless feedback.",
      fields: [
        {
          id: "temp-1",
          type: "text",
          label: "Full Name",
          required: true,
          placeholder: "Enter your first and last name"
        },
        {
          id: "temp-2",
          type: "text",
          label: "Work Email Address",
          required: true,
          placeholder: "name@company.com"
        },
        {
          id: "temp-3",
          type: "select",
          label: "How did you hear about FormFlow?",
          required: false,
          options: ["Product Hunt", "Google Search", "Twitter / X", "Friend / Colleague"]
        },
        {
          id: "temp-4",
          type: "textarea",
          label: "What feature would you like to see next?",
          required: false,
          placeholder: "I would love to see..."
        }
      ]
    },
    activeFieldId: "temp-1"
  })),

  hydrateFromAI: (newFields) => set((state) => {
    // Generate IDs for fields created by AI
    const fieldsWithIds = newFields.map(field => ({
      ...field,
      id: generateId()
    }));
    return {
      form: { ...state.form, fields: fieldsWithIds },
      activeFieldId: null
    };
  })
}));

export const createDefaultField = (type: FieldType): FormField => {
  const id = generateId();
  const baseField = { id, type, required: false, helpText: '' };
  
  switch (type) {
    case 'text':
      return { ...baseField, label: 'Short Text', placeholder: 'Enter text here' };
    case 'textarea':
      return { ...baseField, label: 'Long Text', placeholder: 'Enter long text here' };
    case 'select':
      return { ...baseField, label: 'Dropdown', options: ['Option 1', 'Option 2'] };
    case 'radio':
      return { ...baseField, label: 'Multiple Choice', options: ['Option 1', 'Option 2'] };
    case 'checkbox':
      return { ...baseField, label: 'Checkbox List', options: ['Option 1'] };
    case 'number':
      return { ...baseField, label: 'Numeric Scale', placeholder: '0 - 10' };
    case 'date':
      return { ...baseField, label: 'Date Selection' };
    case 'file':
      return { ...baseField, label: 'File Upload', helpText: 'Max file size 5MB.' };
    case 'toggle':
      return { ...baseField, label: 'Toggle Switch', defaultValue: false };
    case 'rating':
      return { ...baseField, label: 'Star Rating' };
    case 'heading':
      return { ...baseField, label: 'Section Title' };
    case 'divider':
      return { ...baseField, label: 'Divider' };
    default:
      return { ...baseField, label: 'New Field' };
  }
};
