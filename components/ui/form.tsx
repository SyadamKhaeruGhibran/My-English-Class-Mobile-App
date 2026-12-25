// app/components/ui/Form.tsx
import React, { useState, createContext, useContext, ReactNode } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface FormContextType {
  fields: Record<string, string>;
  errors: Record<string, string>;
  registerField: (name: string, initialValue?: string) => {
    value: string;
    onChange: (value: string) => void;
  };
  setError: (name: string, error: string) => void;
  clearErrors: () => void;
  handleSubmit: (callback: (values: Record<string, string>) => void) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a Form');
  }
  return context;
}

interface FormProps {
  children: ReactNode;
  style?: any;
}

export function Form({ children, style }: FormProps) {
  const [fields, setFields] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const registerField = (name: string, initialValue: string = '') => {
    if (!(name in fields)) {
      setFields(prev => ({ ...prev, [name]: initialValue }));
    }

    return {
      value: fields[name] || '',
      onChange: (value: string) => {
        setFields(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        setErrors(prev => {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        });
      },
    };
  };

  const setError = (name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const clearErrors = () => {
    setErrors({});
  };

  const handleSubmit = (callback: (values: Record<string, string>) => void) => {
    // Clear previous errors
    clearErrors();
    
    // Validate required fields
    let hasError = false;
    const values: Record<string, string> = {};
    
    Object.keys(fields).forEach(name => {
      values[name] = fields[name];
      if (!fields[name].trim()) {
        setError(name, 'This field is required');
        hasError = true;
      }
    });
    
    if (!hasError) {
      callback(values);
    }
  };

  return (
    <FormContext.Provider value={{
      fields,
      errors,
      registerField,
      setError,
      clearErrors,
      handleSubmit,
    }}>
      <View style={[styles.form, style]}>
        {children}
      </View>
    </FormContext.Provider>
  );
}

interface FormItemProps {
  children: ReactNode;
  style?: any;
}

export function FormItem({ children, style }: FormItemProps) {
  return <View style={[styles.formItem, style]}>{children}</View>;
}

interface FormLabelProps {
  children: string;
  required?: boolean;
  style?: any;
}

export function FormLabel({ children, required = false, style }: FormLabelProps) {
  return (
    <Text style={[styles.formLabel, style]}>
      {children}
      {required && <Text style={styles.required}> *</Text>}
    </Text>
  );
}

interface FormControlProps {
  name: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  style?: any;
}

export function FormControl({ 
  name, 
  placeholder, 
  secureTextEntry = false, 
  style 
}: FormControlProps) {
  const { registerField, errors } = useForm();
  const { value, onChange } = registerField(name);

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={[styles.input, errors[name] && styles.inputError, style]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
      {errors[name] && <Text style={styles.errorMessage}>{errors[name]}</Text>}
    </View>
  );
}

interface FormMessageProps {
  children: string;
  style?: any;
}

export function FormMessage({ children, style }: FormMessageProps) {
  return <Text style={[styles.errorMessage, style]}>{children}</Text>;
}

interface FormDescriptionProps {
  children: string;
  style?: any;
}

export function FormDescription({ children, style }: FormDescriptionProps) {
  return <Text style={[styles.formDescription, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  form: {
    width: '100%',
  },
  formItem: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  inputContainer: {
    width: '100%',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorMessage: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 4,
  },
  formDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});