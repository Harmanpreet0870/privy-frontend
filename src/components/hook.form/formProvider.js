import React from "react";
import { FormProvider } from "react-hook-form";

const FormProviderWrapper = ({ methods, onSubmit, children }) => {
  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        {children}
      </form>
    </FormProvider>
  );
};

export default FormProviderWrapper;
